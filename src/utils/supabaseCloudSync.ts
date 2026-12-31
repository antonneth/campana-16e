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
const SUPABASE_PKCE_VERIFIER_KEY = 'campana_supabase_pkce_v1';
export const SUPABASE_OAUTH_CALLBACK_URL = `${SUPABASE_URL}/auth/v1/callback`;

export interface CloudSession {
  accessToken: string;
  refreshToken: string;
  expiresAtMs: number;
  user: {
    id: string;
    email: string;
    handle?: string;
    provider?: 'github' | 'email';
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
  handle: string | null;
  provider: 'github' | 'email' | null;
  githubEnabled: boolean | null;
  connected: boolean;
  busy: boolean;
  revision: number;
  lastSyncedAt: number | null;
  error: string | null;
  infoMessage: string | null;
  overwriteBlocked: boolean;
}

interface RawAuthResponse {
  access_token?: string;
  refresh_token?: string;
  expires_in?: number;
  expires_at?: number;
  user?: {
    id?: string;
    email?: string;
    app_metadata?: {
      provider?: string;
    };
    user_metadata?: {
      user_name?: string;
      preferred_username?: string;
      full_name?: string;
    };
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

  const handle =
    data.user.user_metadata?.user_name ||
    data.user.user_metadata?.preferred_username ||
    undefined;
  const provider: 'github' | 'email' =
    data.user.app_metadata?.provider === 'github' ? 'github' : 'email';

  return {
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
    expiresAtMs,
    user: {
      id: data.user.id,
      email: data.user.email || '',
      handle,
      provider,
    },
  };
}

function base64UrlEncode(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function generatePkcePair(): Promise<{ verifier: string; challenge: string }> {
  const raw = new Uint8Array(32);
  window.crypto.getRandomValues(raw);
  const verifier = base64UrlEncode(raw);
  const digest = await window.crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(verifier)
  );
  return { verifier, challenge: base64UrlEncode(new Uint8Array(digest)) };
}

export async function checkGitHubOAuthEnabled(): Promise<boolean> {
  try {
    const res = await window.fetch(`${SUPABASE_URL}/auth/v1/settings`, {
      headers: { apikey: SUPABASE_PUBLISHABLE_KEY },
      cache: 'no-store',
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { external?: { github?: boolean } };
    return Boolean(data.external?.github);
  } catch {
    return false;
  }
}

export async function startGitHubOAuth(): Promise<{
  ok: boolean;
  notEnabled?: boolean;
  error?: string;
}> {
  const enabled = await checkGitHubOAuthEnabled();
  if (!enabled) {
    return {
      ok: false,
      notEnabled: true,
      error:
        'GitHub aún no está activado en Supabase. Sigue los 2 pasos rápidos de abajo (1 minuto) y pulsa «Continuar con GitHub» de nuevo.',
    };
  }
  try {
    const { verifier, challenge } = await generatePkcePair();
    window.localStorage.setItem(SUPABASE_PKCE_VERIFIER_KEY, verifier);
    // Clean URL without existing query params while keeping current hash (#/movil if on mobile)
    const redirectTo = `${window.location.origin}${window.location.pathname}${window.location.hash}`;
    const authUrl =
      `${SUPABASE_URL}/auth/v1/authorize?provider=github` +
      `&redirect_to=${encodeURIComponent(redirectTo)}` +
      `&code_challenge=${encodeURIComponent(challenge)}` +
      `&code_challenge_method=s256`;
    window.location.assign(authUrl);
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: 'No se pudo iniciar la redirección a GitHub. Inténtalo de nuevo.',
    };
  }
}

export async function completeGitHubOAuthCallbackIfPresent(): Promise<{
  handled: boolean;
  session?: CloudSession;
  error?: string;
}> {
  if (typeof window === 'undefined') return { handled: false };
  const params = new URLSearchParams(window.location.search);
  const code = params.get('code');
  const errDesc = params.get('error_description') || params.get('error');
  if (!code && !errDesc) return { handled: false };

  const cleanUrl = () => {
    params.delete('code');
    params.delete('error');
    params.delete('error_description');
    params.delete('error_code');
    const qs = params.toString();
    const next = `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`;
    window.history.replaceState({}, document.title, next);
  };

  if (errDesc) {
    cleanUrl();
    return { handled: true, error: translateAuthError(errDesc) };
  }

  const verifier = window.localStorage.getItem(SUPABASE_PKCE_VERIFIER_KEY) || '';
  window.localStorage.removeItem(SUPABASE_PKCE_VERIFIER_KEY);
  if (!verifier) {
    cleanUrl();
    return {
      handled: true,
      error: 'Sesión OAuth caducada. Pulsa «Continuar con GitHub» otra vez.',
    };
  }

  try {
    const res = await authRequest('/auth/v1/token?grant_type=pkce', {
      auth_code: code,
      code_verifier: verifier,
    });
    cleanUrl();
    if (!res.ok) {
      const msg =
        res.data.error_description ||
        res.data.msg ||
        res.data.message ||
        res.data.error ||
        '';
      return { handled: true, error: translateAuthError(msg) };
    }
    const session = parseSession(res.data);
    if (!session) {
      return {
        handled: true,
        error: 'GitHub no devolvió sesión válida. Inténtalo de nuevo.',
      };
    }
    saveStoredCloudSession(session);
    return { handled: true, session };
  } catch (err) {
    cleanUrl();
    const msg = err instanceof Error ? err.message : String(err);
    return { handled: true, error: translateAuthError(msg) };
  }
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
        handle:
          typeof parsed.user.handle === 'string' ? parsed.user.handle : undefined,
        provider: parsed.user.provider === 'github' ? 'github' : 'email',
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
