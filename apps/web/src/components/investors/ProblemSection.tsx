import { STORY_STEPS } from "../../data/mooncellicData";
import { ALTERNATIVES, INVESTOR_TABS, PROBLEM_PERSONAS } from "../../data/investorPitch";
import { SectionHeader, SubHeading } from "./shared";

export function ProblemSection() {
  const t = INVESTOR_TABS[0];
  return (
    <div>
      <SectionHeader
        {...t}
        title={<>旅行规划被拆散在 18 个标签页、108 篇收藏，<span className="highlight-mark">和一张「谁先垫付」的账单里。</span></>}
        lead="从灵感、比价、排线到多人结账，今天的出行链路由互不相通的工具拼接而成：攻略平台只提供碎片，OTA 只卖单品，通用 AI 没有实时数据，多人费用最后落在一个人身上。"
      />

      <SubHeading note="谁在经历这个问题">三类核心用户</SubHeading>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        {PROBLEM_PERSONAS.map(p => (
          <div key={p.who} className="bg-white border border-[#E8E5DE] rounded-3xl p-5 flex flex-col gap-3">
            <div>
              <div className="font-semibold text-base">{p.who}</div>
              <div className="text-[11px] text-stone-500 mt-0.5">{p.profile}</div>
            </div>
            <p className="text-sm text-stone-700 leading-relaxed">{p.pain}</p>
            <div className="mt-auto p-3 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DE] text-xs text-stone-600">
              <span className="font-semibold text-[#A94F32]">现在的做法：</span>{p.today}
            </div>
          </div>
        ))}
      </div>

      <SubHeading note="来自用户旅程中最常见的崩坏瞬间">6 个真实痛点</SubHeading>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
        {STORY_STEPS.map(st => (
          <div key={st.num} className="bg-white border border-[#E8E5DE] rounded-3xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-[#A94F32]">{st.num}</span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#FDF4F0] text-[#A94F32]">{st.tag}</span>
            </div>
            <h3 className="font-semibold text-sm leading-snug">{st.title}</h3>
            <p className="mt-2 text-xs text-stone-600 leading-relaxed">{st.desc}</p>
          </div>
        ))}
      </div>

      <SubHeading note="现有替代方案各自解决了一段，但没有串起整条链路">为什么现有工具不够</SubHeading>
      <div className="bg-white border border-[#E8E5DE] rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#FAF9F5] border-b border-[#E8E5DE] text-xs text-stone-500">
              <tr><th className="px-5 py-3 font-medium">替代方案</th><th className="px-5 py-3 font-medium">擅长</th><th className="px-5 py-3 font-medium">缺口</th></tr>
            </thead>
            <tbody className="divide-y divide-[#E8E5DE]/70">
              {ALTERNATIVES.map(a => (
                <tr key={a.name}>
                  <td className="px-5 py-3.5 font-semibold whitespace-nowrap">{a.name}</td>
                  <td className="px-5 py-3.5 text-stone-600">{a.good}</td>
                  <td className="px-5 py-3.5 text-[#A94F32]">{a.gap}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
