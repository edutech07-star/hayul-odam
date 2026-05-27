"use client";

import { useState } from "react";
import { GeneratedProblem, FillInBlankProblem } from "@/utils/types";
import { CheckCircle2, XCircle, ChevronDown, ChevronUp } from "lucide-react";

interface Props {
  problems: GeneratedProblem[];
  fillInBlank: FillInBlankProblem[];
}

/**
 * 생성된 유사 문제와 빈칸 문제 목록 컴포넌트
 */
export default function GeneratedProblems({ problems, fillInBlank }: Props) {
  const [showAnswers, setShowAnswers] = useState<Record<number, boolean>>({});
  const [fillAnswers, setFillAnswers] = useState<Record<number, string>>({});
  const [fillChecked, setFillChecked] = useState<Record<number, boolean>>({});
  const [activeTab, setActiveTab] = useState<"similar" | "fill">("similar");

  const toggleAnswer = (id: number) =>
    setShowAnswers((prev) => ({ ...prev, [id]: !prev[id] }));

  const checkFill = (id: number) =>
    setFillChecked((prev) => ({ ...prev, [id]: true }));

  return (
    <div className="space-y-4">
      {/* 탭 */}
      <div className="flex gap-2 bg-gray-100 p-1 rounded-xl">
        <button
          onClick={() => setActiveTab("similar")}
          className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all
            ${activeTab === "similar" ? "bg-white text-gray-800 shadow-sm" : "text-gray-500"}`}
        >
          📝 유사 문제 ({problems.length}개)
        </button>
        <button
          onClick={() => setActiveTab("fill")}
          className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all
            ${activeTab === "fill" ? "bg-white text-gray-800 shadow-sm" : "text-gray-500"}`}
        >
          ✏️ 빈칸 문제 (10개)
        </button>
      </div>

      {/* 유사 문제 탭 */}
      {activeTab === "similar" && (
        <div className="space-y-4">
          {problems.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-4">
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-bold text-sm">
                    {p.id}
                  </span>
                  <p className="text-gray-800 font-medium text-sm leading-relaxed flex-1">{p.question}</p>
                </div>

                {p.options && (
                  <div className="mt-3 ml-10 space-y-1.5">
                    {p.options.map((opt, i) => (
                      <div key={i} className="text-sm text-gray-600 bg-gray-50 rounded-lg px-3 py-1.5">
                        {opt}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => toggleAnswer(p.id)}
                className="w-full flex items-center justify-between px-4 py-2.5 bg-gray-50 hover:bg-gray-100 transition-colors text-sm"
              >
                <span className="text-gray-600 font-semibold">
                  {showAnswers[p.id] ? "정답 숨기기" : "정답 & 해설 보기"}
                </span>
                {showAnswers[p.id] ? (
                  <ChevronUp size={16} className="text-gray-400" />
                ) : (
                  <ChevronDown size={16} className="text-gray-400" />
                )}
              </button>

              {showAnswers[p.id] && (
                <div className="px-4 py-3 bg-gray-50 border-t border-gray-100 space-y-1.5">
                  <p className="text-sm font-bold text-gray-700">
                    ✅ 정답: <span className="font-normal">{p.answer}</span>
                  </p>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    💡 {p.explanation}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* 빈칸 문제 탭 */}
      {activeTab === "fill" && (
        <div className="space-y-3">
          {fillInBlank.map((f) => {
            const userAnswer = fillAnswers[f.id] ?? "";
            const isChecked = fillChecked[f.id];
            const isCorrect = isChecked && userAnswer.trim() === f.answer.trim();
            const isWrong = isChecked && userAnswer.trim() !== f.answer.trim();

            return (
              <div
                key={f.id}
                className={`bg-white rounded-2xl border shadow-sm p-4 transition-all
                  ${isCorrect ? "border-emerald-200 bg-emerald-50/30" : isWrong ? "border-red-200 bg-red-50/30" : "border-gray-100"}`}
              >
                <div className="flex items-start gap-2 mb-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-bold text-xs">
                    {f.id}
                  </span>
                  <p className="text-gray-800 text-sm leading-relaxed flex-1">{f.sentence}</p>
                </div>

                {f.hint && (
                  <p className="text-xs text-amber-600 ml-8 mb-2">힌트: {f.hint}</p>
                )}

                <div className="flex gap-2 ml-8">
                  <input
                    type="text"
                    value={userAnswer}
                    onChange={(e) =>
                      setFillAnswers((prev) => ({ ...prev, [f.id]: e.target.value }))
                    }
                    placeholder="정답을 입력하세요"
                    disabled={isChecked}
                    className={`flex-1 px-3 py-2 rounded-xl border text-sm outline-none transition-all
                      ${isCorrect ? "border-emerald-300 bg-emerald-50" : isWrong ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-gray-400"}`}
                  />
                  {!isChecked && (
                    <button
                      onClick={() => checkFill(f.id)}
                      disabled={!userAnswer.trim()}
                      className="px-4 py-2 bg-gray-800 hover:bg-gray-900 disabled:bg-gray-200 text-white rounded-xl text-sm font-semibold transition-colors"
                    >
                      확인
                    </button>
                  )}
                  {isCorrect && <CheckCircle2 className="text-emerald-500 self-center" size={22} />}
                  {isWrong && <XCircle className="text-red-400 self-center" size={22} />}
                </div>

                {isWrong && (
                  <p className="text-xs text-red-500 ml-8 mt-1.5">
                    정답: <strong>{f.answer}</strong>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
