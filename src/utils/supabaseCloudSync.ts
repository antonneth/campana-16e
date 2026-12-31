/**
 * Zero-dependency REST & Auth client for 24/7 cross-device sync via Supabase.
 *
 * Security notes:
 * - Only the public Supabase project URL and publishable client key are stored here.
 * - `public.campaign_sync_state` has strict RLS enabled (`REVOKE ALL FROM anon`,
 *   policies scoped to `TO authenticated` with `(select auth.uid()) = user_id`).
 * - Never place a `service_role` or private secret key in frontend code.
 */

export const SUPABASE_URL = 'https://bcpftnjfdkeiogpbsfxl.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY =
  'sb_publishable_8UyM1Ztztl9QMpd1_iKMZw_A7yPmWhq';
export const SUPABASE_SESSION_STORAGE_KEY = 'campana_supabase_session_v1';

export interface CloudSession {
  accessToken: string;
  refreshToken: string;
  expiresAtMs: number;
  user: {
    id: string;
    email: string;
  };
}

export interface CloudSyncMeta {
  exists: boolean;
  revision: number;
  updatedAt: string | null;
}

export interface CloudSyncRow {
  exists: boolean;
  studyState: unknown | null;
  chessState: unknown | null;
  revision: number;
  updatedAt: string | null;
}

export interface CloudSyncStatusInfo {
  signedIn: boolean;
  email: string | null;
  connected: boolean;
  busy: boolean;
  revision: number;
  lastSyncedAt: number | null;
  error: string | null;
  infoMessage: string | null;
}

interface RawAuthResponse {
  access_token?: string;
  refresh_token?: string;
  expires_in?: number;
  expires_at?: number;
  user?: {
    id?: string;
    email?: string;
  };
  msg?: string;
  message?: string;
  error_description?: string;
  error?: string;
}

function translateAuthError(raw: string): string {
  const lower = raw.toLowerCase();
  if (lower.includes('invalid login credentials')) {
    return 'Email o contraseña incorrectos.';
  }
  if (lower.includes('user already registered') || lower.includes('already exists')) {
    return 'Ese correo ya tiene cuenta. Pulsa «Iniciar sesión».';
  }
  if (lower.includes('email not confirmed')) {
    return 'Confirma primero tu correo desde el enlace que te llegó al email.';
  }
  if (lower.includes('password should be at least')) {
    return 'La contraseña debe tener al menos 6 caracteres.';
  }
  if (lower.includes('rate limit') || lower.includes('too many requests')) {
    return 'Demasiados intentos seguidos. Espera un momento e inténtalo de nuevo.';
  }
  if (lower.includes('invalid email') || lower.includes('unable to validate email')) {
    return 'Introduce un correo electrónico válido.';
  }
  if (lower.includes('failed to fetch') || lower.includes('network')) {
    return 'Sin conexión con la nube. Comprueba internet o FocusGuard.';
  }
  return raw || 'Error de autenticación con Supabase.';
}

function parseSession(data: RawAuthResponse): CloudSession | null {
  if (!data.access_token || !data.refresh_token || !data.user?.id) {
    return null;
  }
  const expiresAtMs =
    typeof data.expires_at === 'number'
      ? data.expires_at * 1000
      : Date.now() + Math.max(60, Number(data.expires_in || 3600)) * 1000;

  return {
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
    expiresAtMs,
    user: {
      id: data.user.id,
      email: data.user.email || '',
    },
  };
}

export function loadStoredCloudSession(): CloudSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(SUPABASE_SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CloudSession>;
    if (
      !parsed ||
      typeof parsed.accessToken !== 'string' ||
      typeof parsed.refreshToken !== 'string' ||
      typeof parsed.expiresAtMs !== 'number' ||
      !parsed.user?.id
    ) {
      return null;
    }
    return {
      accessToken: parsed.accessToken,
      refreshToken: parsed.refreshToken,
      expiresAtMs: parsed.expiresAtMs,
      user: {
        id: parsed.user.id,
        email: String(parsed.user.email || ''),
      },
    };
  } catch {
    return null;
  }
}

export function saveStoredCloudSession(session: CloudSession): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      SUPABASE_SESSION_STORAGE_KEY,
      JSON.stringify(session)
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function clearStoredCloudSession(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(SUPABASE_SESSION_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

async function authRequest(
  path: string,
  body: Record<string, unknown>,
  accessToken?: string
): Promise<{ ok: boolean; status: number; data: RawAuthResponse }> {
  const headers: Record<string, string> = {
    apikey: SUPABASE_PUBLISHABLE_KEY,
    'Content-Type': 'application/json',
  };
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }
  const res = await window.fetch(`${SUPABASE_URL}${path}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  });
  let data: RawAuthResponse = {};
  try {
    data = (await res.json()) as RawAuthResponse;
  } catch {
    data = {};
  }
  return { ok: res.ok, status: res.status, data };
}

export async function refreshCloudSession(
  session: CloudSession
): Promise<CloudSession | null> {
  try {
    const res = await authRequest('/auth/v1/token?grant_type=refresh_token', {
      refresh_token: session.refreshToken,
    });
    if (!res.ok) {
      if (res.status === 400 || res.status === 401) {
        clearStoredCloudSession();
      }
      return null;
    }
    const next = parseSession(res.data);
    if (!next) return null;
    saveStoredCloudSession(next);
    return next;
  } catch {
    return null;
  }
}

export async function ensureValidCloudSession(
  session: CloudSession | null
): Promise<CloudSession | null> {
  if (!session) return null;
  // Refresh if token expires within the next 90 seconds
  if (Date.now() + 90_000 >= session.expiresAtMs) {
    return refreshCloudSession(session);
  }
  return session;
}

export async function signUpCloud(
  email: string,
  password: string
): Promise<
  | { ok: true; session: CloudSession | null; message: string }
  | { ok: false; error: string }
> {
  const trimmedEmail = email.trim();
  if (!trimmedEmail || !password) {
    return { ok: false, error: 'Escribe tu correo y contraseña.' };
  }
  try {
    const res = await authRequest('/auth/v1/signup', {
      email: trimmedEmail,
      password,
    });
    if (!res.ok) {
      const msg =
        res.data.error_description ||
        res.data.msg ||
        res.data.message ||
        res.data.error ||
        '';
      return { ok: false, error: translateAuthError(msg) };
    }
    const session = parseSession(res.data);
    if (session) {
      saveStoredCloudSession(session);
      return {
        ok: true,
        session,
        message: 'Cuenta creada y conectada. Sincronizando tus datos...',
      };
    }
    return {
      ok: true,
      session: null,
      message:
        'Revisa tu email para confirmar la cuenta y después pulsa «Iniciar sesión».',
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return { ok: false, error: translateAuthError(msg) };
  }
}

export async function signInCloud(
  email: string,
  password: string
): Promise<
  { ok: true; session: CloudSession } | { ok: false; error: string }
> {
  const trimmedEmail = email.trim();
  if (!trimmedEmail || !password) {
    return { ok: false, error: 'Escribe tu correo y contraseña.' };
  }
  try {
    const res = await authRequest('/auth/v1/token?grant_type=password', {
      email: trimmedEmail,
      password,
    });
    if (!res.ok) {
      const msg =
        res.data.error_description ||
        res.data.msg ||
        res.data.message ||
        res.data.error ||
        '';
      return { ok: false, error: translateAuthError(msg) };
    }
    const session = parseSession(res.data);
    if (!session) {
      return {
        ok: false,
        error: 'Supabase no devolvió sesión válida. Inténtalo de nuevo.',
      };
    }
    saveStoredCloudSession(session);
    return { ok: true, session };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return { ok: false, error: translateAuthError(msg) };
  }
}

export async function signOutCloud(session: CloudSession | null): Promise<void> {
  if (session) {
    try {
      await window.fetch(`${SUPABASE_URL}/auth/v1/logout`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_PUBLISHABLE_KEY,
          Authorization: `Bearer ${session.accessToken}`,
        },
      });
    } catch {
      // Clear local session regardless of network state
    }
  }
  clearStoredCloudSession();
}

export async function fetchCloudMeta(
  session: CloudSession
): Promise<{ session: CloudSession | null; meta: CloudSyncMeta | null; unauthorized?: boolean }> {
  const valid = await ensureValidCloudSession(session);
  if (!valid) return { session: null, meta: null, unauthorized: true };

  const url = `${SUPABASE_URL}/rest/v1/campaign_sync_state?user_id=eq.${encodeURIComponent(
    valid.user.id
  )}&select=revision,updated_at`;
  const res = await window.fetch(url, {
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${valid.accessToken}`,
    },
    cache: 'no-store',
  });
  if (res.status === 401) {
    const refreshed = await refreshCloudSession(valid);
    if (!refreshed) return { session: null, meta: null, unauthorized: true };
    return fetchCloudMeta(refreshed);
  }
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} al consultar metadatos en Supabase.`);
  }
  const rows = (await res.json()) as Array<{
    revision?: number | string;
    updated_at?: string | null;
  }>;
  if (!Array.isArray(rows) || rows.length === 0) {
    return {
      session: valid,
      meta: { exists: false, revision: 0, updatedAt: null },
    };
  }
  return {
    session: valid,
    meta: {
      exists: true,
      revision: Number(rows[0].revision || 0),
      updatedAt: rows[0].updated_at ?? null,
    },
  };
}

export async function pullCloudState(
  session: CloudSession
): Promise<{ session: CloudSession | null; row: CloudSyncRow | null; unauthorized?: boolean }> {
  const valid = await ensureValidCloudSession(session);
  if (!valid) return { session: null, row: null, unauthorized: true };

  const url = `${SUPABASE_URL}/rest/v1/campaign_sync_state?user_id=eq.${encodeURIComponent(
    valid.user.id
  )}&select=study_state,chess_state,revision,updated_at`;
  const res = await window.fetch(url, {
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${valid.accessToken}`,
    },
    cache: 'no-store',
  });
  if (res.status === 401) {
    const refreshed = await refreshCloudSession(valid);
    if (!refreshed) return { session: null, row: null, unauthorized: true };
    return pullCloudState(refreshed);
  }
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} al descargar datos de Supabase.`);
  }
  const rows = (await res.json()) as Array<{
    study_state?: unknown;
    chess_state?: unknown;
    revision?: number | string;
    updated_at?: string | null;
  }>;
  if (!Array.isArray(rows) || rows.length === 0) {
    return {
      session: valid,
      row: {
        exists: false,
        studyState: null,
        chessState: null,
        revision: 0,
        updatedAt: null,
      },
    };
  }
  const first = rows[0];
  return {
    session: valid,
    row: {
      exists: true,
      studyState: first.study_state ?? null,
      chessState: first.chess_state ?? null,
      revision: Number(first.revision || 1),
      updatedAt: first.updated_at ?? null,
    },
  };
}

export async function pushCloudState(
  session: CloudSession,
  studyState: unknown,
  chessState: unknown
): Promise<{
  session: CloudSession | null;
  revision: number;
  updatedAt: string | null;
  unauthorized?: boolean;
}> {
  const valid = await ensureValidCloudSession(session);
  if (!valid) {
    return { session: null, revision: 0, updatedAt: null, unauthorized: true };
  }

  const url = `${SUPABASE_URL}/rest/v1/campaign_sync_state?on_conflict=user_id`;
  const res = await window.fetch(url, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${valid.accessToken}`,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates,return=representation',
    },
    body: JSON.stringify({
      user_id: valid.user.id,
      study_state: studyState,
      chess_state: chessState,
    }),
  });
  if (res.status === 401) {
    const refreshed = await refreshCloudSession(valid);
    if (!refreshed) {
      return { session: null, revision: 0, updatedAt: null, unauthorized: true };
    }
    return pushCloudState(refreshed, studyState, chessState);
  }
  if (!res.ok) {
    let detail = '';
    try {
      const errJson = (await res.json()) as { message?: string; msg?: string };
      detail = errJson.message || errJson.msg || '';
    } catch {
      detail = '';
    }
    throw new Error(
      detail || `HTTP ${res.status} al guardar datos en Supabase.`
    );
  }
  const rows = (await res.json()) as Array<{
    revision?: number | string;
    updated_at?: string | null;
  }>;
  const first = Array.isArray(rows) ? rows[0] : undefined;
  return {
    session: valid,
    revision: Number(first?.revision || 1),
    updatedAt: first?.updated_at ?? new Date().toISOString(),
  };
}
