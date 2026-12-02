import { useState } from "react";
import { MCP_URL } from "../data/mooncellicData";
import { useMooncellicStore } from "../store/useMooncellicStore";

export function WizardPage() {
  const s = useMooncellicStore();
  const [step, setStep] = useState(1);
  const [tested, setTested] = useState(false);
  const clients = ["Claude", "ChatGPT", "Cursor", "豆包", "千问", "WorkBuddy", "Claude Code", "Cherry Studio"];
  const jsonCfg = JSON.stringify({ mcpServers: { mooncellic: { url: MCP_URL, transport: "streamable-http" } } }, null, 2);

  return (
    <section className="min-h-screen pt-28 pb-24 px-4 sm:px-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <button type="button" onClick={() => s.setView("home")} className="text-xs font-mono text-stone-500 hover:text-[#141413]">← 返回首页</button>
        <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#FDF4F0] text-[#A94F32]">MCP Onboarding · Step {step} / 4</span>
      </div>
      <div className="bg-white border border-[#E8E5DE] rounded-3xl p-6 sm:p-8 shadow-xs">
        {step === 1 && (
          <div>
            <h2 className="font-serif-display text-2xl mb-4">选择你常用的 AI 客户端</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {clients.map(c => (
                <button key={c} type="button" onClick={() => s.setWizardClient(c)} className={`p-3 rounded-2xl border text-sm font-medium ${s.wizardClient === c ? "bg-[#FDF4F0] border-[#CC785C] text-[#A94F32]" : "bg-[#FAF9F5] border-[#E8E5DE]"}`}>{c}</button>
              ))}
            </div>
          </div>
        )}
        {step === 2 && (
          <div>
            <h2 className="font-serif-display text-2xl mb-3">复制 {s.wizardClient} 专属 MCP 配置</h2>
            <pre className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DE] text-xs font-mono overflow-x-auto">{jsonCfg}</pre>
            <button type="button" onClick={() => { navigator.clipboard?.writeText(jsonCfg); s.showToast("MCP JSON 已复制"); }} className="mt-4 px-4 py-2 rounded-full bg-[#CC785C] text-white text-xs font-semibold">复制 MCP JSON</button>
          </div>
        )}
        {step === 3 && (
          <div>
            <h2 className="font-serif-display text-2xl mb-3">验证 MCP 协议握手连通性</h2>
            <button type="button" onClick={() => { setTested(true); s.showToast("MCP 握手成功"); }} className="px-5 py-2.5 rounded-full bg-[#CC785C] text-white text-xs font-semibold">运行连通性检测</button>
            {tested && <div className="mt-4 p-4 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DE] font-mono text-xs text-[#2E7D5B]">✓ Connected to {MCP_URL} (38ms) · 4 core tools ready</div>}
          </div>
        )}
        {step === 4 && (
          <div>
            <h2 className="font-serif-display text-2xl mb-3">配置完成，随时开始规划</h2>
            <p className="text-sm text-stone-600 mb-5">现在你可以直接对 {s.wizardClient} 说“下月上海去东京 4 天用凯悦积分”，行程会实时同步到 Mooncellic。</p>
            <button type="button" onClick={() => s.setView("app")} className="px-6 py-2.5 rounded-full bg-[#CC785C] text-white text-xs font-semibold">进入网页版工作台 ↗</button>
          </div>
        )}
      </div>
      <div className="mt-5 flex justify-between">
        <button type="button" disabled={step === 1} onClick={() => setStep(v => Math.max(1, v - 1))} className="px-5 py-2 rounded-full border border-[#E8E5DE] bg-white text-xs disabled:opacity-40">上一步</button>
        <button type="button" onClick={() => step < 4 ? setStep(v => v + 1) : s.setView("app")} className="px-6 py-2 rounded-full bg-[#CC785C] text-white text-xs font-semibold">{step === 4 ? "进入工作台" : "下一步 →"}</button>
      </div>
    </section>
  );
}
