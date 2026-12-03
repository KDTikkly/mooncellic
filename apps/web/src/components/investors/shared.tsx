import type { ReactNode } from "react";

export function SectionHeader({ num, en, zh, question, title, lead }: { num: string; en: string; zh: string; question: string; title: ReactNode; lead?: ReactNode }) {
  return (
    <div className="mb-10">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FDF4F0] border border-[#CC785C]/30 text-[11px] font-mono text-[#A94F32] mb-4">
        <span>{num}</span><span>·</span><span>{en.toUpperCase()}</span><span>·</span><span>{zh}</span>
      </div>
      <p className="text-xs sm:text-sm text-stone-500 mb-2">{question}</p>
      <h1 className="font-serif-display text-3xl sm:text-5xl leading-tight">{title}</h1>
      {lead && <p className="mt-4 text-sm sm:text-base text-stone-600 max-w-3xl leading-relaxed">{lead}</p>}
    </div>
  );
}

export function SubHeading({ children, note }: { children: ReactNode; note?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-2 mb-4">
      <h2 className="font-serif-display text-2xl">{children}</h2>
      {note && <span className="text-xs text-stone-500">{note}</span>}
    </div>
  );
}

export function SegmentToggle<T extends string>({ value, options, onChange, accent = false }: { value: T; options: { id: T; label: string }[]; onChange: (v: T) => void; accent?: boolean }) {
  return (
    <div className="inline-flex p-1 rounded-full bg-[#F4F1EA] border border-[#E8E5DE] text-xs font-medium">
      {options.map(o => (
        <button
          key={o.id}
          type="button"
          onClick={() => onChange(o.id)}
          className={`px-3.5 py-1 rounded-full transition ${value === o.id ? (accent ? "bg-[#CC785C] text-white font-semibold" : "bg-white font-semibold shadow-2xs") : "text-stone-500"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
