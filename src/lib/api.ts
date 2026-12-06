const API_BASE = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000';

export function getStoredToken(): string | null {
  return localStorage.getItem('rihla_token');
}

export function setStoredToken(token: string | null): void {
  if (token) localStorage.setItem('rihla_token', token);
  else localStorage.removeItem('rihla_token');
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getStoredToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> | undefined),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    let detail = `Request failed (${res.status})`;
    try {
      const err = await res.json();
      if (err?.detail) detail = err.detail;
    } catch {
      // ignore parse errors
    }
    throw new Error(detail);
  }

  return res.json() as Promise<T>;
}
