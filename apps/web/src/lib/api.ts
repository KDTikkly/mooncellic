export const API_BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");
export const API_ENABLED = Boolean(API_BASE);

function buildInit(init?: RequestInit, token?: string | null): RequestInit {
  // 注意顺序：先展开 init，再合并 headers，避免 init.headers 覆盖掉 Content-Type
  return {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init?.headers || {})
    }
  };
}

/** 失败时返回 null（用于可降级为本地演示的请求）。 */
export async function apiRequest<T>(path: string, init?: RequestInit, token?: string | null): Promise<T | null> {
  if (!API_ENABLED) return null;
  try {
    const res = await fetch(`${API_BASE}${path}`, buildInit(init, token));
    return res.ok ? ((await res.json()) as T) : null;
  } catch { return null; }
}

export type ApiResult<T> = { ok: true; data: T } | { ok: false; status: number; error: string };

/** 保留错误码的请求（用于登录注册等需要向用户展示具体错误的场景）。 */
export async function apiCall<T>(path: string, init?: RequestInit, token?: string | null): Promise<ApiResult<T>> {
  if (!API_ENABLED) return { ok: false, status: 0, error: "API_DISABLED" };
  try {
    const res = await fetch(`${API_BASE}${path}`, buildInit(init, token));
    const body = await res.json().catch(() => ({}));
    if (res.ok) return { ok: true, data: body as T };
    return { ok: false, status: res.status, error: typeof body?.error === "string" ? body.error : `HTTP_${res.status}` };
  } catch {
    return { ok: false, status: 0, error: "NETWORK_ERROR" };
  }
}
