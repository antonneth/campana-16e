"""
Campaña 16E · Recordatorio de estudio (solo Escritorio).

- Solo se muestra en el Escritorio (sin ponerse por encima de todo).
- Cuando abres o enfocas Dia (Dia.exe), se oculta automáticamente para no taparte nada.
- Se puede mover arrastrando con el ratón desde cualquier parte del panel y recuerda su posición.
- Incluye botón rápido (− / +) para ponerlo en formato pequeño si lo prefieres.
- Lee el progreso de .state_mirror.json (lo escribe la web mientras la usas).
"""
import ctypes
from ctypes import wintypes
import json
import os
import socket
import sys
import tkinter as tk
from datetime import date
from pathlib import Path

APP_DIR = Path(__file__).resolve().parent
MIRROR_FILE = APP_DIR / ".state_mirror.json"
POS_FILE = APP_DIR / ".recordatorio_pos.json"
STUDY_KEY = "campana_16e_arte_guerra_v9"
LOCK_PORT = 48799

# --- Ajustes de tamaño / posición (px) ---
PANEL_W = 420
PANEL_H = 250
COMPACT_W = 270
COMPACT_H = 52
MARGIN = 24
EMERGENCY_PHRASE = "necesito parar ahora"

BG_PENDING = "#0F1115"
BG_DONE = "#052E1F"
FG = "#F3F4F6"
FG_MUTED = "#9CA3AF"
RED = "#EF4444"
GREEN = "#10B981"

# Win32 helpers
user32 = ctypes.windll.user32
kernel32 = ctypes.windll.kernel32
PROCESS_QUERY_LIMITED_INFORMATION = 0x1000
DESKTOP_CLASSES = {"Progman", "WorkerW", "Shell_TrayWnd", "Shell_SecondaryTrayWnd"}


def get_foreground_info():
    """Return (hwnd, process_name_lower, window_class)."""
    try:
        hwnd = user32.GetForegroundWindow()
        if not hwnd:
            return 0, "", ""

        cls_buf = ctypes.create_unicode_buffer(128)
        user32.GetClassNameW(hwnd, cls_buf, 128)
        win_class = cls_buf.value

        pid = wintypes.DWORD(0)
        user32.GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
        proc_name = ""
        if pid.value:
            hproc = kernel32.OpenProcess(
                PROCESS_QUERY_LIMITED_INFORMATION, False, pid.value
            )
            if hproc:
                try:
                    exe_buf = ctypes.create_unicode_buffer(512)
                    size = wintypes.DWORD(512)
                    if kernel32.QueryFullProcessImageNameW(
                        hproc, 0, exe_buf, ctypes.byref(size)
                    ):
                        proc_name = os.path.basename(exe_buf.value).lower()
                finally:
                    kernel32.CloseHandle(hproc)
        return hwnd, proc_name, win_class
    except Exception:
        return 0, "", ""


def is_dia_running():
    """Return True if Dia.exe currently has an active process (optional helper)."""
    return False


def single_instance_lock():
    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    try:
        s.bind(("127.0.0.1", LOCK_PORT))
    except OSError:
        return None
    s.listen(1)
    return s


def load_saved_pos(default_x, default_y, sw, sh, w, h):
    try:
        data = json.loads(POS_FILE.read_text(encoding="utf-8"))
        x = int(data.get("x", default_x))
        y = int(data.get("y", default_y))
        x = max(0, min(x, max(0, sw - w)))
        y = max(0, min(y, max(0, sh - h)))
        return x, y
    except Exception:
        return default_x, default_y


def save_pos(x, y):
    try:
        POS_FILE.write_text(json.dumps({"x": int(x), "y": int(y)}), encoding="utf-8")
    except Exception:
        pass


def read_progress():
    info = {
        "total": 0,
        "done": 0,
        "known": False,
        "off": False,
        "exam": None,
    }
    try:
        raw = json.loads(MIRROR_FILE.read_text(encoding="utf-8"))
        state = json.loads(raw[STUDY_KEY])
    except Exception:
        return info

    today = date.today().isoformat()
    plan = (state.get("dayPlans") or {}).get(today)
    if plan:
        info["known"] = True
        info["off"] = plan.get("loadMode") == "OFF"
        blocks = [b for b in plan.get("blocks", []) if b.get("enabled")]
        info["total"] = len(blocks)
        info["done"] = sum(1 for b in blocks if b.get("status") == "completed")

    upcoming = sorted(
        (e for e in state.get("examMilestones", []) if e.get("dateKey", "") >= today),
        key=lambda e: (e.get("dateKey"), e.get("timeLabel", "")),
    )
    if upcoming:
        e = upcoming[0]
        try:
            days = (date.fromisoformat(e["dateKey"]) - date.today()).days
        except Exception:
            days = None
        info["exam"] = {
            "code": e.get("shortCode") or e.get("subjectName", ""),
            "call": e.get("callLabel", ""),
            "time": e.get("timeLabel", ""),
            "date": e.get("dateKey", ""),
            "days": days,
        }
    return info


class Reminder:
    def __init__(self):
        try:
            ctypes.windll.shcore.SetProcessDpiAwareness(1)
        except Exception:
            pass

        self.root = tk.Tk()
        self.root.title("Campaña 16E · Recordatorio")
        self.root.overrideredirect(True)  # minimalista sin barra de título
        self.root.attributes("-topmost", False)  # NUNCA tapa otras ventanas ni Dia
        self.root.protocol("WM_DELETE_WINDOW", lambda: None)
        self.root.bind("<Alt-F4>", lambda e: "break")

        self.sw = self.root.winfo_screenwidth()
        self.sh = self.root.winfo_screenheight()
        self.compact = False
        self.hidden_for_app = False
        self.emergency_win = None
        self.drag_offset = (0, 0)
        self.my_pid = os.getpid()

        default_x = max(0, self.sw - PANEL_W - MARGIN)
        default_y = MARGIN
        self.pos_x, self.pos_y = load_saved_pos(
            default_x, default_y, self.sw, self.sh, PANEL_W, PANEL_H
        )
        self.root.geometry(f"{PANEL_W}x{PANEL_H}+{self.pos_x}+{self.pos_y}")

        self.info = read_progress()
        self.done_state = False

        # --- Contenedor principal ---
        self.frame = tk.Frame(
            self.root, bg=BG_PENDING, highlightthickness=2, highlightbackground=RED
        )
        self.frame.pack(fill="both", expand=True)

        # Cabecera (siempre visible, también en modo compacto)
        self.top_row = tk.Frame(self.frame, bg=BG_PENDING, cursor="fleur")
        self.top_row.pack(fill="x", padx=16, pady=(12, 0))

        self.lbl_top = tk.Label(
            self.top_row,
            text="⋮⋮  CAMPAÑA 16E",
            bg=BG_PENDING,
            fg=FG_MUTED,
            font=("Segoe UI", 9, "bold"),
            cursor="fleur",
        )
        self.lbl_top.pack(side="left")

        self.btn_toggle_size = tk.Button(
            self.top_row,
            text="—",
            command=self.toggle_compact,
            bg=BG_PENDING,
            fg=FG_MUTED,
            activebackground="#262A34",
            activeforeground=FG,
            relief="flat",
            bd=0,
            padx=8,
            pady=0,
            cursor="hand2",
            font=("Segoe UI", 10, "bold"),
        )
        self.btn_toggle_size.pack(side="right")

        # Cuerpo (se oculta en modo compacto)
        self.body = tk.Frame(self.frame, bg=BG_PENDING, cursor="fleur")
        self.body.pack(fill="both", expand=True)

        self.lbl_big = tk.Label(
            self.body,
            text="ESTUDIA.",
            bg=BG_PENDING,
            fg=FG,
            font=("Segoe UI", 36, "bold"),
            cursor="fleur",
        )
        self.lbl_big.pack(anchor="w", padx=18, pady=(2, 0))

        self.lbl_exam = tk.Label(
            self.body,
            text="",
            bg=BG_PENDING,
            fg=FG,
            font=("Segoe UI", 11, "bold"),
            justify="left",
            cursor="fleur",
        )
        self.lbl_exam.pack(anchor="w", padx=20, pady=(2, 0))

        self.lbl_prog = tk.Label(
            self.body,
            text="",
            bg=BG_PENDING,
            fg=RED,
            font=("Segoe UI", 11, "bold"),
            cursor="fleur",
        )
        self.lbl_prog.pack(anchor="w", padx=20, pady=(8, 4))

        self.bar = tk.Canvas(
            self.body, height=9, bg="#262A34", highlightthickness=0, cursor="fleur"
        )
        self.bar.pack(fill="x", padx=20)

        self.bottom = tk.Frame(self.body, bg=BG_PENDING, cursor="fleur")
        self.bottom.pack(fill="x", side="bottom", padx=16, pady=(6, 12))

        self.btn_exit = tk.Button(
            self.bottom,
            text="Salida de emergencia",
            command=self.emergency,
            bg=BG_PENDING,
            fg=FG_MUTED,
            activebackground=BG_PENDING,
            activeforeground=FG,
            relief="flat",
            bd=0,
            cursor="hand2",
            font=("Segoe UI", 8),
        )
        self.btn_exit.pack(side="right")

        self.btn_close = tk.Button(
            self.bottom,
            text="Día cumplido · Cerrar",
            command=self.root.destroy,
            bg=GREEN,
            fg="#052E1F",
            activebackground="#34D399",
            relief="flat",
            bd=0,
            padx=12,
            pady=4,
            cursor="hand2",
            font=("Segoe UI", 9, "bold"),
        )

        # Arrastrar con el ratón desde cualquier zona no-botón
        for w in (
            self.frame,
            self.top_row,
            self.lbl_top,
            self.body,
            self.lbl_big,
            self.lbl_exam,
            self.lbl_prog,
            self.bar,
            self.bottom,
        ):
            w.bind("<ButtonPress-1>", self._start_drag)
            w.bind("<B1-Motion>", self._on_drag)
            w.bind("<ButtonRelease-1>", self._end_drag)

        self.root.update_idletasks()
        self.render()
        self.visibility_loop()

    # ------------------------------------------------------------------
    # Arrastrar con el ratón
    def _start_drag(self, event):
        self.drag_offset = (
            event.x_root - self.root.winfo_x(),
            event.y_root - self.root.winfo_y(),
        )

    def _on_drag(self, event):
        dx, dy = self.drag_offset
        w = COMPACT_W if self.compact else PANEL_W
        h = COMPACT_H if self.compact else PANEL_H
        x = max(0, min(event.x_root - dx, max(0, self.sw - w)))
        y = max(0, min(event.y_root - dy, max(0, self.sh - h)))
        self.pos_x, self.pos_y = x, y
        self.root.geometry(f"+{x}+{y}")

    def _end_drag(self, _event):
        save_pos(self.pos_x, self.pos_y)

    # ------------------------------------------------------------------
    # Modo compacto / normal
    def toggle_compact(self):
        self.compact = not self.compact
        if self.compact:
            self.body.pack_forget()
            self.btn_toggle_size.configure(text="+")
            w, h = COMPACT_W, COMPACT_H
        else:
            self.body.pack(fill="both", expand=True)
            self.btn_toggle_size.configure(text="—")
            w, h = PANEL_W, PANEL_H

        self.pos_x = max(0, min(self.pos_x, max(0, self.sw - w)))
        self.pos_y = max(0, min(self.pos_y, max(0, self.sh - h)))
        self.root.geometry(f"{w}x{h}+{self.pos_x}+{self.pos_y}")
        save_pos(self.pos_x, self.pos_y)
        self.render()

    # ------------------------------------------------------------------
    def render(self):
        info = self.info
        done_all = (
            info["known"]
            and not info["off"]
            and info["total"] > 0
            and info["done"] >= info["total"]
        )
        self.done_state = done_all

        bg = BG_DONE if done_all else BG_PENDING
        border = GREEN if done_all else RED
        for w in (
            self.frame,
            self.top_row,
            self.lbl_top,
            self.btn_toggle_size,
            self.body,
            self.lbl_big,
            self.lbl_exam,
            self.lbl_prog,
            self.bottom,
            self.btn_exit,
        ):
            w.configure(bg=bg)
        self.frame.configure(highlightbackground=border)

        if self.compact:
            short_prog = (
                f"{info['done']}/{info['total']}"
                if info["known"] and info["total"] > 0
                else "0/0"
            )
            label = (
                f"⋮⋮  DÍA CUMPLIDO ({short_prog})"
                if done_all
                else f"⋮⋮  ESTUDIA · {short_prog}"
            )
            self.lbl_top.configure(text=label, fg=GREEN if done_all else FG)
            return

        self.lbl_top.configure(text="⋮⋮  CAMPAÑA 16E", fg=FG_MUTED)
        self.lbl_big.configure(
            text="DÍA CUMPLIDO" if done_all else "ESTUDIA.",
            font=("Segoe UI", 28 if done_all else 36, "bold"),
        )

        ex = info["exam"]
        if ex:
            d = ex["days"]
            when = "HOY" if d == 0 else ("mañana" if d == 1 else f"en {d} días")
            self.lbl_exam.configure(
                text=f"{ex['code']} · {ex['call']} — {when} ({ex['date']} {ex['time']})"
            )
        else:
            self.lbl_exam.configure(text="")

        if not info["known"]:
            self.lbl_prog.configure(
                text="Abre localhost:4173 para cargar tu día", fg=RED
            )
            pct = 0
        elif info["off"] or info["total"] == 0:
            self.lbl_prog.configure(text="Hoy sin bloques programados", fg=FG_MUTED)
            pct = 0
        else:
            left = info["total"] - info["done"]
            self.lbl_prog.configure(
                text=(
                    f"Bloques de hoy: {info['done']}/{info['total']} · "
                    + ("completados" if done_all else f"faltan {left}")
                ),
                fg=GREEN if done_all else RED,
            )
            pct = info["done"] / info["total"]

        self.bar.delete("all")
        w = max(self.bar.winfo_width(), 10)
        self.bar.create_rectangle(
            0, 0, w * pct, 9, fill=GREEN if done_all else RED, width=0
        )

        if done_all:
            self.btn_close.pack(side="left")
        else:
            self.btn_close.pack_forget()

    # ------------------------------------------------------------------
    # Solo visible en el Escritorio; se oculta al abrir/enfocar Dia u otras apps
    def visibility_loop(self):
        try:
            # Si la ventana de emergencia está abierta, no ocultar
            if self.emergency_win and self.emergency_win.winfo_exists():
                self.root.after(400, self.visibility_loop)
                return

            hwnd, proc_name, win_class = get_foreground_info()
            fg_pid = wintypes.DWORD(0)
            if hwnd:
                user32.GetWindowThreadProcessId(hwnd, ctypes.byref(fg_pid))

            is_self = fg_pid.value == self.my_pid
            is_desktop = (
                win_class in DESKTOP_CLASSES
                or (proc_name == "explorer.exe" and win_class in DESKTOP_CLASSES)
            )
            is_dia = proc_name == "dia.exe"

            if is_dia:
                # Ocultar por completo mientras estudias en Dia
                if not self.hidden_for_app:
                    self.root.withdraw()
                    self.hidden_for_app = True
            elif is_desktop or is_self:
                # En el Escritorio (o arrastrándola): mostrar de forma normal (sin topmost agresivo)
                if self.hidden_for_app:
                    self.root.deiconify()
                    self.root.attributes("-topmost", False)
                    self.hidden_for_app = False
            else:
                # En cualquier otra app: ocultar para no taparte nunca mientras trabajas
                if not self.hidden_for_app:
                    self.root.withdraw()
                    self.hidden_for_app = True
        except Exception:
            pass

        self.root.after(350, self.visibility_loop)

    def refresh_loop(self):
        self.info = read_progress()
        self.render()
        self.root.after(3000, self.refresh_loop)

    # ------------------------------------------------------------------
    def emergency(self):
        if self.emergency_win and self.emergency_win.winfo_exists():
            self.emergency_win.lift()
            return

        win = tk.Toplevel(self.root)
        self.emergency_win = win
        win.title("Salida de emergencia")
        win.attributes("-topmost", True)
        win.configure(bg="#181B22", padx=22, pady=18)
        win.geometry(f"+{max(20, self.root.winfo_x())}+{max(20, self.root.winfo_y())}")
        tk.Label(
            win,
            bg="#181B22",
            fg=FG,
            font=("Segoe UI", 10),
            text=f"Para cerrar sin cumplir el día escribe exactamente:\n\n«{EMERGENCY_PHRASE}»",
            justify="left",
        ).pack(anchor="w")
        var = tk.StringVar()
        ent = tk.Entry(win, textvariable=var, width=30, font=("Segoe UI", 11))
        ent.pack(pady=10)
        msg = tk.Label(win, bg="#181B22", fg=RED, font=("Segoe UI", 9))
        msg.pack(anchor="w")

        def confirm(_e=None):
            if var.get().strip().lower() == EMERGENCY_PHRASE:
                self.root.destroy()
            else:
                msg.configure(text="No coincide. Vuelve a estudiar.")

        ent.bind("<Return>", confirm)
        btns = tk.Frame(win, bg="#181B22")
        btns.pack(fill="x", pady=(6, 0))
        tk.Button(
            btns,
            text="Cancelar",
            command=win.destroy,
            bg="#262A34",
            fg=FG,
            relief="flat",
            padx=12,
            pady=4,
        ).pack(side="left")
        tk.Button(
            btns,
            text="Cerrar",
            command=confirm,
            bg=RED,
            fg="white",
            relief="flat",
            padx=14,
            pady=4,
        ).pack(side="right")
        ent.focus_force()

    def run(self):
        self.root.after(3000, self.refresh_loop)
        self.root.mainloop()


def main():
    lock = single_instance_lock()
    if lock is None:
        sys.exit(0)
    Reminder().run()
    lock.close()


if __name__ == "__main__":
    main()
