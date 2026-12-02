import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useMooncellicStore } from "../store/useMooncellicStore";

const MODELS = {
  cn_base: {
    label: "中国大陆首年启动 · 基准预测（CNY）", sym: "¥",
    funding: "¥453,948", revenue: "¥493,286", grossMargin: "82.8%",
    breakeven: "第 11 月（2027-10）转正", newSubs: "4,010 户", roi: "-41.8%"
  },
  cn_target: {
    label: "中国大陆首年启动 · 目标放量（ROI 135%）", sym: "¥",
    funding: "¥110,157", revenue: "¥4,136,100", grossMargin: "86.6%",
    breakeven: "第 4 月（2027-03）转正", newSubs: "33,623 户", roi: "+135.0%"
  },
  us_base: {
    label: "美国独立扩张（M13–M24 备选）· Base Case", sym: "$",
    funding: "$322,966", revenue: "$83,373", grossMargin: "73.3%",
    breakeven: "第 2 年扩量期", newSubs: "2,230 subs", roi: "-76.8%"
  },
  us_target: {
    label: "美国独立扩张 · Target Case（ROI 135%）", sym: "$",
    funding: "$37,962", revenue: "$3,208,225", grossMargin: "81.0%",
    breakeven: "Month 3 (2027-02)", newSubs: "85,811 subs", roi: "+135.0%"
  }
} as const;

export function InvestorsPage() {
  const { setView } = useMooncellicStore();
  const [market, setMarket] = useState<"cn" | "us">("cn");
  const [scenario, setScenario] = useState<"base" | "target">("base");
  const m = MODELS[`${market}_${scenario}`];

  return (
    <section className="pt-28 pb-28 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <button type="button" onClick={() => setView("home")} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#141413]">
          <ArrowLeft className="w-4 h-4" /> 返回首页
        </button>
        <div className="flex flex-wrap gap-2">
          <div className="inline-flex p-1 rounded-full bg-[#F4F1EA] border border-[#E8E5DE] text-xs">
            <button type="button" onClick={() => setMarket("cn")} className={`px-3 py-1 rounded-full ${market === "cn" ? "bg-white font-semibold" : "text-stone-500"}`}>Phase 1 · 中国 (CNY)</button>
            <button type="button" onClick={() => setMarket("us")} className={`px-3 py-1 rounded-full ${market === "us" ? "bg-white font-semibold" : "text-stone-500"}`}>Phase 2 · 美国 (USD)</button>
          </div>
          <div className="inline-flex p-1 rounded-full bg-[#F4F1EA] border border-[#E8E5DE] text-xs">
            <button type="button" onClick={() => setScenario("base")} className={`px-3 py-1 rounded-full ${scenario === "base" ? "bg-[#CC785C] text-white font-semibold" : "text-stone-500"}`}>基准预测</button>
            <button type="button" onClick={() => setScenario("target")} className={`px-3 py-1 rounded-full ${scenario === "target" ? "bg-[#CC785C] text-white font-semibold" : "text-stone-500"}`}>目标放量</button>
          </div>
        </div>
      </div>

      <h1 className="font-serif-display text-3xl sm:text-5xl text-[#141413]">
        未来 12–24 个月<span className="highlight-mark">增长路线与融资计划</span>
      </h1>
      <p className="mt-3 text-sm sm:text-base text-stone-600 max-w-3xl">{m.label} · 仅计软件订阅收入（CAS 14 / ASC 606 审慎口径，未计 OTA 合作佣金）。</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-8">
        <div className="bg-white border border-[#CC785C]/45 rounded-3xl p-5">
          <div className="text-xs text-[#A94F32]">最低启动资金（含 15% 备用金）</div>
          <div className="font-mono text-3xl font-semibold text-[#CC785C] mt-2">{m.funding}</div>
        </div>
        <div className="bg-white border border-[#E8E5DE] rounded-3xl p-5">
          <div className="text-xs text-stone-500">首年订阅收入 / 毛利率</div>
          <div className="font-mono text-3xl font-semibold text-[#141413] mt-2">{m.revenue}</div>
          <div className="text-xs text-[#A94F32] mt-1">毛利率 {m.grossMargin}</div>
        </div>
        <div className="bg-white border border-[#E8E5DE] rounded-3xl p-5">
          <div className="text-xs text-stone-500">单月盈利拐点</div>
          <div className="font-mono text-xl font-semibold text-[#141413] mt-3">{m.breakeven}</div>
        </div>
        <div className="bg-white border border-[#E8E5DE] rounded-3xl p-5">
          <div className="text-xs text-stone-500">全年新增付费 / 成本回报率</div>
          <div className="font-mono text-xl font-semibold text-[#141413] mt-3">{m.newSubs} · {m.roi}</div>
        </div>
      </div>
    </section>
  );
}
