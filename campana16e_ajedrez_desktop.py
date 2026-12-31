"""
Campaña 16E · Edición Doble Mundo (Modo Estudio <-> Modo Ajedrez) + Sync Móvil/Tablet.
- Sirve sobre 0.0.0.0:4173 para que puedas abrir la web desde PC (localhost:4173),
  Wi-Fi local (192.168.x.x:4173) y Tailscale (100.x.x.x:4173/#/movil).
- Sincronización bidireccional automática PC <-> Móvil <-> iPad vía /__state_meta y /__state_mirror.
- Feed iCalendar en vivo /__calendar.ics para suscribir desde iPad / Apple Calendar.
- Proxy local /__gemini_proxy restringido a localhost/LAN.
"""
import functools
import http.server
import json
import os
import re
import socket
import socketserver
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.request
import webbrowser
from datetime import datetime, timedelta, timezone
from pathlib import Path

APP_DIR = Path(__file__).resolve().parent
DIST_DIR = APP_DIR / "dist"
MIRROR_FILE = APP_DIR / ".state_mirror.json"
FOCUSGUARD_DIR = Path(r"C:\Users\Admin\FocusGuard")
FOCUSGUARD_SCRIPT = FOCUSGUARD_DIR / "focusguard_app.py"

APP_PORT = 4173
APP_URL = f"http://localhost:{APP_PORT}"
LOCAL_PROBE_URL = f"http://127.0.0.1:{APP_PORT}"
EDITION_ID = "arte-guerra-estudio-ajedrez-v3-sync"
FG_PORT = 48721

DIA_PACKAGE_FAMILY = "TheBrowserCompany.Dia_ttt1ap7aakyb4"
DIA_EXE_ALIAS = os.path.expandvars(r"%LOCALAPPDATA%\Microsoft\WindowsApps\Dia.exe")

MIRROR_LOCK = threading.Lock()


def detect_lan_urls() -> dict:
    """Detect Wi-Fi LAN IP and Tailscale IP so mobile/iPad links always stay accurate."""
    ips = set()
    try:
        hostname = socket.gethostname()
        for info in socket.getaddrinfo(hostname, None, socket.AF_INET):
            ip = info[4][0]
            if ip and not ip.startswith("127.") and not ip.startswith("169.254."):
                ips.add(ip)
    except Exception:
        pass

    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        if ip and not ip.startswith("127."):
            ips.add(ip)
    except Exception:
        pass

    # Detect Tailscale IPv4 range (100.64.0.0/10)
    tailscale_ip = None
    wifi_ip = None
    for ip in sorted(ips):
        parts = ip.split(".")
        if len(parts) == 4 and parts[0] == "100":
            second = int(parts[1])
            if 64 <= second <= 127:
                tailscale_ip = ip
                continue
        if ip.startswith("192.168.") or ip.startswith("10.") or ip.startswith("172."):
            if not wifi_ip:
                wifi_ip = ip

    return {
        "tailscaleUrl": f"http://{tailscale_ip}:{APP_PORT}" if tailscale_ip else None,
        "wifiUrl": f"http://{wifi_ip}:{APP_PORT}" if wifi_ip else None,
        "lanUrls": [f"http://{ip}:{APP_PORT}" for ip in sorted(ips)],
    }


def read_mirror_dict() -> dict:
    with MIRROR_LOCK:
        if not MIRROR_FILE.exists():
            return {"_serverRev": 1, "_updatedAt": int(time.time() * 1000)}
        try:
            data = json.loads(MIRROR_FILE.read_text(encoding="utf-8"))
            if not isinstance(data, dict):
                return {"_serverRev": 1, "_updatedAt": int(time.time() * 1000)}
            data.setdefault("_serverRev", 1)
            data.setdefault("_updatedAt", int(time.time() * 1000))
            return data
        except Exception:
            return {"_serverRev": 1, "_updatedAt": int(time.time() * 1000)}


def update_mirror_dict(patch: dict) -> dict:
    if not isinstance(patch, dict):
        return {"_serverRev": 1, "_updatedAt": int(time.time() * 1000)}
    with MIRROR_LOCK:
        current = {}
        if MIRROR_FILE.exists():
            try:
                current = json.loads(MIRROR_FILE.read_text(encoding="utf-8"))
            except Exception:
                current = {}
        if not isinstance(current, dict):
            current = {}

        changed = False
        for k, v in patch.items():
            if k in ("campana_16e_arte_guerra_v9", "chess_world_state_v1"):
                if isinstance(v, str) and v.strip() and current.get(k) != v:
                    current[k] = v
                    changed = True

        prev_rev = int(current.get("_serverRev") or 1)
        now_ms = int(time.time() * 1000)
        if changed:
            current["_serverRev"] = prev_rev + 1
            current["_updatedAt"] = now_ms
            try:
                tmp_file = MIRROR_FILE.with_suffix(".json.tmp")
                tmp_file.write_text(
                    json.dumps(current, ensure_ascii=False), encoding="utf-8"
                )
                os.replace(tmp_file, MIRROR_FILE)
            except Exception:
                pass
        return {
            "ok": True,
            "serverRev": int(current.get("_serverRev") or prev_rev),
            "updatedAt": int(current.get("_updatedAt") or now_ms),
            "changed": changed,
        }


def _ics_escape(raw: str) -> str:
    return (
        str(raw or "")
        .replace("\\", "\\\\")
        .replace("\r\n", "\\n")
        .replace("\n", "\\n")
        .replace(",", "\\,")
        .replace(";", "\\;")
    )


def build_live_ics() -> str:
    data = read_mirror_dict()
    study_raw = data.get("campana_16e_arte_guerra_v9")
    events = []
    if isinstance(study_raw, str):
        try:
            state = json.loads(study_raw)
            events = state.get("examMilestones") or []
        except Exception:
            events = []

    dtstamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Campana16E//LiveSync//ES",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH",
        "X-WR-CALNAME:Campaña 16E",
        "X-PUBLISHED-TTL:PT15M",
    ]

    for ev in events:
        if not isinstance(ev, dict):
            continue
        date_key = str(ev.get("dateKey") or "")
        if not re.match(r"^\d{4}-\d{2}-\d{2}$", date_key):
            continue
        uid = re.sub(r"[^a-zA-Z0-9_-]", "", str(ev.get("id") or date_key))
        is_event = ev.get("eventKind") == "event"
        title = (
            str(ev.get("callLabel") or ev.get("subjectName") or "Evento")
            if is_event
            else f"{ev.get('shortCode', '')} · {ev.get('subjectName', '')} ({ev.get('callLabel', '')})"
        )
        desc = "\n".join(
            p for p in [str(ev.get("notes") or ""), str(ev.get("specialBadge") or "")] if p
        )
        location = str(ev.get("location") or "")
        all_day = bool(ev.get("allDay"))
        compact_date = date_key.replace("-", "")

        lines.append("BEGIN:VEVENT")
        lines.append(f"UID:{uid}@campana16e.local")
        lines.append(f"DTSTAMP:{dtstamp}")

        if all_day:
            y, mo, d = [int(x) for x in date_key.split("-")]
            nxt = (datetime(y, mo, d) + timedelta(days=1)).strftime("%Y%m%d")
            lines.append(f"DTSTART;VALUE=DATE:{compact_date}")
            lines.append(f"DTEND;VALUE=DATE:{nxt}")
        else:
            tm = re.search(r"(\d{1,2}):(\d{2})", str(ev.get("timeLabel") or ""))
            h, m = (int(tm.group(1)), int(tm.group(2))) if tm else (9, 0)
            y, mo, d = [int(x) for x in date_key.split("-")]
            start_dt = datetime(y, mo, d, min(23, h), min(59, m))
            end_m = re.search(r"(\d{1,2}):(\d{2})", str(ev.get("endTimeLabel") or ""))
            if end_m:
                end_dt = datetime(y, mo, d, min(23, int(end_m.group(1))), min(59, int(end_m.group(2))))
            else:
                end_dt = start_dt + timedelta(minutes=90)
            lines.append(f"DTSTART:{start_dt.strftime('%Y%m%dT%H%M00')}")
            lines.append(f"DTEND:{end_dt.strftime('%Y%m%dT%H%M00')}")

        lines.append(f"SUMMARY:{_ics_escape(title)}")
        if desc:
            lines.append(f"DESCRIPTION:{_ics_escape(desc)}")
        if location:
            lines.append(f"LOCATION:{_ics_escape(location)}")
        lines.append("END:VEVENT")

    lines.append("END:VCALENDAR")
    return "\r\n".join(lines) + "\r\n"


def is_private_client(ip: str) -> bool:
    if ip in ("127.0.0.1", "::1", "localhost"):
        return True
    if ip.startswith("192.168.") or ip.startswith("10."):
        return True
    if ip.startswith("100."):
        try:
            second = int(ip.split(".")[1])
            return 64 <= second <= 127
        except Exception:
            return False
    return False


class QuietSPAHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        super().end_headers()

    def _send_json(self, status: int, obj: dict):
        payload = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def do_OPTIONS(self):
        self.send_response(204)
        self.end_headers()

    def do_GET(self):
        clean_path = self.path.split("?", 1)[0]
        if clean_path == "/__edition":
            urls = detect_lan_urls()
            self._send_json(200, {"edition": EDITION_ID, **urls})
            return

        if clean_path == "/__state_meta":
            data = read_mirror_dict()
            urls = detect_lan_urls()
            self._send_json(
                200,
                {
                    "serverRev": int(data.get("_serverRev") or 1),
                    "updatedAt": int(data.get("_updatedAt") or 0),
                    **urls,
                },
            )
            return

        if clean_path == "/__state_mirror":
            data = read_mirror_dict()
            urls = detect_lan_urls()
            self._send_json(
                200,
                {
                    "campana_16e_arte_guerra_v9": data.get("campana_16e_arte_guerra_v9"),
                    "chess_world_state_v1": data.get("chess_world_state_v1"),
                    "serverRev": int(data.get("_serverRev") or 1),
                    "updatedAt": int(data.get("_updatedAt") or 0),
                    **urls,
                },
            )
            return

        if clean_path == "/__calendar.ics":
            payload = build_live_ics().encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/calendar; charset=utf-8")
            self.send_header("Content-Disposition", 'inline; filename="campana-16e.ics"')
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return

        requested = self.translate_path(self.path)
        if not os.path.exists(requested) and not self.path.startswith("/assets/"):
            self.path = "/index.html"
        return super().do_GET()

    def do_POST(self):
        clean_path = self.path.split("?", 1)[0]
        client_ip = self.client_address[0] if self.client_address else ""
        length = int(self.headers.get("Content-Length", "0") or "0")
        raw_body = self.rfile.read(length) if length > 0 else b"{}"

        if clean_path == "/__state_mirror":
            if not is_private_client(client_ip):
                self._send_json(403, {"ok": False, "error": "Forbidden"})
                return
            try:
                patch = json.loads(raw_body.decode("utf-8"))
                res = update_mirror_dict(patch)
                self._send_json(200, res)
            except Exception as e:
                self._send_json(400, {"ok": False, "error": str(e)})
            return

        if clean_path == "/__gemini_proxy":
            if not is_private_client(client_ip):
                self._send_json(403, {"error": {"message": "Forbidden"}})
                return
            try:
                req_data = json.loads(raw_body.decode("utf-8"))
                api_key = str(req_data.get("apiKey") or "").strip()
                payload = req_data.get("payload") or {}
                if not api_key:
                    self._send_json(400, {"error": {"message": "Falta API Key"}})
                    return

                upstream_req = urllib.request.Request(
                    "https://generativelanguage.googleapis.com/v1beta/interactions",
                    data=json.dumps(payload).encode("utf-8"),
                    headers={
                        "Content-Type": "application/json",
                        "x-goog-api-key": api_key,
                    },
                    method="POST",
                )
                with urllib.request.urlopen(upstream_req, timeout=90) as resp:
                    resp_bytes = resp.read()
                    self.send_response(resp.status)
                    self.send_header("Content-Type", "application/json; charset=utf-8")
                    self.send_header("Content-Length", str(len(resp_bytes)))
                    self.end_headers()
                    self.wfile.write(resp_bytes)
            except urllib.error.HTTPError as he:
                err_bytes = he.read()
                self.send_response(he.code)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.send_header("Content-Length", str(len(err_bytes)))
                self.end_headers()
                self.wfile.write(err_bytes)
            except Exception as e:
                self._send_json(502, {"error": {"message": str(e)}})
            return

        self._send_json(404, {"error": "Not found"})


class ThreadingTCPServerV4(socketserver.ThreadingMixIn, socketserver.TCPServer):
    daemon_threads = True
    allow_reuse_address = False


class ThreadingTCPServerV6(socketserver.ThreadingMixIn, socketserver.TCPServer):
    address_family = socket.AF_INET6
    daemon_threads = True
    allow_reuse_address = False


def is_port_open(host: str, port: int) -> bool:
    try:
        with socket.create_connection((host, port), timeout=0.35):
            return True
    except Exception:
        return False


def is_current_edition_serving() -> bool:
    try:
        with urllib.request.urlopen(f"{LOCAL_PROBE_URL}/__edition", timeout=1.0) as resp:
            if resp.status != 200:
                return False
            data = json.loads(resp.read().decode("utf-8"))
            return data.get("edition") == EDITION_ID
    except Exception:
        return False


def stop_listener_on_port(port: int):
    if os.name != "nt":
        return
    pids = set()
    try:
        ps_cmd = (
            f"Get-NetTCPConnection -LocalPort {port} -State Listen -ErrorAction SilentlyContinue "
            "| Select-Object -ExpandProperty OwningProcess -Unique"
        )
        out = subprocess.check_output(
            ["powershell", "-NoProfile", "-Command", ps_cmd],
            stderr=subprocess.DEVNULL,
            text=True,
            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0x08000000),
        )
        for line in out.splitlines():
            s = line.strip()
            if s.isdigit():
                pid = int(s)
                if pid != os.getpid() and pid > 0:
                    pids.add(pid)
    except Exception:
        pass

    for pid in pids:
        subprocess.run(
            ["taskkill", "/PID", str(pid), "/F"],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0x08000000),
        )
    if pids:
        time.sleep(0.5)


def ensure_focusguard_running():
    if is_port_open("127.0.0.1", FG_PORT):
        return
    if not FOCUSGUARD_SCRIPT.exists():
        return
    pythonw = os.path.join(os.path.dirname(sys.executable), "pythonw.exe")
    exe = pythonw if os.path.exists(pythonw) else sys.executable
    try:
        subprocess.Popen(
            [exe, str(FOCUSGUARD_SCRIPT), "--background"],
            cwd=str(FOCUSGUARD_DIR),
            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0x08000000),
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
    except Exception:
        pass


def open_in_browser_tab(url: str):
    safe_url = url.replace("'", "%27").replace('"', "%22")
    ps_cmd = (
        "Add-Type -AssemblyName System.Runtime.WindowsRuntime;"
        "$asTaskGen = ([System.WindowsRuntimeSystemExtensions].GetMethods() | "
        "Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and "
        "$_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0];"
        "[void][Windows.System.Launcher,Windows.System,ContentType=WindowsRuntime];"
        "$opt = New-Object Windows.System.LauncherOptions;"
        f"$opt.TargetApplicationPackageFamilyName = '{DIA_PACKAGE_FAMILY}';"
        f"$uri = New-Object System.Uri('{safe_url}');"
        "$t = $asTaskGen.MakeGenericMethod([bool]).Invoke($null, @([Windows.System.Launcher]::LaunchUriAsync($uri, $opt)));"
        "$t.Wait(-1) | Out-Null;"
        "if (-not $t.Result) { exit 2 }"
    )
    try:
        res = subprocess.run(
            ["powershell", "-NoProfile", "-WindowStyle", "Hidden", "-Command", ps_cmd],
            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0x08000000),
            timeout=4,
        )
        if res.returncode == 0:
            return
    except Exception:
        pass

    if os.path.exists(DIA_EXE_ALIAS):
        try:
            subprocess.Popen(
                [DIA_EXE_ALIAS, url],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
            )
            return
        except Exception:
            pass

    edge_paths = [
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    ]
    for edge in edge_paths:
        if os.path.exists(edge):
            try:
                subprocess.Popen(
                    [edge, url],
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                )
                return
            except Exception:
                pass

    webbrowser.open(url)


def main():
    server_only = "--server-only" in sys.argv
    ensure_focusguard_running()

    if not DIST_DIR.exists() or not (DIST_DIR / "index.html").exists():
        sys.exit(1)

    if is_port_open("127.0.0.1", APP_PORT) or is_port_open("localhost", APP_PORT):
        if is_current_edition_serving():
            if not server_only:
                open_in_browser_tab(APP_URL)
            return
        stop_listener_on_port(APP_PORT)

    handler = functools.partial(QuietSPAHandler, directory=str(DIST_DIR))
    # Bind to 0.0.0.0 so Wi-Fi & Tailscale devices can sync directly with PC
    httpd_v4 = ThreadingTCPServerV4(("0.0.0.0", APP_PORT), handler)
    t4 = threading.Thread(target=httpd_v4.serve_forever, daemon=True)
    t4.start()

    httpd_v6 = None
    try:
        httpd_v6 = ThreadingTCPServerV6(("::1", APP_PORT), handler)
        t6 = threading.Thread(target=httpd_v6.serve_forever, daemon=True)
        t6.start()
    except Exception:
        httpd_v6 = None

    time.sleep(0.25)
    if not server_only:
        open_in_browser_tab(APP_URL)

    try:
        while True:
            time.sleep(3600)
    except KeyboardInterrupt:
        pass
    finally:
        httpd_v4.shutdown()
        if httpd_v6:
            httpd_v6.shutdown()


if __name__ == "__main__":
    main()
