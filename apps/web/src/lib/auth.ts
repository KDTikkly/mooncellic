import { apiCall, API_ENABLED } from "./api";
import type { AuthUser } from "../store/useMooncellicStore";

export const GOOGLE_CLIENT_ID = (import.meta.env.VITE_GOOGLE_CLIENT_ID || "").trim();
export const APPLE_CLIENT_ID = (import.meta.env.VITE_APPLE_CLIENT_ID || "").trim();
export const APPLE_REDIRECT_URI = (import.meta.env.VITE_APPLE_REDIRECT_URI || "").trim();

/** 真实 OAuth 需要同时配置后端 API 与对应 Client ID，否则走本地演示登录。 */
export const GOOGLE_ENABLED = API_ENABLED && Boolean(GOOGLE_CLIENT_ID);
export const APPLE_ENABLED = API_ENABLED && Boolean(APPLE_CLIENT_ID);

const GOOGLE_GSI_SRC = "https://accounts.google.com/gsi/client";
const APPLE_JS_SRC = "https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/zh_CN/appleid.auth.js";

interface GoogleCredentialResponse { credential: string }
interface AppleSignInResponse {
  authorization: { id_token: string; code: string; state?: string };
  user?: { email?: string; name?: { firstName?: string; lastName?: string } };
}

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize(opts: { client_id: string; callback: (r: GoogleCredentialResponse) => void; nonce?: string; ux_mode?: "popup" | "redirect"; auto_select?: boolean; cancel_on_tap_outside?: boolean }): void;
          renderButton(el: HTMLElement, opts: Record<string, unknown>): void;
          disableAutoSelect(): void;
        };
      };
    };
    AppleID?: {
      auth: {
        init(opts: { clientId: string; scope: string; redirectURI: string; state: string; nonce: string; usePopup: boolean }): void;
        signIn(): Promise<AppleSignInResponse>;
      };
    };
  }
}

const scriptCache = new Map<string, Promise<void>>();
export function loadScript(src: string): Promise<void> {
  const cached = scriptCache.get(src);
  if (cached) return cached;
  const p = new Promise<void>((resolve, reject) => {
    const el = document.createElement("script");
    el.src = src;
    el.async = true;
    el.defer = true;
    el.onload = () => resolve();
    el.onerror = () => { scriptCache.delete(src); reject(new Error(`Failed to load ${src}`)); };
    document.head.appendChild(el);
  });
  scriptCache.set(src, p);
  return p;
}

export function randomNonce(bytes = 24) {
  const buf = new Uint8Array(bytes);
  crypto.getRandomValues(buf);
  return Array.from(buf, b => b.toString(16).padStart(2, "0")).join("");
}

export interface SessionResponse { token: string; user: AuthUser }

export const AUTH_ERROR_TEXT: Record<string, string> = {
  INVALID_INPUT: "请检查填写内容：邮箱格式正确，密码至少 8 位。",
  EMAIL_TAKEN: "该邮箱已注册，请直接登录。",
  INVALID_CREDENTIALS: "邮箱或密码不正确。",
  TOO_MANY_ATTEMPTS: "尝试次数过多，请 15 分钟后再试。",
  INVALID_TOKEN: "第三方登录校验失败，请重试。",
  TOKEN_REPLAYED: "登录凭证已失效，请重新授权。",
  PROVIDER_NOT_CONFIGURED: "服务端尚未配置该登录方式。",
  NETWORK_ERROR: "无法连接 Mooncellic 服务，请检查网络后重试。"
};
export const authErrorText = (code: string) => AUTH_ERROR_TEXT[code] || "登录失败，请稍后重试。";

/* ---------- Google ---------- */

export async function mountGoogleButton(el: HTMLElement, mode: "login" | "register", onCredential: (credential: string, nonce: string) => void) {
  await loadScript(GOOGLE_GSI_SRC);
  const g = window.google?.accounts?.id;
  if (!g) throw new Error("Google Identity Services unavailable");
  const nonce = randomNonce();
  g.initialize({ client_id: GOOGLE_CLIENT_ID, nonce, ux_mode: "popup", auto_select: false, cancel_on_tap_outside: true, callback: r => onCredential(r.credential, nonce) });
  el.innerHTML = "";
  g.renderButton(el, {
    type: "standard",
    theme: "outline",
    size: "large",
    shape: "pill",
    text: mode === "register" ? "signup_with" : "continue_with",
    logo_alignment: "center",
    locale: "zh_CN",
    width: Math.min(400, Math.max(200, Math.floor(el.clientWidth || 320)))
  });
}

export const loginWithGoogle = (credential: string, nonce: string) =>
  apiCall<SessionResponse>("/api/auth/oauth/google", { method: "POST", body: JSON.stringify({ credential, nonce }) });

/* ---------- Apple ---------- */

export const preloadApple = () => (APPLE_ENABLED ? loadScript(APPLE_JS_SRC).catch(() => undefined) : Promise.resolve());

export async function loginWithApple() {
  await loadScript(APPLE_JS_SRC);
  const apple = window.AppleID;
  if (!apple) throw new Error("Sign in with Apple JS unavailable");
  const nonce = randomNonce();
  const state = randomNonce(16);
  apple.auth.init({
    clientId: APPLE_CLIENT_ID,
    scope: "name email",
    redirectURI: APPLE_REDIRECT_URI || `${window.location.origin}/auth/apple/callback`,
    state,
    nonce,
    usePopup: true
  });
  const res = await apple.auth.signIn();
  if (res.authorization.state && res.authorization.state !== state) throw new Error("STATE_MISMATCH");
  const n = res.user?.name;
  const name = n ? [n.firstName, n.lastName].filter(Boolean).join(" ") : undefined;
  return apiCall<SessionResponse>("/api/auth/oauth/apple", { method: "POST", body: JSON.stringify({ idToken: res.authorization.id_token, nonce, name: name || undefined }) });
}

/* ---------- Email ---------- */

export const registerWithEmail = (name: string, email: string, password: string) =>
  apiCall<SessionResponse>("/api/auth/register", { method: "POST", body: JSON.stringify({ name, email, password }) });

export const loginWithEmail = (email: string, password: string) =>
  apiCall<SessionResponse>("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });

export const fetchMe = (token: string) => apiCall<{ user: AuthUser }>("/api/auth/me", { method: "GET" }, token);
export const logoutRemote = (token: string) => apiCall<{ ok: boolean }>("/api/auth/logout", { method: "POST", body: "{}" }, token);

/* ---------- 本地演示账号（未配置后端或 OAuth Client ID 时使用） ---------- */

export function demoUser(provider: "password" | "google" | "apple", name: string, email: string | null): AuthUser {
  return { id: `demo_${randomNonce(8)}`, name, email, providers: [provider], avatar: null, demo: true };
}
