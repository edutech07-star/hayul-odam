"use client";

import { Difficulty, ProblemCount } from "@/utils/types";

const COUNTS: ProblemCount[] = [5, 10, 15, 20];
const DIFFICULTIES: Difficulty[] = ["쉬움", "보통", "어려움"];

const DIFFICULTY_META: Record<Difficulty, { emoji: string; color: string; activeBg: string }> = {
  쉬움: { emoji: "🌱", color: "text-gray-700", activeBg: "bg-gray-200 border-gray-400" },
  보통: { emoji: "⚡", color: "text-gray-700", activeBg: "bg-gray-200 border-gray-400" },
  어려움: { emoji: "🔥", color: "text-gray-700", activeBg: "bg-gray-200 border-gray-400" },
};

interface Props {
  count: ProblemCount;
  difficulty: Difficulty;
  onCountChange: (c: ProblemCount) => void;
  onDifficultyChange: (d: Difficulty) => void;
}

/**
 * 문제 개수 및 난이도 설정 컴포넌트
 */
export default function ProblemSettings({ count, difficulty, onCountChange, onDifficultyChange }: Props) {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm font-semibold text-gray-600 mb-2">📝 문제 개수</p>
        <div className="flex gap-2 flex-wrap">
          {COUNTS.map((c) => (
            <button
              key={c}
              onClick={() => onCountChange(c)}
              className={`w-14 h-10 rounded-xl border-2 font-bold text-sm transition-all duration-150
                ${count === c
                  ? "bg-gray-200 border-gray-400 text-gray-800 scale-105 shadow-sm"
                  : "bg-white border-gray-200 text-gray-500 hover:border-gray-300 hover:text-gray-700"
                }`}
            >
              {c}개
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-sm font-semibold text-gray-600 mb-2">🎯 난이도</p>
        <div className="flex gap-2 flex-wrap">
          {DIFFICULTIES.map((d) => {
            const meta = DIFFICULTY_META[d];
            return (
              <button
                key={d}
                onClick={() => onDifficultyChange(d)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl border-2 font-semibold text-sm transition-all duration-150
                  ${difficulty === d
                    ? `${meta.activeBg} ${meta.color} scale-105 shadow-sm`
                    : "bg-white border-gray-200 text-gray-500 hover:border-gray-300"
                  }`}
              >
                <span>{meta.emoji}</span>
                <span>{d}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
