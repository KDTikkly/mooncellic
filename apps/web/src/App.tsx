import { useState } from "react";
import { ArrowRight, ArrowUpRight, KeyRound, ScanFace, Sparkles, X } from "lucide-react";
import { isProPlan, useMooncellicStore } from "./store/useMooncellicStore";
import { MooncellicDot } from "./components/MooncellicDot";
import { InvestorsPage } from "./components/InvestorsPage";
import { apiRequest } from "./lib/api";

export default function App() {
  const store = useMooncellicStore();
  const pro = isProPlan(store.plan);
  const [prompt, setPrompt] = useState("");
  const [signChannel, setSignChannel] = useState<"wechat" | "alipay" | null>(null);
  const [signLimit, setSignLimit] = useState(1000);
  const [verifying, setVerifying] = useState(false);

  async function handleConfirmAutoPay() {
    if (!signChannel) return;
    setVerifying(true);
    const chg = await apiRequest<{ challengeId: string }>("/api/wallet/auth/challenge", {
      method: "POST",
      body: JSON.stringify({ platform: store.authPlatform, purpose: `autopay_${signChannel}` })
    });
    const res = await apiRequest<{ agreement?: { agreementNo: string } }>("/api/wallet/autopay/sign", {
      method: "POST",
      body: JSON.stringify({
        plan: store.plan,
        channel: signChannel,
        singleLimit: signLimit,
        challengeId: chg?.challengeId || "local_demo_chg",
        authPlatform: store.authPlatform
      })
    });
    setTimeout(() => {
      const no = res?.agreement?.agreementNo || `${signChannel === "wechat" ? "WX-AP-" : "ALI-AP-"}${Math.floor(100000 + Math.random() * 900000)}`;
      store.signAutoPay(signChannel, signLimit, no);
      setVerifying(false);
      setSignChannel(null);
    }, 650);
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#141413]">
      {/* Floating Pill Navbar */}
      <header className="fixed top-4 left-0 right-0 z-40 px-4 pointer-events-none">
        <div className="max-w-6xl mx-auto pointer-events-auto bg-[#FAF9F5]/90 backdrop-blur-md border border-[#E8E5DE] rounded-full px-5 h-14 flex items-center justify-between">
          <button type="button" onClick={() => store.setView("home")} className="flex items-center gap-2 font-semibold text-sm">
            <img src="/brand/Mooncellic_Icon.svg" alt="Mooncellic" className="w-6 h-6" />
            <span>Mooncellic</span>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#F4F1EA] text-stone-600">月格</span>
          </button>

          <div className="flex items-center gap-2">
            <div className="inline-flex p-0.5 rounded-full bg-[#F4F1EA] border border-[#E8E5DE] text-[11px] font-semibold">
              <button type="button" onClick={() => store.setLocale("zh")} className={`px-2.5 py-1 rounded-full ${store.locale === "zh" ? "bg-[#141413] text-white" : "text-stone-600"}`}>中文</button>
              <button type="button" onClick={() => store.setLocale("en")} className={`px-2.5 py-1 rounded-full ${store.locale === "en" ? "bg-[#141413] text-white" : "text-stone-600"}`}>EN</button>
            </div>
            <button type="button" onClick={() => store.setView("investors")} className="hidden sm:inline-flex px-3 py-1.5 rounded-full text-xs font-medium text-stone-600 hover:text-[#141413]">
              投资者关系
            </button>
            <button type="button" onClick={() => store.setView("home")} className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#CC785C] text-white text-xs font-semibold hover:bg-[#B26045]">
              <span>进入工作台</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {store.view === "investors" ? (
        <InvestorsPage />
      ) : (
        <main className="pt-28 pb-24 px-4 sm:px-6 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E8E5DE] text-xs text-stone-600 mb-6">
                <span className="w-2 h-2 rounded-full bg-[#CC785C]" />
                <span>Mooncellic 月格旅行 · AI-Native Travel OS</span>
              </div>
              <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-[46px] leading-[1.2] text-[#141413]">
                {store.locale === "zh" ? (
                  <>把收藏夹里的「下次一定」，<br /><span className="highlight-mark">一句变成「明天出发」。</span></>
                ) : (
                  <>Plan with any AI.<br /><span className="highlight-mark">Depart with zero friction.</span></>
                )}
              </h1>
              <p className="mt-5 text-base text-stone-600 max-w-xl leading-relaxed">
                {store.locale === "zh"
                  ? "一句话直连实时机票高铁与酒店积分价，自动同步到微信小程序；轻行 Plus 专注规划单次扫码，同行 Pro 解锁 Grok Bot / 月小格 Dot / Muse 自动执行与微信/支付宝免密分账。"
                  : "Real-time flights, Hyatt & Marriott points math, and virtual-card group splits connected natively to ChatGPT, Claude, and Cursor via MCP."}
              </p>

              <form
                onSubmit={e => {
                  e.preventDefault();
                  store.setDot("work", `正在为你规划「${prompt || "杭州周末 4 人搭子局"}」…`);
                }}
                className="mt-7 bg-white border border-[#E8E5DE] rounded-2xl p-2 pl-4 flex flex-col sm:flex-row gap-2 shadow-xs"
              >
                <div className="flex items-center gap-2 flex-1">
                  <Sparkles className="w-4 h-4 text-[#CC785C] shrink-0" />
                  <input
                    value={prompt}
                    onChange={e => setPrompt(e.target.value)}
                    placeholder="说说你的计划：周末 4 人去杭州 / 12 月上海飞东京用凯悦积分..."
                    className="w-full bg-transparent text-sm focus:outline-none py-2"
                  />
                </div>
                <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#CC785C] text-white text-sm font-semibold hover:bg-[#B26045] inline-flex items-center justify-center gap-1.5">
                  <span>生成真实行程</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Right Wallet & Split Preview Card */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white border border-[#E8E5DE] rounded-3xl p-5">
                <div className="flex items-center justify-between mb-3.5">
                  <span className="text-[11px] font-mono text-stone-500">MOONCELLIC WALLET</span>
                  <div className="inline-flex p-0.5 rounded-full bg-[#F4F1EA] border border-[#E8E5DE] text-[10px]">
                    <button type="button" onClick={() => store.setPlan("轻行")} className={`px-2 py-0.5 rounded-full ${!pro ? "bg-white font-semibold" : "text-stone-500"}`}>Plus 扫码</button>
                    <button type="button" onClick={() => store.setPlan("同行")} className={`px-2 py-0.5 rounded-full ${pro ? "bg-[#CC785C] text-white font-semibold" : "text-stone-500"}`}>Pro 免密</button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-3">
                  {(["wechat", "alipay"] as const).map(ch => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => (pro ? setSignChannel(ch) : store.setDot("wave", "Plus 用户只需单次扫码支付，升级 Pro 可签约免密～"))}
                      className="p-3 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DE] hover:border-[#CC785C] text-left"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="w-2 h-2 rounded-full" style={{ background: ch === "wechat" ? "#07C160" : "#1677FF" }} />
                        <span className="text-[10px] text-[#A94F32]">{pro ? (store.autoPay[ch].signed ? "已免密" : "签免密") : "仅扫码"}</span>
                      </div>
                      <div className="text-xs font-semibold">{ch === "wechat" ? "微信支付" : "支付宝"}</div>
                    </button>
                  ))}
                  <div className="p-3 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DE] text-left">
                    <div className="flex items-center justify-between mb-1">
                      <span className="w-2 h-2 rounded-full bg-[#E21A22]" />
                      <span className="text-[10px] text-stone-400">已就绪</span>
                    </div>
                    <div className="text-xs font-semibold">云闪付</div>
                  </div>
                </div>
                <div className="text-[11px] text-stone-500">
                  {pro ? "Pro 已解锁 Grok Bot / 月小格 Dot / Muse 自动执行与虚拟卡托管" : "轻行 Plus 专注行程规划，无需免密签约与绑卡"}
                </div>
              </div>
            </div>
          </div>

          {/* Curated Destination Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {[
              { img: "/assets/hangzhou.jpg", title: "杭州西湖晨雾与灵隐轻徒步", sub: "4 人搭子局 · 人均 ¥420" },
              { img: "/assets/tokyo.jpg", title: "东京 4 日建筑、咖啡与日落", sub: "凯悦积分优化 · 人均 ¥4,350" },
              { img: "/assets/kyoto.jpg", title: "京都町屋夜色与鸭川慢游", sub: "关西直飞比价 · 人均 ¥3,890" }
            ].map(item => (
              <div key={item.title} className="bg-white border border-[#E8E5DE] rounded-3xl overflow-hidden">
                <img src={item.img} alt={item.title} className="w-full aspect-[4/3] object-cover" />
                <div className="p-5">
                  <div className="text-xs text-stone-500">{item.sub}</div>
                  <h3 className="font-serif-display text-xl mt-1">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>

          {/* Footer with Bottom VC Investor Jump */}
          <footer className="pt-8 border-t border-[#E8E5DE] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-stone-500">
            <div>© 2026 Mooncellic · 月格旅行 · mooncellic.com</div>
            <button
              type="button"
              onClick={() => store.setView("investors")}
              className="px-4 py-1.5 rounded-full bg-[#FDF4F0] border border-[#CC785C]/35 text-[#A94F32] font-semibold hover:bg-[#CC785C] hover:text-white transition"
            >
              投资者关系 · 12–24 个月规划与融资 (For VCs) →
            </button>
          </footer>
        </main>
      )}

      {/* Pro Auto-Pay Signing + Passkey / Face ID Verification Modal */}
      {signChannel && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF9F5] border border-[#E8E5DE] rounded-3xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-[#A94F32]">PRO 免密签约 · {signChannel === "wechat" ? "微信支付" : "支付宝"}</span>
              <button type="button" onClick={() => setSignChannel(null)} className="p-1.5 rounded-full hover:bg-stone-200"><X className="w-4 h-4" /></button>
            </div>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-full bg-[#F4F1EA] border border-[#E8E5DE] mb-4 text-xs">
              <button type="button" onClick={() => store.setAuthPlatform("web")} className={`py-1.5 rounded-full flex items-center justify-center gap-1 ${store.authPlatform === "web" ? "bg-white font-semibold" : "text-stone-500"}`}><KeyRound className="w-3.5 h-3.5 text-[#CC785C]" /> Web Passkey</button>
              <button type="button" onClick={() => store.setAuthPlatform("ios")} className={`py-1.5 rounded-full flex items-center justify-center gap-1 ${store.authPlatform === "ios" ? "bg-white font-semibold" : "text-stone-500"}`}><ScanFace className="w-3.5 h-3.5 text-[#CC785C]" /> iOS Face ID</button>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-5 text-xs">
              {[500, 1000, 3000].map(lim => (
                <button key={lim} type="button" onClick={() => setSignLimit(lim)} className={`py-2 rounded-xl border font-mono font-semibold ${signLimit === lim ? "bg-[#FDF4F0] border-[#CC785C] text-[#A94F32]" : "bg-white border-[#E8E5DE]"}`}>¥{lim}</button>
              ))}
            </div>
            <button type="button" disabled={verifying} onClick={handleConfirmAutoPay} className="w-full py-3 rounded-full bg-[#CC785C] text-white text-sm font-semibold hover:bg-[#B26045]">
              {verifying ? "正在验证设备签名..." : `通过 ${store.authPlatform === "web" ? "Web Passkey" : "iOS Face ID"} 签约免密`}
            </button>
          </div>
        </div>
      )}

      <MooncellicDot />
    </div>
  );
}
