import { useState } from "react";
import { BookMarked, Cpu, CreditCard, History, LogOut, MapPin, Sparkles, User, Wallet } from "lucide-react";
import { MCP_URL, PRICING_PLANS } from "../data/mooncellicData";
import { logoutRemote } from "../lib/auth";
import { AppTab, isProPlan, useMooncellicStore } from "../store/useMooncellicStore";

export function WorkspacePage() {
  const s = useMooncellicStore();
  const pro = isProPlan(s.plan);
  const trip = s.trips[s.activeTripId] || Object.values(s.trips)[0];
  const [cmd, setCmd] = useState("");
  const [passportCountry, setPassportCountry] = useState<"CN" | "US" | "JP">("CN");

  const navItems: { id: AppTab; label: string; icon: typeof Cpu }[] = [
    { id: "ai", label: "AI 连接 (MCP)", icon: Cpu },
    { id: "points", label: "钱包与 AI 卡包", icon: CreditCard },
    { id: "passport", label: "护照与签证", icon: BookMarked },
    { id: "footprints", label: "去过的地方", icon: MapPin },
    { id: "billing", label: "会员与账单", icon: Sparkles },
    { id: "changelog", label: "更新记录 v2.3", icon: History }
  ];

  return (
    <section className="min-h-screen bg-[#FAF9F5] flex flex-col lg:flex-row">
      {/* Left Sidebar */}
      <aside className="w-full lg:w-72 bg-[#F4F1EA] border-b lg:border-b-0 lg:border-r border-[#E8E5DE] flex flex-col shrink-0">
        <div className="p-4 border-b border-[#E8E5DE] flex items-center justify-between">
          <button type="button" onClick={() => s.setView("home")} className="flex items-center gap-2 font-semibold text-sm">
            <img src="/brand/Mooncellic_Icon.svg" alt="Mooncellic" className="w-6 h-6" /><span>Mooncellic</span>
          </button>
          <button type="button" onClick={() => s.setView("home")} className="text-xs text-stone-500 hover:text-[#141413]">返回首页</button>
        </div>

        <div className="p-3 space-y-1">
          {navItems.map(item => {
            const Icon = item.icon;
            const active = s.appTab === item.id;
            return (
              <button key={item.id} type="button" onClick={() => s.setAppTab(item.id)} className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition ${active ? "bg-[#CC785C] text-white" : "text-stone-700 hover:bg-white/70"}`}>
                <Icon className="w-4 h-4" /><span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="p-3 border-t border-[#E8E5DE] flex-1">
          <div className="px-2.5 mb-2 text-[11px] font-mono uppercase text-stone-400">我的行程</div>
          <div className="space-y-1.5">
            {Object.values(s.trips).map(t => (
              <button key={t.id} type="button" onClick={() => s.openTrip(t.id)} className={`w-full text-left p-3 rounded-2xl border transition ${s.appTab === "trip" && s.activeTripId === t.id ? "bg-white border-[#CC785C]" : "bg-white/60 border-transparent hover:bg-white"}`}>
                <div className="font-semibold text-sm truncate">{t.title}</div>
                <div className="text-[11px] text-stone-500 mt-0.5">{t.daysCount} 天 · {t.members.length} 人同行</div>
              </button>
            ))}
          </div>
        </div>

        <div className="p-3 border-t border-[#E8E5DE]">
          {s.user ? (
            <div className="p-2.5 rounded-2xl bg-white border border-[#E8E5DE] flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-xs font-semibold truncate">{s.user.name}</div>
                <div className="text-[10px] text-stone-500 truncate">{s.user.email || s.user.providers.join(" / ")}</div>
              </div>
              <button
                type="button"
                onClick={async () => { if (s.authToken) await logoutRemote(s.authToken); s.logout(); s.showToast("已退出登录"); }}
                className="p-1.5 rounded-full hover:bg-[#FDF4F0] text-stone-500 hover:text-[#A94F32]"
                aria-label="退出登录"
                title="退出登录"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => s.openAuth("login")}
              className="w-full py-2.5 px-3 rounded-2xl bg-white border border-[#E8E5DE] hover:border-[#CC785C] text-xs font-semibold text-[#141413] inline-flex items-center justify-center gap-1.5 transition"
            >
              <User className="w-3.5 h-3.5 text-[#CC785C]" /><span>登录 / 注册（Google · Apple）</span>
            </button>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 max-w-5xl mx-auto w-full">
        {s.appTab === "trip" && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <div className="text-xs font-mono text-[#A94F32]">{trip.subtitle}</div>
                <h1 className="font-serif-display text-3xl mt-0.5">{trip.title}</h1>
                <div className="text-xs text-stone-500 mt-1">{trip.dates} · {trip.members.join("、")}</div>
              </div>
              <button type="button" onClick={() => s.setModal({ type: "split", tripId: trip.id })} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#CC785C] text-white text-xs font-semibold hover:bg-[#B26045]">
                <Wallet className="w-4 h-4" /><span>搭子记账 & 钱包结账</span>
              </button>
            </div>

            <form onSubmit={e => { e.preventDefault(); if (!cmd.trim()) return; s.addTripItem(trip.id, cmd.trim()); setCmd(""); s.showToast("AI 已实时同步新安排至时间线"); }} className="bg-white border border-[#E8E5DE] rounded-2xl p-2 pl-4 mb-6 flex gap-2">
              <input value={cmd} onChange={e => setCmd(e.target.value)} placeholder="试试对 AI 说：第二天下午 15:00 加去西湖游船..." className="w-full bg-transparent text-sm focus:outline-none py-1.5" />
              <button type="submit" className="shrink-0 px-4 py-2 rounded-xl bg-[#CC785C] text-white text-xs font-semibold">AI 实时同步</button>
            </form>

            <div className="space-y-3">
              {trip.items.filter(i => !i.hidden).map(item => (
                <div key={item.id} className="bg-white border border-[#E8E5DE] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold text-[#A94F32] bg-[#FDF4F0] px-2.5 py-1 rounded-lg">D{item.day} {item.time}</span>
                    <div>
                      <div className="font-semibold text-sm">{item.title}</div>
                      <div className="text-xs text-stone-500 mt-0.5">{item.note}</div>
                    </div>
                  </div>
                  <button type="button" onClick={() => s.toggleHideItem(trip.id, item.id)} className="px-2.5 py-1 rounded-lg border border-[#E8E5DE] text-xs text-stone-500 hover:bg-stone-100">我不看</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {s.appTab === "points" && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-mono text-[#A94F32]">MOONCELLIC WALLET</div>
                <h1 className="font-serif-display text-3xl mt-1">中国大陆快捷支付与 AI 卡包</h1>
              </div>
              <button type="button" onClick={() => pro ? s.setModal({ type: "addcard" }) : s.setModal({ type: "wallet" })} className="px-4 py-2 rounded-full bg-[#CC785C] text-white text-xs font-semibold">+ 添加境外银行卡</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(["wechat", "alipay"] as const).map(ch => (
                <div key={ch} className="bg-white border border-[#E8E5DE] rounded-2xl p-5 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-semibold text-sm">{ch === "wechat" ? "微信支付" : "支付宝"}</div>
                    <div className="text-xs text-stone-500 mt-0.5">{pro ? (s.autoPay[ch].signed ? `已免密 · 上限 ¥${s.autoPay[ch].limit}` : "Pro 可签约免密代扣") : "Plus 仅单次扫码"}</div>
                  </div>
                  <button type="button" onClick={() => s.setModal({ type: "autopay", channel: ch })} className="px-3 py-1.5 rounded-full bg-[#FDF4F0] text-[#A94F32] text-xs font-semibold">
                    {pro ? (s.autoPay[ch].signed ? "管理免密" : "签约免密") : "Pro 专属"}
                  </button>
                </div>
              ))}
              <div className="bg-white border border-[#E8E5DE] rounded-2xl p-5 flex items-center justify-between">
                <div><div className="font-semibold text-sm">银联云闪付</div><div className="text-xs text-stone-500 mt-0.5">62 开头银联卡快捷授权</div></div>
                <span className="text-xs text-[#A94F32] font-semibold">已就绪</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {s.walletCards.map(c => (
                <div key={c.id} className="wallet-card-surface rounded-3xl p-5 border border-[#E8E5DE]">
                  <div className="flex justify-between mb-4"><div className="emv-chip" /><span className="text-xs font-mono font-bold">{c.brand}</span></div>
                  <div className="font-mono text-base tracking-widest">•••• •••• •••• {c.last4}</div>
                  <div className="text-xs text-[#A94F32] mt-1">结账虚拟卡号：•••• {c.virtualLast4} · 单次上限 ¥{c.singleLimit}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {s.appTab === "passport" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h1 className="font-serif-display text-3xl">护照与 90 天签证雷达</h1>
              <select value={passportCountry} onChange={e => setPassportCountry(e.target.value as "CN" | "US" | "JP")} className="px-3 py-2 rounded-full bg-white border border-[#E8E5DE] text-xs">
                <option value="CN">中国护照（免签/落地签 127+）</option>
                <option value="US">US Passport (186+)</option>
                <option value="JP">日本护照 (193+)</option>
              </select>
            </div>
            <div className="passport-spread rounded-3xl p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-[#7A1E24] text-amber-100 flex flex-col justify-between min-h-[190px]">
                <div className="text-xs font-mono opacity-80">E-PASSPORT · {passportCountry}</div>
                <div className="font-serif-display text-2xl">AI 免签资格校验已开启</div>
              </div>
              <div className="space-y-3 text-sm">
                <div className="p-4 rounded-2xl bg-white border border-[#E8E5DE]"><div className="font-semibold">日本 五年多次个人旅游签</div><div className="text-xs text-stone-500 mt-1">有效期至 2029-11-20 · 有效</div></div>
                <div className="p-4 rounded-2xl bg-[#FDF4F0] border border-[#CC785C]/40"><div className="font-semibold">申根 两年多次签证（即将到期预警）</div><div className="text-xs text-[#A94F32] mt-1">有效期至 2027-02-10 · 距到期不足 90 天</div></div>
              </div>
            </div>
          </div>
        )}

        {s.appTab === "ai" && (
          <div className="space-y-5">
            <h1 className="font-serif-display text-3xl">连接你的 AI (MCP)</h1>
            <div className="p-5 rounded-3xl bg-white border border-[#E8E5DE] flex flex-wrap items-center justify-between gap-3">
              <div className="font-mono text-sm">{MCP_URL}</div>
              <button type="button" onClick={() => { navigator.clipboard?.writeText(MCP_URL); s.showToast("MCP 地址已复制"); }} className="px-4 py-2 rounded-full bg-[#CC785C] text-white text-xs font-semibold">复制连接地址</button>
            </div>
          </div>
        )}

        {s.appTab === "footprints" && (
          <div>
            <h1 className="font-serif-display text-3xl mb-5">去过的地方 · Archive the World</h1>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {["上海 · 中国", "杭州 · 中国", "东京 · 日本", "大阪 · 日本", "纽约 · 美国", "乌尤尼 · 玻利维亚"].map(c => (
                <div key={c} className="p-4 rounded-2xl bg-white border border-[#E8E5DE] font-semibold text-sm">{c}</div>
              ))}
            </div>
          </div>
        )}

        {s.appTab === "billing" && (
          <div className="space-y-6">
            <h1 className="font-serif-display text-3xl">会员与账单</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PRICING_PLANS.filter(p => p.monthly > 0).map(p => (
                <div key={p.id} className={`p-5 rounded-3xl bg-white border ${s.plan === p.id ? "border-[#CC785C] ring-2 ring-[#CC785C]/15" : "border-[#E8E5DE]"}`}>
                  <div className="font-semibold">{p.name} <span className="text-xs font-mono text-stone-400">{p.en}</span></div>
                  <div className="font-serif-display text-3xl mt-2">¥{p.monthly}<span className="text-xs text-stone-500">/月</span></div>
                  <p className="text-xs text-stone-500 mt-2">{p.desc}</p>
                  <button type="button" onClick={() => { s.setPlan(p.id); s.showToast(`已切换至「${p.name}」方案`); }} className={`mt-4 w-full py-2 rounded-full text-xs font-semibold ${s.plan === p.id ? "bg-[#CC785C] text-white" : "bg-[#F4F1EA]"}`}>{s.plan === p.id ? "当前生效中" : `切换至 ${p.name}`}</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {s.appTab === "changelog" && (
          <div className="space-y-4">
            <h1 className="font-serif-display text-3xl">更新记录 · v2.3.0</h1>
            <div className="p-5 rounded-2xl bg-white border border-[#E8E5DE] text-sm text-stone-700 space-y-2">
              <div className="font-semibold">v2.3.0 · 2026-12-03</div>
              <p>• 升级为 React 19 + Fastify 5 + Redis 生产级前后端分离架构，上线 Pro 专属微信/支付宝免密支付签约、Web Passkey / iOS Face ID 授权及 VC 12–24 个月投资者关系专页。</p>
            </div>
          </div>
        )}
      </main>
    </section>
  );
}
