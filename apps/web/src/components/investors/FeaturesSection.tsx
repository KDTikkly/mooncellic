import { ArrowUpRight } from "lucide-react";
import { FEATURE_COMPARISONS, INVESTOR_TABS } from "../../data/investorPitch";
import { useMooncellicStore } from "../../store/useMooncellicStore";
import { SectionHeader, SubHeading } from "./shared";

export function FeaturesSection() {
  const s = useMooncellicStore();
  const t = INVESTOR_TABS[2];
  return (
    <div>
      <SectionHeader
        {...t}
        title={<>同一套 AI + 协作行程底座，<span className="highlight-mark">把整条出行链路接起来。</span></>}
        lead="每个功能都对应一个用户今天正在用笨办法解决的问题。下表左侧是现状，右侧是 Mooncellic 的做法，以及它为什么更好。"
      />

      <SubHeading note="今天的做法 → Mooncellic">6 项核心功能</SubHeading>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-12">
        {FEATURE_COMPARISONS.map((f, i) => (
          <div key={f.title} className="bg-white border border-[#E8E5DE] rounded-3xl p-5 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[#A94F32]">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-semibold text-base">{f.title}</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="p-3 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DE]">
                <div className="text-[10px] font-mono text-stone-400 mb-1">TODAY · 现在</div>
                <div className="text-stone-600 leading-relaxed">{f.today}</div>
              </div>
              <div className="p-3 rounded-2xl bg-[#FDF4F0] border border-[#CC785C]/30">
                <div className="text-[10px] font-mono text-[#A94F32] mb-1">MOONCELLIC</div>
                <div className="text-[#141413] leading-relaxed">{f.ours}</div>
              </div>
            </div>
            <div className="text-xs text-stone-600"><span className="font-semibold text-[#A94F32]">为什么更好：</span>{f.why}</div>
          </div>
        ))}
      </div>

      <SubHeading>付费分层与功能边界</SubHeading>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        <div className="bg-white border border-[#E8E5DE] rounded-3xl p-5">
          <div className="font-semibold">轻行 Plus · 纯规划</div>
          <p className="mt-2 text-xs text-stone-600 leading-relaxed">AI 行程规划、积分价值测算、签证预警；结账只使用微信 / 支付宝单次扫码，无需绑卡或免密签约，降低新用户的支付信任门槛。</p>
        </div>
        <div className="bg-white border border-[#CC785C]/50 rounded-3xl p-5">
          <div className="font-semibold">同行 Pro · Agent 自动执行</div>
          <p className="mt-2 text-xs text-stone-600 leading-relaxed">解锁 Grok Bot / 月小格 Dot / Muse 自动代订、微信 / 支付宝免密签约与虚拟卡号托管；每笔授权由 Web Passkey 或 iOS Face ID 本人确认，并设单笔上限。</p>
        </div>
      </div>

      <div className="p-5 rounded-3xl bg-[#F4F1EA] border border-[#E8E5DE] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <div className="font-semibold text-sm">现场演示：杭州周末 4 人搭子局</div>
          <div className="text-xs text-stone-500 mt-0.5">时间线实时修改 → 不均等房费分摊 → 全员确认 → 只授权本人份额</div>
        </div>
        <button type="button" onClick={() => s.openTrip("hangzhou")} className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#CC785C] text-white text-xs font-semibold hover:bg-[#B26045]">
          打开工作台演示 <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
