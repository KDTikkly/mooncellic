import { useState } from "react";
import { VC_MODELS, VC_MONTHS } from "../../data/mooncellicData";
import { INVESTOR_TABS, MILESTONES } from "../../data/investorPitch";
import { SectionHeader, SegmentToggle, SubHeading } from "./shared";

const fmtMoney = (sym: string, v: number) => (v < 0 ? `-${sym}${Math.abs(v).toLocaleString()}` : `${sym}${v.toLocaleString()}`);

export function MilestonesSection() {
  const t = INVESTOR_TABS[3];
  const [scenario, setScenario] = useState<"base" | "target">("base");
  const m = VC_MODELS[`cn_${scenario}`];

  return (
    <div>
      <SectionHeader
        {...t}
        title={<>3 · 6 · 9 个月，<span className="highlight-mark">每一步都有可验证的关口。</span></>}
        lead="里程碑以中国大陆首年经营模型为基准（2026-12 启动）。每个阶段列出交付物、模型给出的关键指标，以及进入下一阶段前必须通过的验证关口。"
      />

      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <SubHeading>阶段目标</SubHeading>
        <SegmentToggle accent value={scenario} onChange={setScenario} options={[{ id: "base", label: "基准预测" }, { id: "target", label: "目标放量" }]} />
      </div>

      <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-4 mb-10">
        {MILESTONES.map(ms => {
          const i = ms.monthIndex;
          const cumNew = m.newSubsArr.slice(0, i + 1).reduce((a, b) => a + b, 0);
          return (
            <div key={ms.horizon} className="bg-white border border-[#E8E5DE] rounded-3xl p-5 flex flex-col">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-serif-display text-4xl text-[#CC785C]">{ms.horizon}</span>
                <span className="text-[11px] font-mono text-stone-400">{VC_MONTHS[i]}</span>
              </div>
              <div className="text-[11px] font-mono text-[#A94F32] mt-1">{ms.period}</div>
              <h3 className="font-semibold text-base mt-2">{ms.theme}</h3>

              <div className="grid grid-cols-3 gap-2 mt-4 text-center">
                <div className="p-2.5 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DE]"><div className="text-[10px] text-stone-500">累计新增付费户</div><div className="font-mono font-semibold text-sm mt-0.5">{cumNew.toLocaleString()}</div></div>
                <div className="p-2.5 rounded-2xl bg-[#FDF4F0] border border-[#CC785C]/30"><div className="text-[10px] text-[#A94F32]">当月订阅收入</div><div className="font-mono font-semibold text-sm mt-0.5 text-[#CC785C]">{fmtMoney(m.sym, m.monthlyRev[i])}</div></div>
                <div className="p-2.5 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DE]"><div className="text-[10px] text-stone-500">累计现金</div><div className="font-mono font-semibold text-sm mt-0.5">{fmtMoney(m.sym, m.cumCash[i])}</div></div>
              </div>

              <ul className="mt-4 space-y-2 text-xs text-stone-700">
                {ms.deliverables.map(d => <li key={d} className="flex items-start gap-2"><span className="text-[#CC785C]">✓</span><span>{d}</span></li>)}
              </ul>

              <div className="mt-auto pt-4">
                <div className="p-3 rounded-2xl bg-[#F4F1EA] border border-[#E8E5DE] text-xs text-stone-600 leading-relaxed">
                  <span className="font-semibold text-[#141413]">验证关口：</span>{ms.gate}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <SubHeading note="9 个月之后">后续路线</SubHeading>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-[#E8E5DE] rounded-3xl p-5">
          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#FDF4F0] text-[#A94F32]">M10–M12 · 2027.09–2027.11</span>
          <h3 className="font-semibold text-base mt-3">现金流拐点与单月盈利</h3>
          <p className="mt-2 text-xs text-stone-600 leading-relaxed">{VC_MODELS.cn_base.breakevenNote}（基准模型）；目标放量情景下第 4 个月即单月转正。</p>
        </div>
        <div className="bg-white border border-[#E8E5DE] rounded-3xl p-5">
          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#FDF4F0] text-[#A94F32]">M13–M24 · 2027.12–2028.11</span>
          <h3 className="font-semibold text-base mt-3">北美扩张与佣金第二曲线</h3>
          <p className="mt-2 text-xs text-stone-600 leading-relaxed">启动美国独立市场（首年资金 {VC_MODELS.us_base.fundingNeeded}），上线原生 iOS App 并叠加航司 / 酒店 OTA 合作佣金分成。</p>
        </div>
      </div>
    </div>
  );
}
