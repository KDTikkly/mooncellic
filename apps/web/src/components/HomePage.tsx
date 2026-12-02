import { useState } from "react";
import { ArrowRight, ArrowUpRight, BookMarked, Cpu, MessageCircle, Plane, ShieldCheck, Sparkles, Users, Wallet } from "lucide-react";
import { PRICING_PLANS, STORY_STEPS } from "../data/mooncellicData";
import { isProPlan, useMooncellicStore } from "../store/useMooncellicStore";

export function HomePage() {
  const s = useMooncellicStore();
  const pro = isProPlan(s.plan);
  const [prompt, setPrompt] = useState("");
  const [preview, setPreview] = useState<{ tripId: string; summary: string } | null>(null);
  const [storyIdx, setStoryIdx] = useState(0);

  function runPrompt(txt: string) {
    const q = txt.trim() || "杭州周末4人搭子局，住宿720元我多承担30元";
    let tripId = "tokyo";
    let summary = "已匹配东京 4 日实时方案：东航 MU523 含税 ¥1,680，新宿凯悦嘉轩 15,000 分/晚（性价比高于现金 ¥1,640），并已核验日本五年签有效。";
    if (q.includes("杭州") || q.includes("搭子")) {
      tripId = "hangzhou";
      summary = "已匹配杭州周末 4 人搭子方案：G7307 高铁 45m，湖滨民宿 ¥720 支持不均等分摊（本人含+¥30 为 ¥210），全员确认后仅授权本人份额。";
    } else if (q.includes("京都") || q.includes("大阪")) {
      tripId = "kyoto";
      summary = "已匹配京都 3 日慢游方案：春秋 9C6565 直飞关西 ¥1,002，覆盖祗园黄昏町屋与岚山早班竹林动线。";
    }
    setPreview({ tripId, summary });
    s.setDot("work", "已为你实时匹配航班、酒店积分与搭子分摊！");
  }

  const curStory = STORY_STEPS[storyIdx];
  const isYearly = s.billingCycle === "yearly";
  const activeCard = s.walletCards[0];

  return (
    <section>
      {/* 1. HERO */}
      <div className="hero-glow pt-28 sm:pt-32 pb-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E8E5DE] text-xs font-medium text-stone-600 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#CC785C]" />
              <span>Mooncellic 月格旅行 · AI-Native Travel OS</span>
            </div>
            <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-[44px] leading-[1.2] text-[#141413]">
              {s.locale === "zh" ? (
                <>把收藏夹里的「下次一定」，<br /><span className="highlight-mark">一句变成「明天出发」。</span></>
              ) : (
                <>Plan with any AI.<br /><span className="highlight-mark">Depart with zero friction.</span></>
              )}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-stone-600 leading-relaxed max-w-xl">
              {s.locale === "zh"
                ? "一句话直连实时机票高铁与酒店积分价，自动整理成可同步到微信小程序的时间线；轻行 Plus 专注规划单次扫码，同行 Pro 解锁 Grok Bot / 月小格 Dot / Muse 自动执行与微信/支付宝免密分账。"
                : "Real-time flights, Hyatt & Marriott points math, visa readiness, and private virtual-card splits connected natively to ChatGPT, Claude, and Cursor via MCP."}
            </p>

            <form onSubmit={e => { e.preventDefault(); runPrompt(prompt); }} className="mt-7 bg-white border border-[#E8E5DE] rounded-2xl p-2 pl-4 shadow-[0_12px_36px_-14px_rgba(20,20,19,0.12)] flex flex-col sm:flex-row gap-2">
              <div className="flex items-center gap-2.5 flex-1 min-w-0">
                <Sparkles className="w-4 h-4 text-[#CC785C] shrink-0" />
                <input value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="说说你的计划：周末 4 人去杭州 / 12 月上海飞东京用凯悦积分..." className="w-full bg-transparent text-sm focus:outline-none py-2" />
              </div>
              <button type="submit" className="shrink-0 px-6 py-2.5 rounded-xl bg-[#CC785C] text-white text-sm font-semibold hover:bg-[#B26045] transition inline-flex items-center justify-center gap-1.5">
                <span>{s.locale === "zh" ? "生成真实行程" : "Plan Trip"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-stone-400">大家都在搜：</span>
              {[
                { label: "杭州 4 人周末搭子", q: "杭州周末4人搭子局，住宿720元我多承担30元" },
                { label: "上海→东京 4 日积分房", q: "12月上海去东京4天，对比新宿凯悦积分价" },
                { label: "京都 3 日避人流", q: "京都3日古街与温泉慢游" }
              ].map(chip => (
                <button key={chip.label} type="button" onClick={() => { setPrompt(chip.q); runPrompt(chip.q); }} className="px-3 py-1.5 rounded-full bg-white border border-[#E8E5DE] text-stone-700 hover:border-[#CC785C] transition">
                  {chip.label}
                </button>
              ))}
            </div>

            {preview && (
              <div className="mt-5 bg-white border border-[#CC785C]/45 rounded-2xl p-4 shadow-sm">
                <div className="text-xs font-mono text-[#A94F32] mb-1.5">MOONCELLIC AI 已生成结构化方案</div>
                <p className="text-sm text-[#141413] leading-relaxed">{preview.summary}</p>
                <div className="mt-3 flex gap-2">
                  <button type="button" onClick={() => s.openTrip(preview.tripId)} className="px-4 py-1.5 rounded-full bg-[#CC785C] text-white text-xs font-semibold">在工作台打开完整行程 →</button>
                  <button type="button" onClick={() => setPreview(null)} className="px-3 py-1.5 rounded-full bg-[#F4F1EA] text-stone-600 text-xs">收起</button>
                </div>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <button type="button" onClick={() => s.setView("app")} className="px-5 py-2.5 rounded-full bg-[#CC785C] text-white text-xs sm:text-sm font-semibold hover:bg-[#B26045] transition inline-flex items-center gap-1.5">
                <span>打开网页版工作台</span><ArrowUpRight className="w-4 h-4" />
              </button>
              <button type="button" onClick={() => s.setModal({ type: "wechatqr" })} className="px-5 py-2.5 rounded-full bg-white border border-[#E8E5DE] text-[#141413] text-xs sm:text-sm font-medium hover:border-[#CC785C] transition inline-flex items-center gap-1.5">
                <MessageCircle className="w-4 h-4 text-[#CC785C]" /><span>微信小程序随身看</span>
              </button>
              <button type="button" onClick={() => s.setModal({ type: "wallet" })} className="px-4 py-2.5 rounded-full bg-white border border-[#E8E5DE] text-stone-600 text-xs sm:text-sm font-medium hover:border-[#CC785C] transition inline-flex items-center gap-1.5">
                <Wallet className="w-4 h-4 text-[#CC785C]" /><span>管理支付方式</span>
              </button>
            </div>
          </div>

          {/* Right Column: Live Hangzhou Split Card + Tiered Mooncellic Wallet Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-[#E8E5DE] rounded-3xl p-5 shadow-[0_14px_40px_-22px_rgba(20,20,19,0.12)]">
              <div className="flex items-center justify-between mb-3.5">
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#CC785C]" /><span className="text-xs font-semibold">杭州周末两日游 · 4 人同行</span></div>
                <span className="text-[11px] font-mono text-stone-400">G7307 · 45m</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center mb-3.5">
                <div className="p-2.5 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DE]"><div className="text-[10px] text-stone-500">湖滨民宿总价</div><div className="font-mono font-semibold text-sm mt-0.5">¥720</div></div>
                <div className="p-2.5 rounded-2xl bg-[#FDF4F0] border border-[#CC785C]/35"><div className="text-[10px] text-[#A94F32]">本人份额(含+30)</div><div className="font-mono font-semibold text-sm text-[#CC785C] mt-0.5">¥210</div></div>
                <div className="p-2.5 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DE]"><div className="text-[10px] text-stone-500">同伴确认</div><div className="font-mono font-semibold text-sm mt-0.5">3 / 4</div></div>
              </div>
              <div className="flex items-center justify-between text-xs pt-2.5 border-t border-[#E8E5DE]/80">
                <span className="text-stone-500">告别一人垫付全款，每人只授权自己份额</span>
                <button type="button" onClick={() => s.openTrip("hangzhou")} className="font-semibold text-[#CC785C] hover:text-[#B26045]">去体验 →</button>
              </div>
            </div>

            <div className="bg-white border border-[#E8E5DE] rounded-3xl p-5 shadow-[0_14px_40px_-22px_rgba(20,20,19,0.12)]">
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <span className="text-[11px] font-mono tracking-wider text-stone-500">MOONCELLIC WALLET</span>
                <div className="inline-flex items-center p-0.5 rounded-full bg-[#F4F1EA] border border-[#E8E5DE] text-[10px] font-medium">
                  <button type="button" onClick={() => { s.setPlan("轻行"); s.showToast("已切换至「轻行 Plus」：纯规划模式，仅使用单次扫码支付"); }} className={`px-2 py-0.5 rounded-full transition ${!pro ? "bg-white text-[#141413] font-semibold shadow-2xs" : "text-stone-500"}`}>Plus 扫码</button>
                  <button type="button" onClick={() => { s.setPlan("同行"); s.showToast("已切换至「同行 Pro」：解锁微信/支付宝免密签约与虚拟卡托管"); }} className={`px-2 py-0.5 rounded-full transition ${pro ? "bg-[#CC785C] text-white font-semibold" : "text-stone-500"}`}>Pro 免密</button>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 mb-3.5">
                {(["wechat", "alipay"] as const).map(ch => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => pro ? s.setModal({ type: "autopay", channel: ch }) : s.setModal({ type: "scanpay", title: "杭州周末两日游 · 本人住宿份额", channelName: ch === "wechat" ? "微信支付" : "支付宝", amountText: "¥210" })}
                    className={`p-3 rounded-2xl border text-left transition ${ch === "wechat" ? "bg-[#FDF4F0]/60 border-[#CC785C]/40" : "bg-[#FAF9F5] border-[#E8E5DE]"} hover:border-[#CC785C]`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="w-2 h-2 rounded-full" style={{ background: ch === "wechat" ? "#07C160" : "#1677FF" }} />
                      <span className="text-[10px] text-[#A94F32] font-medium">{pro ? (s.autoPay[ch].signed ? "已免密" : "签免密") : "仅扫码"}</span>
                    </div>
                    <div className="text-xs font-semibold">{ch === "wechat" ? "微信支付" : "支付宝"}</div>
                    <div className="text-[10px] text-stone-500 mt-0.5">{pro ? "Pro 免密代扣" : "单次扫码付"}</div>
                  </button>
                ))}
                <button type="button" onClick={() => s.openTrip("hangzhou")} className="p-3 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DE] hover:border-[#CC785C]/60 text-left transition">
                  <div className="flex items-center justify-between mb-1.5"><span className="w-2 h-2 rounded-full bg-[#E21A22]" /><span className="text-[10px] text-stone-400">{pro ? "已就绪" : "仅扫码"}</span></div>
                  <div className="text-xs font-semibold">云闪付</div>
                  <div className="text-[10px] text-stone-500 mt-0.5">62 银联卡</div>
                </button>
              </div>

              {pro ? (
                <div className="p-3 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DE] flex items-center justify-between gap-2.5">
                  <div className="min-w-0">
                    <div className="text-xs font-medium truncate">Pro 出境银行卡 · {activeCard ? `${activeCard.brand} •••• ${activeCard.last4}` : "支持 Visa / MC / 银联"}</div>
                    <div className="text-[11px] text-stone-500 mt-0.5">供 Grok Bot / 月小格 Dot / Muse 自动代订使用</div>
                  </div>
                  <button type="button" onClick={() => s.setModal({ type: "addcard" })} className="shrink-0 px-3 py-1.5 rounded-full bg-white border border-[#E8E5DE] hover:border-[#CC785C] text-xs font-semibold">+ 添卡</button>
                </div>
              ) : (
                <div className="p-3 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DE] flex items-center justify-between gap-2.5">
                  <div className="min-w-0">
                    <div className="text-xs font-medium">轻行 Plus 仅用于行程规划，无需免密或绑卡</div>
                    <div className="text-[11px] text-stone-500 mt-0.5">升级同行 Pro 解锁免密签约、虚拟卡与 Agent 自动执行</div>
                  </div>
                  <button type="button" onClick={() => s.setPlan("同行")} className="shrink-0 px-3 py-1.5 rounded-full bg-[#CC785C] text-white text-xs font-semibold">解锁 Pro</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. AI ECOSYSTEM STRIP */}
      <div className="border-y border-[#E8E5DE] bg-white/80 py-6 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xs font-medium text-stone-600 flex items-center gap-2"><Cpu className="w-4 h-4 text-[#CC785C]" /><span>支持把 Mooncellic 一键接进你手机和电脑里的常用 AI：</span></div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {["豆包", "千问", "灵光", "Claude", "ChatGPT", "Cursor", "WorkBuddy"].map(ai => (
              <button key={ai} type="button" onClick={() => { s.setWizardClient(ai); s.setView("wizard"); }} className="px-3.5 py-1.5 rounded-full bg-[#FAF9F5] border border-[#E8E5DE] text-xs font-semibold text-stone-700 hover:border-[#CC785C] transition">{ai}</button>
            ))}
          </div>
        </div>
      </div>

      {/* 3. CURATED DESTINATION CARDS */}
      <div className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#A94F32]">精选实景路线 · 点开就能用</span>
              <h2 className="font-serif-display text-3xl sm:text-4xl mt-2">周末短途与热门出境，路线账本都配齐</h2>
            </div>
            <button type="button" onClick={() => s.setView("app")} className="shrink-0 px-4 py-2 rounded-full bg-white border border-[#E8E5DE] text-xs font-semibold hover:border-[#CC785C]">进入全部行程 →</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { id: "hangzhou", img: "/assets/hangzhou.jpg", tag: "江浙沪周末 · 4 人搭子", route: "上海虹桥 → 杭州东 · 高铁 45 分钟", title: "杭州西湖晨雾与灵隐轻徒步", desc: "龙翔桥集合、湖滨民宿 ¥720 定制分摊、南宋御街晚餐，全员确认后各自结账。", price: "人均 ¥420" },
              { id: "tokyo", img: "/assets/tokyo.jpg", tag: "热门出境 · 4 天 2 人", route: "上海浦东 T1 → 东京成田 T2 · 东航直飞", title: "东京 4 日建筑、咖啡与日落", desc: "自动核验日本五年签，新宿凯悦嘉轩 15,000 分/晚对比现金价立省 ¥1,240。", price: "人均 ¥4,350" },
              { id: "kyoto", img: "/assets/kyoto.jpg", tag: "关西慢游 · 3 天", route: "上海浦东 → 大阪关西 → HARUKA 直达京都", title: "京都町屋夜色与鸭川慢游", desc: "避开白天人流高峰的祗园黄昏动线、早班岚山竹林与先斗町怀石预约。", price: "人均 ¥3,890" }
            ].map(d => (
              <div key={d.id} className="bg-white border border-[#E8E5DE] rounded-3xl overflow-hidden flex flex-col hover:shadow-md transition">
                <div className="relative aspect-[4/3] overflow-hidden bg-stone-200">
                  <img src={d.img} alt={d.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 text-white text-[11px]">{d.tag}</div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-stone-500">{d.route}</div>
                    <h3 className="font-serif-display text-xl mt-1">{d.title}</h3>
                    <p className="text-xs text-stone-600 mt-2 leading-relaxed">{d.desc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E8E5DE]/60 flex items-center justify-between">
                    <span className="text-xs font-mono font-semibold">{d.price}</span>
                    <button type="button" onClick={() => s.openTrip(d.id)} className="text-xs font-semibold text-[#A94F32] hover:underline">在工作台打开 →</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. CORE CAPABILITIES BENTO */}
      <div id="home-bento" className="scroll-mt-24 py-16 px-4 sm:px-6 bg-[#F4F1EA]/70 border-y border-[#E8E5DE]">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A94F32]">核心能力 · 一次搞定行前行中</span>
            <h2 className="font-serif-display text-3xl sm:text-4xl mt-2">从查价、排线到签证与分账，<span className="highlight-mark">一个工作台全接住。</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 bg-white border border-[#E8E5DE] rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A94F32] bg-[#FDF4F0] px-3 py-1 rounded-full mb-3"><Plane className="w-3.5 h-3.5" /> 真机票 + 酒店积分比价</span>
                <h3 className="text-xl sm:text-2xl font-semibold">直连航司实时班次，帮常旅客算清积分怎么用最值</h3>
                <p className="text-sm text-stone-600 mt-2">关联你的招行经典白、凯悦环球客、万豪白金等卡包权益，现金价与积分兑换价同屏对比。</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DE]"><div className="text-[11px] text-stone-500">上海 PVG → 大阪 KIX</div><div className="font-semibold text-sm mt-1">春秋航空 9C6565 · 直飞</div><div className="mt-2 font-mono font-bold text-base">¥1,002</div></div>
                <div className="p-3.5 rounded-2xl bg-[#FDF4F0] border border-[#CC785C]/30"><div className="text-[11px] text-[#A94F32]">新宿凯悦嘉轩 · 含双早</div><div className="font-semibold text-sm mt-1">15,000 分/晚（原价 ¥1,640）</div><div className="mt-2 font-mono font-bold text-base text-[#CC785C]">¥1,093/万分</div></div>
              </div>
            </div>
            <div className="lg:col-span-5 bg-white border border-[#E8E5DE] rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A94F32] bg-[#FDF4F0] px-3 py-1 rounded-full mb-3"><ShieldCheck className="w-3.5 h-3.5" /> Mooncellic 隐私钱包</span>
                <h3 className="text-xl sm:text-2xl font-semibold">Plus 单次扫码 · Pro 专属免密与虚拟卡</h3>
                <p className="text-xs text-stone-600 mt-3 leading-relaxed">Plus 专注规划无需绑卡；Pro 解锁微信/支付宝免密签约与虚拟卡号，配合 Web Passkey / iOS Face ID 逐笔确认。</p>
              </div>
              <button type="button" onClick={() => s.setModal({ type: "wallet" })} className="w-full py-3 rounded-full bg-[#CC785C] text-white text-xs sm:text-sm font-semibold hover:bg-[#B26045]">管理钱包与免密签约</button>
            </div>
            <div className="lg:col-span-4 bg-white border border-[#E8E5DE] rounded-3xl p-6"><MessageCircle className="w-5 h-5 text-[#CC785C] mb-3" /><h3 className="text-lg font-semibold">电脑排行程，微信随身看</h3><p className="text-xs text-stone-600 mt-1.5">微信扫码同步到小程序，同伴改时间立刻推送微信服务通知。</p></div>
            <div className="lg:col-span-4 bg-white border border-[#E8E5DE] rounded-3xl p-6"><BookMarked className="w-5 h-5 text-[#CC785C] mb-3" /><h3 className="text-lg font-semibold">出境护照与 90 天签证预警</h3><p className="text-xs text-stone-600 mt-1.5">自动算清中国护照免签地，并在日签、美签 EVUS、申根签到期前 90 天预警。</p></div>
            <div className="lg:col-span-4 bg-white border border-[#E8E5DE] rounded-3xl p-6"><Users className="w-5 h-5 text-[#CC785C] mb-3" /><h3 className="text-lg font-semibold">搭子分账与「我不看」静音</h3><p className="text-xs text-stone-600 mt-1.5">多币种记账与不均等房费分摊，不想参加早起行程可一键静音。</p></div>
          </div>
        </div>
      </div>

      {/* 5. 6-PAIN-POINT INTERACTIVE STAGE */}
      <div className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8"><span className="text-xs font-mono uppercase tracking-widest text-[#A94F32]">为什么做 Mooncellic</span><h2 className="font-serif-display text-3xl sm:text-4xl mt-2">你一定遇到过的 6 个出行崩坏瞬间</h2></div>
          <div className="bg-white border border-[#E8E5DE] rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-4 bg-[#F4F1EA] p-6 border-b lg:border-b-0 lg:border-r border-[#E8E5DE] space-y-2">
              {STORY_STEPS.map((st, idx) => (
                <button key={st.num} type="button" onClick={() => setStoryIdx(idx)} className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center gap-3 transition ${idx === storyIdx ? "bg-[#CC785C] text-white" : "hover:bg-white text-stone-600"}`}>
                  <span className="font-mono text-xs">{st.num}</span><span className="text-xs sm:text-sm font-medium truncate">{st.tag}</span>
                </button>
              ))}
            </div>
            <div className="lg:col-span-8 p-6 sm:p-10 flex flex-col justify-between min-h-[300px]">
              <div>
                <div className="inline-flex px-3 py-1 rounded-full bg-[#FDF4F0] text-[#A94F32] text-xs font-mono mb-4">痛点 {curStory.num} · {curStory.tag}</div>
                <h3 className="font-serif-display text-2xl sm:text-3xl">{curStory.title}</h3>
                <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">{curStory.desc}</p>
                <div className="mt-5 p-4 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DE] text-xs font-medium text-[#141413]">✓ {curStory.highlight}</div>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E8E5DE] flex justify-between items-center text-xs">
                <span className="text-stone-500">由同一套 AI MCP + 协作行程底座一次解决</span>
                <button type="button" onClick={() => s.setView("wizard")} className="font-semibold text-[#A94F32] hover:underline">5 步接入你的 AI →</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 6. PRICING */}
      <div id="home-pricing" className="scroll-mt-24 py-16 sm:py-20 px-4 sm:px-6 bg-white border-y border-[#E8E5DE]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A94F32]">会员与价格</span>
            <h2 className="font-serif-display text-3xl sm:text-4xl mt-2">个人查价免费，多人同行按需升级</h2>
            <div className="mt-5 inline-flex items-center p-1 rounded-full bg-[#F4F1EA] border border-[#E8E5DE] text-xs font-medium">
              <button type="button" onClick={() => s.setBillingCycle("monthly")} className={`px-4 py-1.5 rounded-full ${!isYearly ? "bg-[#141413] text-white" : "text-stone-600"}`}>按月付费</button>
              <button type="button" onClick={() => s.setBillingCycle("yearly")} className={`px-4 py-1.5 rounded-full ${isYearly ? "bg-[#141413] text-white" : "text-stone-600"}`}>按年付费 省 20%</button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRICING_PLANS.map(p => {
              const featured = p.id === "同行";
              const sym = s.locale === "en" ? "$" : "¥";
              const price = s.locale === "en" ? (isYearly ? p.usdY : p.usdM) : (isYearly ? p.yearly : p.monthly);
              return (
                <div key={p.id} className={`rounded-3xl p-6 flex flex-col justify-between border ${featured ? "bg-white border-[#CC785C] ring-2 ring-[#CC785C]/15 shadow-sm" : "bg-[#FAF9F5] border-[#E8E5DE]"}`}>
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div><span className="font-semibold text-base">{p.name}</span><span className="text-xs font-mono ml-1.5 text-stone-400">{p.en}</span></div>
                      {p.badge && <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${featured ? "bg-[#CC785C] text-white" : "bg-stone-200 text-stone-700"}`}>{p.badge}</span>}
                    </div>
                    <div className="mt-4 flex items-baseline gap-1"><span className="font-serif-display text-4xl">{sym}{price}</span><span className="text-xs text-stone-500">/月</span></div>
                    <p className="mt-2 text-xs text-stone-600 leading-relaxed">{p.desc}</p>
                    <ul className="mt-5 space-y-2 text-xs text-stone-700">
                      {p.features.map(f => <li key={f} className="flex items-start gap-2"><span className="text-[#CC785C]">✓</span><span>{f}</span></li>)}
                    </ul>
                  </div>
                  <button type="button" onClick={() => { s.setPlan(p.id); s.setAppTab("billing"); s.setView("app"); }} className={`mt-6 w-full py-2.5 rounded-full text-xs font-semibold transition ${featured ? "bg-[#CC785C] text-white hover:bg-[#B26045]" : "bg-white border border-[#E8E5DE] hover:border-[#CC785C]"}`}>
                    {p.monthly === 0 ? "免费开始使用" : `选择 ${p.name} 方案`}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 7. TESTIMONIALS & FULL MULTI-COLUMN FOOTER */}
      <div className="py-16 px-4 sm:px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
            {[
              { q: "“以前去东京要把凯悦积分表、信用卡转分和机票开十几个网页比。接进 AI 后，Mooncellic 直接告诉我用 15,000 分换新宿嘉轩最值。”", n: "林书禾", r: "产品设计师 · 凯悦环球客" },
              { q: "“四个朋友周末去杭州，以前总得一个人先垫房费再追着转钱。现在用 Mooncellic 钱包，每人确认完只扣自己那份，体面又安心。”", n: "周明远", r: "算法工程师 · 杭州周末常客" },
              { q: "“最戳我的是护照本里的 90 天申根签到期提醒，和行程里那个『我不看』按钮——不想早起排队点一下就不打扰我的倒计时了。”", n: "苏清晏", r: "独立摄影师 · 26 国足迹" }
            ].map(t => (
              <div key={t.n} className="bg-white border border-[#E8E5DE] rounded-3xl p-6 flex flex-col justify-between gap-4">
                <p className="text-sm text-stone-700 leading-relaxed">{t.q}</p>
                <div className="pt-3 border-t border-[#E8E5DE]/60 text-xs"><div className="font-semibold">{t.n}</div><div className="text-stone-500">{t.r}</div></div>
              </div>
            ))}
          </div>

          <footer className="pt-10 border-t border-[#E8E5DE]">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-8">
              <div className="col-span-2">
                <div className="font-semibold text-base">Mooncellic · 月格旅行</div>
                <p className="mt-2.5 text-xs text-stone-500 max-w-xs leading-relaxed">面向中国与全球旅行者的 AI 行程工作台：实时比价、微信跨端同步与隐私支付钱包。</p>
              </div>
              <div>
                <div className="text-xs font-semibold mb-3">产品</div>
                <ul className="space-y-2 text-xs text-stone-500">
                  <li><button type="button" onClick={() => s.setView("app")} className="hover:text-[#141413]">网页版工作台</button></li>
                  <li><button type="button" onClick={() => s.setView("guide", "features")} className="hover:text-[#141413]">使用指南</button></li>
                  <li><button type="button" onClick={() => s.setView("guide", "apps")} className="hover:text-[#141413]">App 与小程序</button></li>
                </ul>
              </div>
              <div>
                <div className="text-xs font-semibold mb-3">安全与生态</div>
                <ul className="space-y-2 text-xs text-stone-500">
                  <li><button type="button" onClick={() => s.setView("wizard")} className="hover:text-[#141413]">MCP 接入向导</button></li>
                  <li><button type="button" onClick={() => s.setModal({ type: "wallet" })} className="hover:text-[#141413]">Mooncellic 钱包安全</button></li>
                  <li><button type="button" onClick={() => { s.setAppTab("changelog"); s.setView("app"); }} className="hover:text-[#141413]">更新记录 v2.3</button></li>
                </ul>
              </div>
              <div>
                <div className="text-xs font-semibold mb-3">法律与支持</div>
                <ul className="space-y-2 text-xs text-stone-500">
                  <li><button type="button" onClick={() => s.setView("guide", "faq")} className="hover:text-[#141413]">常见问题</button></li>
                  <li><button type="button" onClick={() => s.setView("investors")} className="text-[#A94F32] font-medium hover:underline">投资者关系</button></li>
                </ul>
              </div>
            </div>
            <div className="pt-5 border-t border-[#E8E5DE] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-stone-500">
              <div>© 2026 Mooncellic · 月格旅行 · mooncellic.com</div>
              <div className="flex flex-wrap items-center gap-4">
                <button type="button" onClick={() => s.setView("investors")} className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FDF4F0] border border-[#CC785C]/35 text-[#A94F32] font-semibold hover:bg-[#CC785C] hover:text-white transition">
                  <span>投资者关系 · 12–24 个月规划与融资 (For VCs)</span><span>→</span>
                </button>
                <button type="button" onClick={() => s.setLocale(s.locale === "zh" ? "en" : "zh")} className="text-xs font-medium text-stone-500 hover:text-[#141413]">
                  {s.locale === "zh" ? "Switch to Global EN" : "切换中文版"}
                </button>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </section>
  );
}
