import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { VC_MODELS, VC_MONTHS } from "../data/mooncellicData";
import { useMooncellicStore } from "../store/useMooncellicStore";

export function InvestorsPage() {
  const s = useMooncellicStore();
  const [market, setMarket] = useState<"cn" | "us">("cn");
  const [scenario, setScenario] = useState<"base" | "target">("base");
  const m = VC_MODELS[`${market}_${scenario}`];
  const maxVal = Math.max(...m.monthlyRev, ...m.monthlyCost, 1);

  return (
    <section className="pt-28 pb-28 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <button type="button" onClick={() => s.setView("home")} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#141413] self-start">
          <ArrowLeft className="w-4 h-4" /> 返回 Mooncellic 首页
        </button>
        <div className="flex flex-wrap gap-2">
          <div className="inline-flex p-1 rounded-full bg-[#F4F1EA] border border-[#E8E5DE] text-xs font-medium">
            <button type="button" onClick={() => setMarket("cn")} className={`px-3.5 py-1 rounded-full ${market === "cn" ? "bg-white font-semibold shadow-2xs" : "text-stone-500"}`}>Phase 1 · 中国大陆 (CNY)</button>
            <button type="button" onClick={() => setMarket("us")} className={`px-3.5 py-1 rounded-full ${market === "us" ? "bg-white font-semibold shadow-2xs" : "text-stone-500"}`}>Phase 2 · 美国扩张 (USD)</button>
          </div>
          <div className="inline-flex p-1 rounded-full bg-[#F4F1EA] border border-[#E8E5DE] text-xs font-medium">
            <button type="button" onClick={() => setScenario("base")} className={`px-3.5 py-1 rounded-full ${scenario === "base" ? "bg-[#CC785C] text-white font-semibold" : "text-stone-500"}`}>基准预测</button>
            <button type="button" onClick={() => setScenario("target")} className={`px-3.5 py-1 rounded-full ${scenario === "target" ? "bg-[#CC785C] text-white font-semibold" : "text-stone-500"}`}>目标放量 (ROI 135%)</button>
          </div>
        </div>
      </div>

      <div className="mb-10">
        <div className="inline-flex px-3 py-1 rounded-full bg-[#FDF4F0] border border-[#CC785C]/30 text-[11px] font-mono text-[#A94F32] mb-4">INVESTOR MEMO · 12–24 MONTHS EXECUTION & CAPITAL PLAN</div>
        <h1 className="font-serif-display text-3xl sm:text-5xl leading-tight">Mooncellic 未来 12–24 个月<span className="highlight-mark">增长路线与融资计划</span></h1>
        <p className="mt-3 text-sm sm:text-base text-stone-600 max-w-3xl leading-relaxed">
          先以轻编制跑通中国大陆单市场正现金流（M1–M12，基准启动资金 <strong>¥45.4 万</strong>，第 11 月单月转正），再于 M13–M24 复制至北美/全球市场（独立启动资金 <strong>$32.3 万</strong>）并叠加 OTA 预订佣金第二曲线。
        </p>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white border border-[#CC785C]/45 rounded-3xl p-5"><div className="text-xs text-[#A94F32] font-medium">最低启动资金（含 15% 备用金）</div><div className="font-mono text-3xl font-semibold text-[#CC785C] mt-2">{m.fundingNeeded}</div><div className="text-[11px] text-stone-500 mt-2">{m.fundingNote}</div></div>
        <div className="bg-white border border-[#E8E5DE] rounded-3xl p-5"><div className="text-xs text-stone-500">首年订阅净收入 / 毛利率</div><div className="font-mono text-3xl font-semibold mt-2">{m.revenue}</div><div className="text-[11px] text-stone-500 mt-2">毛利 {m.grossProfit} · 毛利率 <strong className="text-[#A94F32]">{m.grossMargin}</strong></div></div>
        <div className="bg-white border border-[#E8E5DE] rounded-3xl p-5"><div className="text-xs text-stone-500">单月盈利拐点</div><div className="font-mono text-2xl font-semibold mt-2.5">{m.breakeven}</div><div className="text-[11px] text-stone-500 mt-2">{m.breakevenNote}</div></div>
        <div className="bg-white border border-[#E8E5DE] rounded-3xl p-5"><div className="text-xs text-stone-500">单位经济效益</div><div className="font-mono text-2xl font-semibold mt-2.5">CAC {m.cac} · ARPU {m.arpu}</div><div className="text-[11px] text-stone-500 mt-2">流失 {m.churn} · 转化 {m.conv} · 全年新增 {m.newSubs}</div></div>
      </div>

      {/* Interactive Monthly Revenue vs Cost Bar Visual + Use of Funds */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
        <div className="lg:col-span-7 bg-white border border-[#E8E5DE] rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif-display text-xl">{m.label}</h2>
            <span className="text-xs font-mono text-[#A94F32]">ROI {m.roi}</span>
          </div>
          <div className="grid grid-cols-12 gap-1.5 items-end h-56 pt-4 pb-2 border-b border-[#E8E5DE]">
            {VC_MONTHS.map((mo, i) => (
              <div key={mo} className="flex flex-col items-center h-full justify-end gap-1">
                <div className="w-full flex items-end justify-center gap-0.5 h-full">
                  <div title={`收入 ${m.sym}${m.monthlyRev[i].toLocaleString()}`} className="w-1/2 rounded-t bg-[#CC785C]" style={{ height: `${Math.max(4, (m.monthlyRev[i] / maxVal) * 100)}%` }} />
                  <div title={`成本 ${m.sym}${m.monthlyCost[i].toLocaleString()}`} className="w-1/2 rounded-t bg-[#E8E5DE]" style={{ height: `${Math.max(4, (m.monthlyCost[i] / maxVal) * 100)}%` }} />
                </div>
                <span className="text-[9px] font-mono text-stone-400">{mo.slice(3)}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-4 text-[11px] text-stone-500">
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-xs bg-[#CC785C]" />月度订阅收入</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-xs bg-[#E8E5DE]" />月度经营成本</span>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-[#E8E5DE] rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="font-serif-display text-xl mb-4">资金投向拆解（总成本 {m.totalCost}）</h2>
            <div className="space-y-3">
              {m.useOfFunds.map(u => (
                <div key={u.name}>
                  <div className="flex justify-between text-xs mb-1 gap-2"><span className="truncate text-stone-700">{u.name}</span><span className="font-mono font-semibold shrink-0">{u.amount} ({u.pct}%)</span></div>
                  <div className="w-full h-2 rounded-full bg-[#F4F1EA]"><div className="h-full rounded-full bg-[#CC785C]" style={{ width: `${Math.max(4, u.pct)}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 p-3.5 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DE] text-xs text-stone-600">
            <strong>天使 / Seed 融资建议：</strong>¥150 万 – ¥300 万人民币（或 $35 万 – $50 万美元），保障 18–24 个月双市场安全跑道。
          </div>
        </div>
      </div>

      {/* 4-Phase 12-24M Roadmap */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {[
          { p: "M1–M3 · 2026.12–2027.02", t: "校园冷启动与 PMF 验证", d: "2 人极简编制完成设立与设备采购（¥3.6 万），获取首批 260 付费户并验证 8% 转化率与 9% 月流失率。" },
          { p: "M4–M9 · 2027.03–2027.08", t: "Pro Agent 与暑期扩量", d: "第 4 月引入运营，开放 Pro 专属微信/支付宝免密签约与 Grok Bot / 月小格 Dot / Muse 自动代订。" },
          { p: "M10–M12 · 2027.09–2027.11", t: "现金流拐点与单月盈利", d: "中国基准模型于第 11 月实现单月盈利 +¥4,150，第 12 月营收破 ¥10.4 万、活跃付费户达 2,999。" },
          { p: "M13–M24 · 2027.12–2028.11", t: "北美扩张与佣金第二曲线", d: "启动美国独立市场（首年资金 $32.3 万），上线原生 iOS App 并叠加航司/酒店 OTA 合作佣金分成。" }
        ].map(ph => (
          <div key={ph.p} className="bg-white border border-[#E8E5DE] rounded-3xl p-5">
            <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#FDF4F0] text-[#A94F32]">{ph.p}</span>
            <h3 className="font-semibold text-base mt-3">{ph.t}</h3>
            <p className="mt-2 text-xs text-stone-600 leading-relaxed">{ph.d}</p>
          </div>
        ))}
      </div>

      {/* Monthly Table */}
      <div className="bg-white border border-[#E8E5DE] rounded-3xl overflow-hidden">
        <div className="px-6 py-4 bg-[#FAF9F5] border-b border-[#E8E5DE] text-xs font-semibold">首年 12 个月经营明细（{m.currency}）</div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-right whitespace-nowrap">
            <thead className="border-b border-[#E8E5DE] text-stone-500">
              <tr><th className="px-4 py-3 text-left">指标</th>{VC_MONTHS.map(mo => <th key={mo} className="px-3 py-3 font-mono">{mo}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-[#E8E5DE]/60 font-mono">
              <tr><td className="px-4 py-2.5 text-left font-sans">新增付费户</td>{m.newSubsArr.map((v, i) => <td key={i} className="px-3 py-2.5">{v.toLocaleString()}</td>)}</tr>
              <tr><td className="px-4 py-2.5 text-left font-sans">订阅净收入</td>{m.monthlyRev.map((v, i) => <td key={i} className="px-3 py-2.5 font-semibold">{m.sym}{v.toLocaleString()}</td>)}</tr>
              <tr><td className="px-4 py-2.5 text-left font-sans">经营总成本</td>{m.monthlyCost.map((v, i) => <td key={i} className="px-3 py-2.5 text-stone-500">{m.sym}{v.toLocaleString()}</td>)}</tr>
              <tr className="bg-[#FDF4F0]/40"><td className="px-4 py-2.5 text-left font-sans text-[#A94F32] font-semibold">融资前累计现金</td>{m.cumCash.map((v, i) => <td key={i} className="px-3 py-2.5 text-[#A94F32]">{v < 0 ? `-${m.sym}${Math.abs(v).toLocaleString()}` : `+${m.sym}${v.toLocaleString()}`}</td>)}</tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
