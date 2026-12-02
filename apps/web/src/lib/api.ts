const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T | null> {
  if (!API_BASE) return null;
  try {
    const res = await fetch(`${API_BASE}${path}`, { headers: { "Content-Type": "application/json", ...(init?.headers || {}) }, ...init });
    return res.ok ? ((await res.json()) as T) : null;
  } catch { return null; }
}
