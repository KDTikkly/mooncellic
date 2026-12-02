import { useState } from "react";
import { ArrowUpRight, CreditCard, Menu, Terminal } from "lucide-react";
import { useMooncellicStore } from "../store/useMooncellicStore";

export function Navbar() {
  const s = useMooncellicStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  if (s.view === "app") return null;

  return (
    <header className="fixed top-4 left-0 right-0 z-40 px-3 sm:px-6 pointer-events-none">
      <div className="max-w-6xl mx-auto pointer-events-auto bg-[#FAF9F5]/90 backdrop-blur-md border border-[#E8E5DE] rounded-full shadow-[0_8px_30px_rgba(20,20,19,0.06)] px-3 sm:px-5 h-14 flex items-center justify-between gap-2">
        <button type="button" onClick={() => s.setView("home")} className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-full hover:bg-stone-100 transition shrink-0">
          <img src="/brand/Mooncellic_Icon.svg" alt="Mooncellic" className="w-6 h-6" />
          <span className="font-semibold tracking-tight text-[15px]">Mooncellic</span>
          <span className="hidden sm:inline-block text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#F4F1EA] text-stone-600">月格</span>
        </button>

        <nav className="hidden md:flex items-center gap-1 text-[13.5px] font-medium text-stone-600">
          <button type="button" onClick={() => s.setView("home")} className="px-3 py-1.5 rounded-full hover:text-[#141413] hover:bg-stone-100">首页</button>
          <button type="button" onClick={() => s.setView("home", "home-bento")} className="px-3 py-1.5 rounded-full hover:text-[#141413] hover:bg-stone-100">核心能力</button>
          <button type="button" onClick={() => s.setView("home", "home-pricing")} className="px-3 py-1.5 rounded-full hover:text-[#141413] hover:bg-stone-100">会员方案</button>
          <button type="button" onClick={() => s.setView("guide", "features")} className="px-3 py-1.5 rounded-full hover:text-[#141413] hover:bg-stone-100">使用指南</button>
          <button type="button" onClick={() => s.setView("guide", "apps")} className="px-3 py-1.5 rounded-full hover:text-[#141413] hover:bg-stone-100">App 与小程序</button>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button type="button" onClick={() => setMobileOpen(v => !v)} className="md:hidden p-2 rounded-full hover:bg-stone-100" aria-label="菜单">
            <Menu className="w-4 h-4" />
          </button>
          <div className="inline-flex items-center p-0.5 rounded-full bg-[#F4F1EA] border border-[#E8E5DE] text-[11px] font-semibold">
            <button type="button" onClick={() => s.setLocale("zh")} className={`px-2.5 py-1 rounded-full transition ${s.locale === "zh" ? "bg-[#141413] text-white" : "text-stone-600"}`}>中文</button>
            <button type="button" onClick={() => s.setLocale("en")} className={`px-2.5 py-1 rounded-full transition ${s.locale === "en" ? "bg-[#141413] text-white" : "text-stone-600"}`}>EN</button>
          </div>
          <button type="button" onClick={() => s.setModal({ type: "wallet" })} className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-medium text-stone-700 hover:bg-stone-100">
            <CreditCard className="w-3.5 h-3.5 text-[#CC785C]" /><span>钱包</span>
          </button>
          <button type="button" onClick={() => s.setView("wizard")} className="hidden lg:inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[13px] font-medium text-stone-600 hover:bg-stone-100">
            <Terminal className="w-3.5 h-3.5" /><span>接入 AI</span>
          </button>
          <button type="button" onClick={() => s.setView("app")} className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#CC785C] text-white text-[13.5px] font-medium hover:bg-[#B26045] transition shadow-xs">
            <span>进入工作台</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden max-w-6xl mx-auto mt-2 pointer-events-auto bg-[#FAF9F5] border border-[#E8E5DE] rounded-2xl shadow-lg p-3 grid grid-cols-2 gap-1.5 text-sm">
          <button type="button" onClick={() => { setMobileOpen(false); s.setView("home"); }} className="text-left px-3 py-2 rounded-xl hover:bg-stone-100">首页</button>
          <button type="button" onClick={() => { setMobileOpen(false); s.setView("guide"); }} className="text-left px-3 py-2 rounded-xl hover:bg-stone-100">使用指南</button>
          <button type="button" onClick={() => { setMobileOpen(false); s.setView("wizard"); }} className="text-left px-3 py-2 rounded-xl hover:bg-stone-100">接入 AI</button>
          <button type="button" onClick={() => { setMobileOpen(false); s.setView("investors"); }} className="text-left px-3 py-2 rounded-xl hover:bg-stone-100 text-[#A94F32] font-medium">投资者关系</button>
        </div>
      )}
    </header>
  );
}
