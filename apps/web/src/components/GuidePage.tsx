import { useState } from "react";
import { Copy, Globe, MessageCircle, Smartphone } from "lucide-react";
import { FAQ_ITEMS, INSTALL_PROMPT } from "../data/mooncellicData";
import { useMooncellicStore } from "../store/useMooncellicStore";

export function GuidePage() {
  const s = useMooncellicStore();
  const [synced, setSynced] = useState(false);

  return (
    <main className="pt-28 pb-28 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <h1 className="font-serif-display text-4xl sm:text-5xl">使用指南</h1>
        <p className="mt-3 text-stone-600">Mooncellic 能做什么、支持哪些 AI、如何开始以及 App 与微信小程序说明。</p>
      </div>

      <section id="features" className="scroll-mt-24 mb-16 bg-white border border-[#E8E5DE] rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5 space-y-3">
          <div className="text-xs font-mono text-[#A94F32]">01 · 实时行程同步演示</div>
          <h2 className="font-serif-display text-2xl">一句话改行程，网页与手机端瞬间同步</h2>
          <div className="p-3.5 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DE] text-sm">“第二天下午改去环球影城，晚上吃道顿堀。”</div>
          <button type="button" onClick={() => setSynced(v => !v)} className="px-4 py-2 rounded-full bg-[#CC785C] text-white text-xs font-semibold hover:bg-[#B26045]">
            {synced ? "恢复原计划对比" : "点击体验 AI 实时同步"}
          </button>
        </div>
        <div className="lg:col-span-7 space-y-2.5">
          <div className="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#E8E5DE] flex justify-between text-sm"><span>09:30 大阪城公园 & 天守阁</span><span className="text-xs text-stone-400">保持不变</span></div>
          <div className={`p-3.5 rounded-xl border flex justify-between text-sm ${synced ? "bg-[#FDF4F0] border-[#CC785C]" : "bg-[#FAF9F5] border-[#E8E5DE]"}`}>
            <span>13:30 {synced ? "日本环球影城 USJ（任天堂园区）" : "梅田蓝天大厦 & 逛街"}</span>
            <span className="text-xs text-[#A94F32]">{synced ? "已实时同步" : "原计划"}</span>
          </div>
          <div className={`p-3.5 rounded-xl border flex justify-between text-sm ${synced ? "bg-[#FDF4F0] border-[#CC785C]" : "bg-[#FAF9F5] border-[#E8E5DE]"}`}>
            <span>19:00 {synced ? "道顿堀晚餐 & 心斋桥夜景" : "心斋桥拉面"}</span>
            <span className="text-xs text-[#A94F32]">{synced ? "已实时同步" : "原计划"}</span>
          </div>
        </div>
      </section>

      <section id="apps" className="scroll-mt-24 mb-16 bg-white border border-[#E8E5DE] rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="text-xs font-mono text-[#A94F32]">02 · 多端与一键接入</div>
        <h2 className="font-serif-display text-3xl">网页上安排，手机上随身看</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DE] flex flex-col justify-between gap-3">
            <div><Globe className="w-5 h-5 text-[#CC785C] mb-2" /><div className="font-semibold text-sm">网页版工作台</div><div className="text-xs text-stone-500 mt-1">连接 AI、查看行程与分账</div></div>
            <button type="button" onClick={() => s.setView("app")} className="self-start text-xs font-semibold text-[#A94F32]">立即打开 →</button>
          </div>
          <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DE] flex flex-col justify-between gap-3">
            <div><MessageCircle className="w-5 h-5 text-[#CC785C] mb-2" /><div className="font-semibold text-sm">微信小程序</div><div className="text-xs text-stone-500 mt-1">扫码同步，出发随身看</div></div>
            <button type="button" onClick={() => s.setModal({ type: "wechatqr" })} className="self-start text-xs font-semibold text-[#A94F32]">去扫码 →</button>
          </div>
          <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DE] flex flex-col justify-between gap-3">
            <div><Smartphone className="w-5 h-5 text-[#CC785C] mb-2" /><div className="font-semibold text-sm">iOS / 安卓 App</div><div className="text-xs text-stone-500 mt-1">灵动岛登机口 + Face ID 授权</div></div>
            <span className="text-xs text-stone-400">TestFlight 招募中</span>
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-[#F4F1EA] border border-[#E8E5DE] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="font-mono text-xs text-stone-700 break-all">{INSTALL_PROMPT}</div>
          <button type="button" onClick={() => { navigator.clipboard?.writeText(INSTALL_PROMPT); s.showToast("一键接入指令已复制"); }} className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#CC785C] text-white text-xs font-semibold"><Copy className="w-3.5 h-3.5" />复制指令</button>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 space-y-3 mb-16">
        <h2 className="font-serif-display text-3xl mb-4">常见问题</h2>
        {FAQ_ITEMS.map(item => (
          <details key={item.q} className="bg-white border border-[#E8E5DE] rounded-2xl p-5">
            <summary className="font-semibold text-sm cursor-pointer">{item.q}</summary>
            <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">{item.a}</p>
          </details>
        ))}
      </section>

      <footer className="pt-8 border-t border-[#E8E5DE] flex flex-wrap justify-between gap-3 text-xs text-stone-500">
        <span>© 2026 Mooncellic · 月格旅行</span>
        <button type="button" onClick={() => s.setView("investors")} className="text-[#A94F32] font-semibold hover:underline">投资者关系 · 12–24 个月规划 (For VCs) →</button>
      </footer>
    </main>
  );
}
