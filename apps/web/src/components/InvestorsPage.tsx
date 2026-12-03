import { useEffect, type ComponentType } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { INVESTOR_TABS } from "../data/investorPitch";
import { useMooncellicStore, type InvestorTab } from "../store/useMooncellicStore";
import { ProblemSection } from "./investors/ProblemSection";
import { BusinessSection } from "./investors/BusinessSection";
import { FeaturesSection } from "./investors/FeaturesSection";
import { MilestonesSection } from "./investors/MilestonesSection";
import { InsightsSection } from "./investors/InsightsSection";

const SECTIONS: Record<InvestorTab, ComponentType> = {
  problem: ProblemSection,
  business: BusinessSection,
  features: FeaturesSection,
  milestones: MilestonesSection,
  insights: InsightsSection
};

export function InvestorsPage() {
  const s = useMooncellicStore();
  const idx = Math.max(0, INVESTOR_TABS.findIndex(t => t.id === s.investorTab));
  const prev = INVESTOR_TABS[idx - 1];
  const next = INVESTOR_TABS[idx + 1];
  const Section = SECTIONS[INVESTOR_TABS[idx].id];

  // 每个子页面都有可分享的地址：#/investors/<tab>
  useEffect(() => {
    window.history.replaceState(null, "", `#/investors/${s.investorTab}`);
  }, [s.investorTab]);
  useEffect(() => () => {
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  }, []);

  return (
    <section className="pt-28 pb-28 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <button type="button" onClick={() => s.setView("home")} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#141413] self-start">
          <ArrowLeft className="w-4 h-4" /> 返回 Mooncellic 首页
        </button>
        <span className="text-[11px] font-mono text-[#A94F32]">INVESTOR RELATIONS · {String(idx + 1).padStart(2, "0")} / {String(INVESTOR_TABS.length).padStart(2, "0")}</span>
      </div>

      <nav aria-label="投资者关系子页面" className="sticky top-20 z-30 mb-10 -mx-4 sm:mx-0 px-4 sm:px-0">
        <div className="flex gap-1.5 overflow-x-auto p-1.5 rounded-2xl bg-[#FAF9F5]/95 backdrop-blur-md border border-[#E8E5DE] shadow-[0_8px_24px_-16px_rgba(20,20,19,0.18)]">
          {INVESTOR_TABS.map(t => {
            const active = t.id === s.investorTab;
            return (
              <button
                key={t.id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => s.setInvestorTab(t.id)}
                className={`shrink-0 flex-1 min-w-[132px] text-left px-3.5 py-2 rounded-xl transition ${active ? "bg-[#CC785C] text-white" : "hover:bg-white text-stone-600"}`}
              >
                <div className={`text-[10px] font-mono ${active ? "text-white/80" : "text-stone-400"}`}>{t.num} · {t.en}</div>
                <div className="text-sm font-semibold">{t.zh}</div>
              </button>
            );
          })}
        </div>
      </nav>

      <Section />

      <div className="mt-14 pt-6 border-t border-[#E8E5DE] grid grid-cols-2 gap-3">
        {prev ? (
          <button type="button" onClick={() => s.setInvestorTab(prev.id)} className="text-left p-4 rounded-2xl bg-white border border-[#E8E5DE] hover:border-[#CC785C] transition">
            <div className="text-[11px] text-stone-400 inline-flex items-center gap-1"><ArrowLeft className="w-3 h-3" /> 上一页 · {prev.num}</div>
            <div className="font-semibold text-sm mt-0.5">{prev.zh}</div>
          </button>
        ) : <span />}
        {next ? (
          <button type="button" onClick={() => s.setInvestorTab(next.id)} className="text-right p-4 rounded-2xl bg-white border border-[#E8E5DE] hover:border-[#CC785C] transition">
            <div className="text-[11px] text-stone-400 inline-flex items-center gap-1">下一页 · {next.num} <ArrowRight className="w-3 h-3" /></div>
            <div className="font-semibold text-sm mt-0.5">{next.zh}</div>
          </button>
        ) : (
          <button type="button" onClick={() => s.openTrip("hangzhou")} className="text-right p-4 rounded-2xl bg-[#CC785C] text-white hover:bg-[#B26045] transition">
            <div className="text-[11px] text-white/80 inline-flex items-center gap-1">路演结束 <ArrowRight className="w-3 h-3" /></div>
            <div className="font-semibold text-sm mt-0.5">进入产品现场演示</div>
          </button>
        )}
      </div>
    </section>
  );
}
