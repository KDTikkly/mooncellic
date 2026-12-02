import { useState } from "react";
import { useMooncellicStore } from "../store/useMooncellicStore";

const SPRITES = {
  idle: "/assets/dot-wave.png",
  wave: "/assets/dot-wave.png",
  walk: "/assets/dot-run.png",
  work: "/assets/dot-work.png",
  jump: "/assets/dot-jump.png"
};

export function MooncellicDot() {
  const { dotMode, dotMessage, setDot } = useMooncellicStore();
  const [openMenu, setOpenMenu] = useState(false);
  const [hidden, setHidden] = useState(false);

  if (hidden) {
    return (
      <button
        type="button"
        onClick={() => setHidden(false)}
        className="fixed bottom-5 right-5 z-40 px-3.5 py-2 rounded-full bg-white border border-[#E8E5DE] shadow-sm text-xs font-semibold text-[#141413] hover:border-[#CC785C]"
      >
        唤出月小格
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end select-none">
      <div className="mb-2 max-w-[230px] bg-white/95 backdrop-blur-md border border-[#E8E5DE] rounded-2xl rounded-br-sm px-3.5 py-2.5 shadow-sm text-xs text-[#141413]">
        <div className="flex items-center justify-between gap-2 mb-0.5">
          <span className="font-semibold text-[#A94F32] text-[11px]">月小格 · AI 旅伴</span>
          <span className="text-[10px] font-mono text-stone-400">{dotMode}</span>
        </div>
        <div>{dotMessage}</div>
      </div>

      {openMenu && (
        <div className="mb-1.5 flex items-center gap-1 p-1 rounded-full bg-white border border-[#E8E5DE] shadow-sm text-[11px]">
          <button type="button" onClick={() => setDot("wave", "嗨～ 我是 Mooncellic 的旅行管家月小格！")} className="px-2.5 py-1 rounded-full hover:bg-[#FDF4F0]">挥手</button>
          <button type="button" onClick={() => setDot("walk", "巡逻中～ 去看看有没有更划算的直飞航班！")} className="px-2.5 py-1 rounded-full hover:bg-[#FDF4F0]">散步</button>
          <button type="button" onClick={() => setDot("work", "敲键盘中… 正在对比东航直飞与凯悦积分房！")} className="px-2.5 py-1 rounded-full hover:bg-[#FDF4F0]">查机票</button>
          <button type="button" onClick={() => setDot("jump", "太棒啦！行程与本人份额已安排妥当！")} className="px-2.5 py-1 rounded-full hover:bg-[#FDF4F0]">庆祝</button>
          <button type="button" onClick={() => setHidden(true)} className="px-2 py-1 text-stone-400">✕</button>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          setOpenMenu(v => !v);
          setDot("wave", "收藏夹里的「下次一定」，交给我一句变成明天出发！");
        }}
        className="w-24 h-24 sm:w-28 sm:h-28 cursor-pointer focus:outline-none"
        aria-label="与月小格互动"
      >
        <img src={SPRITES[dotMode]} alt="月小格" className="w-full h-full object-contain drop-shadow-sm" />
      </button>
    </div>
  );
}
