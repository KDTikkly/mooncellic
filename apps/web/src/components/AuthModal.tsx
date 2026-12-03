import { useEffect, useRef, useState } from "react";
import { Mail, Lock, User, X, Sparkles } from "lucide-react";
import { API_ENABLED } from "../lib/api";
import {
  APPLE_ENABLED,
  GOOGLE_ENABLED,
  authErrorText,
  demoUser,
  loginWithApple,
  loginWithEmail,
  loginWithGoogle,
  mountGoogleButton,
  preloadApple,
  registerWithEmail
} from "../lib/auth";
import { useMooncellicStore, type AuthMode } from "../store/useMooncellicStore";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65Z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.94H1.29v3.09A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.28 14.3A7.22 7.22 0 0 1 4.9 12c0-.8.14-1.57.38-2.3V6.61H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.39l3.99-3.09Z" />
      <path fill="#EA4335" d="M12 4.76c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l3.99 3.09C6.23 6.87 8.88 4.76 12 4.76Z" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 fill-current" aria-hidden="true">
      <path d="M16.37 12.7c-.02-2.1 1.72-3.12 1.8-3.17-1-1.44-2.52-1.63-3.06-1.66-1.29-.13-2.54.77-3.2.77-.67 0-1.68-.75-2.77-.73-1.42.02-2.74.83-3.47 2.11-1.49 2.58-.38 6.4 1.06 8.49.71 1.02 1.55 2.17 2.66 2.13 1.07-.04 1.48-.69 2.77-.69 1.28 0 1.66.69 2.78.67 1.15-.02 1.88-1.04 2.58-2.07.82-1.19 1.15-2.34 1.17-2.4-.03-.01-2.29-.88-2.32-3.45ZM14.27 6.32c.59-.72.99-1.71.88-2.7-.85.03-1.89.57-2.49 1.28-.54.63-1.02 1.64-.89 2.61.95.07 1.91-.48 2.5-1.19Z" />
    </svg>
  );
}

export function AuthModal() {
  const s = useMooncellicStore();
  const isAuth = s.modal?.type === "auth";
  const mode: AuthMode = s.modal?.type === "auth" ? s.modal.mode : "login";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const googleBtnRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isAuth) return;
    setError(null);
    preloadApple();
  }, [isAuth, mode]);

  useEffect(() => {
    if (!isAuth || !GOOGLE_ENABLED || !googleBtnRef.current) return;
    let cancelled = false;
    mountGoogleButton(googleBtnRef.current, mode, async (credential, nonce) => {
      if (cancelled) return;
      setBusy(true);
      setError(null);
      const res = await loginWithGoogle(credential, nonce);
      setBusy(false);
      if (!res.ok) {
        setError(authErrorText(res.error));
        return;
      }
      s.setSession(res.data.user, res.data.token);
      s.setModal(null);
      s.setDot("jump", `欢迎回来，${res.data.user.name}！`);
      s.showToast(`已通过 Google 登录 · ${res.data.user.name}`);
    }).catch(() => {
      if (!cancelled) setError("Google 登录组件加载失败，请检查网络或稍后重试。");
    });
    return () => { cancelled = true; };
  }, [isAuth, mode]);

  if (!isAuth) return null;

  function switchMode(next: AuthMode) {
    setError(null);
    s.setModal({ type: "auth", mode: next });
  }

  async function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const trimmedEmail = email.trim();
    const trimmedName = name.trim();
    if (!trimmedEmail || !password) {
      setError("请填写邮箱和密码。");
      return;
    }
    if (mode === "register" && password.length < 8) {
      setError("密码至少需要 8 位字符。");
      return;
    }

    if (!API_ENABLED) {
      const u = demoUser("password", mode === "register" ? (trimmedName || trimmedEmail.split("@")[0]) : trimmedEmail.split("@")[0], trimmedEmail);
      s.setSession(u, null);
      s.setModal(null);
      s.setDot("jump", `欢迎来到 Mooncellic，${u.name}！`);
      s.showToast(mode === "register" ? `注册成功（演示模式）· ${u.name}` : `登录成功（演示模式）· ${u.name}`);
      return;
    }

    setBusy(true);
    const res = mode === "register"
      ? await registerWithEmail(trimmedName || trimmedEmail.split("@")[0], trimmedEmail, password)
      : await loginWithEmail(trimmedEmail, password);
    setBusy(false);

    if (!res.ok) {
      setError(authErrorText(res.error));
      return;
    }
    s.setSession(res.data.user, res.data.token);
    s.setModal(null);
    s.setDot("jump", `欢迎回来，${res.data.user.name}！`);
    s.showToast(mode === "register" ? `账号注册成功 · ${res.data.user.name}` : `欢迎回来 · ${res.data.user.name}`);
  }

  function handleDemoGoogle() {
    const u = demoUser("google", "Google 旅行者", "traveler@gmail.com");
    s.setSession(u, null);
    s.setModal(null);
    s.setDot("jump", `已通过 Google 快捷登录，欢迎 ${u.name}！`);
    s.showToast("已通过 Google 快捷登录（演示模式）");
  }

  async function handleAppleClick() {
    setError(null);
    if (!APPLE_ENABLED) {
      const u = demoUser("apple", "Apple 旅行者", "traveler@icloud.com");
      s.setSession(u, null);
      s.setModal(null);
      s.setDot("jump", `已通过 Apple 快捷登录，欢迎 ${u.name}！`);
      s.showToast("已通过 Apple 快捷登录（演示模式）");
      return;
    }
    setBusy(true);
    try {
      const res = await loginWithApple();
      setBusy(false);
      if (!res.ok) {
        setError(authErrorText(res.error));
        return;
      }
      s.setSession(res.data.user, res.data.token);
      s.setModal(null);
      s.setDot("jump", `欢迎回来，${res.data.user.name}！`);
      s.showToast(`已通过 Apple 登录 · ${res.data.user.name}`);
    } catch {
      setBusy(false);
      setError("已取消 Apple 登录或授权未完成。");
    }
  }

  const demoNotice = !API_ENABLED || !GOOGLE_ENABLED || !APPLE_ENABLED;

  return (
    <div
      onClick={e => { if (e.target === e.currentTarget && !busy) s.setModal(null); }}
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-[#FAF9F5] border border-[#E8E5DE] rounded-3xl max-w-md w-full max-h-[92vh] overflow-y-auto p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <img src="/brand/Mooncellic_Icon.svg" alt="Mooncellic" className="w-5 h-5" />
            <span className="text-xs font-mono text-[#A94F32]">MOONCELLIC ACCOUNT</span>
          </div>
          <button type="button" disabled={busy} onClick={() => s.setModal(null)} className="p-1.5 rounded-full hover:bg-stone-200 disabled:opacity-40" aria-label="关闭">
            <X className="w-4 h-4" />
          </button>
        </div>

        <h2 className="font-serif-display text-2xl">{mode === "register" ? "创建 Mooncellic 账号" : "欢迎回到 Mooncellic"}</h2>
        <p className="text-xs text-stone-500 mt-1">
          {mode === "register" ? "同步行程、酒店积分卡包与多端协作空间" : "使用第三方快捷登录或邮箱密码进入工作台"}
        </p>

        {/* 模式切换 */}
        <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-[#F4F1EA] border border-[#E8E5DE] text-xs font-medium mt-5 mb-5">
          <button type="button" onClick={() => switchMode("login")} className={`py-2 rounded-full transition ${mode === "login" ? "bg-white font-semibold shadow-2xs text-[#141413]" : "text-stone-500"}`}>
            登录账号
          </button>
          <button type="button" onClick={() => switchMode("register")} className={`py-2 rounded-full transition ${mode === "register" ? "bg-white font-semibold shadow-2xs text-[#141413]" : "text-stone-500"}`}>
            注册新账号
          </button>
        </div>

        {/* 第三方快捷登录 */}
        <div className="space-y-2.5">
          {GOOGLE_ENABLED ? (
            <div ref={googleBtnRef} className="w-full min-h-[42px] flex items-center justify-center" />
          ) : (
            <button
              type="button"
              disabled={busy}
              onClick={handleDemoGoogle}
              className="w-full py-2.5 px-4 rounded-full bg-white border border-[#E8E5DE] hover:border-[#CC785C] text-sm font-medium text-[#141413] inline-flex items-center justify-center gap-2.5 transition disabled:opacity-50"
            >
              <GoogleIcon />
              <span>{mode === "register" ? "使用 Google 快捷注册" : "使用 Google 快捷登录"}</span>
            </button>
          )}

          <button
            type="button"
            disabled={busy}
            onClick={handleAppleClick}
            className="w-full py-2.5 px-4 rounded-full bg-[#141413] hover:bg-stone-800 text-white text-sm font-medium inline-flex items-center justify-center gap-2.5 transition disabled:opacity-50"
          >
            <AppleIcon />
            <span>{mode === "register" ? "使用 Apple 快捷注册" : "使用 Apple 快捷登录"}</span>
          </button>
        </div>

        <div className="my-5 flex items-center gap-3 text-[11px] text-stone-400">
          <div className="h-px flex-1 bg-[#E8E5DE]" />
          <span>或使用邮箱{mode === "register" ? "注册" : "登录"}</span>
          <div className="h-px flex-1 bg-[#E8E5DE]" />
        </div>

        {/* 邮箱密码表单 */}
        <form onSubmit={handleEmailSubmit} className="space-y-3">
          {mode === "register" && (
            <div className="relative">
              <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                maxLength={40}
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="你的昵称（如 林书禾）"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-[#E8E5DE] text-sm focus:outline-none focus:border-[#CC785C]"
              />
            </div>
          )}

          <div className="relative">
            <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="邮箱地址"
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-[#E8E5DE] text-sm focus:outline-none focus:border-[#CC785C]"
            />
          </div>

          <div className="relative">
            <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              required
              minLength={mode === "register" ? 8 : 1}
              autoComplete={mode === "register" ? "new-password" : "current-password"}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder={mode === "register" ? "设置密码（至少 8 位）" : "输入密码"}
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-[#E8E5DE] text-sm focus:outline-none focus:border-[#CC785C]"
            />
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-[#FDF4F0] border border-[#CC785C]/40 text-xs text-[#A94F32]">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full py-3 rounded-full bg-[#CC785C] hover:bg-[#B26045] text-white text-sm font-semibold transition disabled:opacity-50"
          >
            {busy ? "正在处理..." : mode === "register" ? "立即注册并进入" : "登录 Mooncellic"}
          </button>
        </form>

        {demoNotice && (
          <div className="mt-4 p-3 rounded-2xl bg-[#F4F1EA] border border-[#E8E5DE] text-[11px] text-stone-600 flex items-start gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#CC785C] shrink-0 mt-0.5" />
            <span>当前未配置全部 OAuth 环境变量，未配置的登录方式将以演示账号直接体验；部署时填入 `VITE_GOOGLE_CLIENT_ID` / `VITE_APPLE_CLIENT_ID` 与后端对应变量即可切换真实校验。</span>
          </div>
        )}
      </div>
    </div>
  );
}
