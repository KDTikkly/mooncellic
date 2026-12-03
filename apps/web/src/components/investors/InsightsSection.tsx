import { ArrowRight } from "lucide-react";
import { INDUSTRY_INSIGHTS, INVESTOR_TABS, USER_INSIGHTS } from "../../data/investorPitch";
import { SectionHeader, SubHeading } from "./shared";

export function InsightsSection() {
  const t = INVESTOR_TABS[4];
  return (
    <div>
      <SectionHeader
        {...t}
        title={<>我们听到了什么，<span className="highlight-mark">以及因此改了什么。</span></>}
        lead="与潜在用户和行业从业者的访谈直接决定了产品的关键取舍：从「一人付款」改为「只授权本人份额」，从「独立 App 优先」转向「MCP-first」，从「统一免密」拆分为 Plus / Pro 两层。"
      />

      <SubHeading note="用户说 → 我们学到 → 产品改变">用户访谈</SubHeading>
      <div className="space-y-4 mb-12">
        {USER_INSIGHTS.map(u => (
          <div key={u.who} className="bg-white border border-[#E8E5DE] rounded-3xl p-5 grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-5">
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#FDF4F0] text-[#A94F32] font-medium">{u.who}</span>
              <p className="mt-3 font-serif-display text-lg leading-snug">“{u.heard}”</p>
              <p className="mt-2 text-xs text-stone-600 leading-relaxed"><span className="font-semibold text-[#141413]">洞察：</span>{u.learned}</p>
            </div>
            <div className="lg:col-span-7 flex flex-col sm:flex-row items-stretch gap-2 text-xs">
              <div className="flex-1 p-3.5 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DE]">
                <div className="text-[10px] font-mono text-stone-400 mb-1">BEFORE · 原方案</div>
                <div className="text-stone-500 line-through decoration-stone-300">{u.before}</div>
              </div>
              <div className="flex items-center justify-center text-[#CC785C]"><ArrowRight className="w-4 h-4 rotate-90 sm:rotate-0" /></div>
              <div className="flex-1 p-3.5 rounded-2xl bg-[#FDF4F0] border border-[#CC785C]/30">
                <div className="text-[10px] font-mono text-[#A94F32] mb-1">AFTER · 现方案</div>
                <div className="text-[#141413] leading-relaxed">{u.after}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <SubHeading note="行业约束如何塑造了我们的边界">行业访谈</SubHeading>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {INDUSTRY_INSIGHTS.map(i => (
          <div key={i.who} className="bg-white border border-[#E8E5DE] rounded-3xl p-5 flex flex-col gap-3">
            <span className="self-start text-[11px] px-2 py-0.5 rounded-full bg-[#F4F1EA] text-stone-700 font-medium">{i.who}</span>
            <p className="font-serif-display text-base leading-snug">“{i.heard}”</p>
            <p className="mt-auto text-xs text-stone-600 leading-relaxed"><span className="font-semibold text-[#A94F32]">我们的调整：</span>{i.changed}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
