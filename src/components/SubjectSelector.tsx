"use client";

import { Subject } from "@/utils/types";

const SUBJECTS: { name: Subject; emoji: string; color: string; bg: string; border: string }[] = [
  { name: "국어", emoji: "📖", color: "text-rose-600", bg: "bg-rose-50 hover:bg-rose-100", border: "border-rose-300" },
  { name: "영어", emoji: "🌍", color: "text-sky-600", bg: "bg-sky-50 hover:bg-sky-100", border: "border-sky-300" },
  { name: "수학", emoji: "📐", color: "text-violet-600", bg: "bg-violet-50 hover:bg-violet-100", border: "border-violet-300" },
  { name: "과학", emoji: "🔬", color: "text-emerald-600", bg: "bg-emerald-50 hover:bg-emerald-100", border: "border-emerald-300" },
  { name: "역사", emoji: "🏛️", color: "text-amber-600", bg: "bg-amber-50 hover:bg-amber-100", border: "border-amber-300" },
];

interface Props {
  selected: Subject | null;
  onChange: (subject: Subject) => void;
}

/**
 * 과목 선택 버튼 컴포넌트
 */
export default function SubjectSelector({ selected, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {SUBJECTS.map((s) => (
        <button
          key={s.name}
          onClick={() => onChange(s.name)}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full border-2 font-semibold text-sm transition-all duration-200 shadow-sm
            ${selected === s.name
              ? `${s.color} ${s.border} bg-white ring-2 ring-offset-1 scale-105 shadow-md`
              : `${s.bg} ${s.border} ${s.color}`
            }`}
        >
          <span className="text-lg">{s.emoji}</span>
          <span>{s.name}</span>
        </button>
      ))}
    </div>
  );
}
