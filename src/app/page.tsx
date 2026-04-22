"use client";

import { useState } from "react";
import { Sparkles, Loader2, AlertCircle } from "lucide-react";
import GanadiCharacter from "@/components/GanadiCharacter";
import SubjectSelector from "@/components/SubjectSelector";
import ImageUploader from "@/components/ImageUploader";
import ProblemSettings from "@/components/ProblemSettings";
import ConceptSummary from "@/components/ConceptSummary";
import GeneratedProblems from "@/components/GeneratedProblems";
import logger from "@/utils/logger";
import type { Subject, Difficulty, ProblemCount, GenerationResult, AnalysisResult } from "@/utils/types";

type Step = "input" | "analyzing" | "generating" | "done";

export default function Home() {
  const [subject, setSubject] = useState<Subject | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [count, setCount] = useState<ProblemCount>(10);
  const [difficulty, setDifficulty] = useState<Difficulty>("보통");
  const [step, setStep] = useState<Step>("input");
  const [error, setError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [result, setResult] = useState<GenerationResult | null>(null);

  const canGenerate = subject !== null && imagePreview !== null && step === "input";

  /** 문제 생성 전체 플로우 실행 */
  async function handleGenerate() {
    if (!canGenerate || !subject || !imagePreview) return;
    setError(null);

    try {
      setStep("analyzing");
      logger.info("분석 요청 시작");
      const analyzeRes = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64: imagePreview, subject }),
      });

      if (!analyzeRes.ok) throw new Error("이미지 분석에 실패했습니다.");
      const { analysis: analysisData } = await analyzeRes.json();
      setAnalysis(analysisData);
      logger.info("분석 완료", analysisData);

      setStep("generating");
      const generateRes = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ analysis: analysisData, count, difficulty }),
      });

      if (!generateRes.ok) throw new Error("문제 생성에 실패했습니다.");
      const generated = await generateRes.json();
      setResult({ analysis: analysisData, ...generated });
      logger.info("문제 생성 완료");
      setStep("done");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "알 수 없는 오류가 발생했습니다.";
      logger.error("오류 발생", err);
      setError(msg);
      setStep("input");
    }
  }

  /** 초기화 */
  function handleReset() {
    setSubject(null);
    setImagePreview(null);
    setCount(10);
    setDifficulty("보통");
    setStep("input");
    setError(null);
    setAnalysis(null);
    setResult(null);
  }

  const isLoading = step === "analyzing" || step === "generating";

  return (
    <>
      <main className="relative z-10 min-h-screen bg-white/50 backdrop-blur-[2px]">
        {/* 헤더 */}
        <header className="sticky top-0 z-10 bg-white/85 backdrop-blur-sm border-b border-pink-100 shadow-sm">
          <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <GanadiCharacter className="w-10 h-12 -mb-1" />
              <div className="flex items-center gap-1.5">
                <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-pink-400 to-rose-400 flex items-center justify-center">
                  <Sparkles size={13} className="text-white" />
                </div>
                <div>
                  <h1 className="font-bold text-gray-800 text-base leading-tight">하율이의 오답노트</h1>
                  <p className="text-xs text-pink-400">AI 문제 생성기</p>
                </div>
              </div>
              <GanadiCharacter className="w-10 h-12 -mb-1" flip />
            </div>
            {step === "done" && (
              <button
                onClick={handleReset}
                className="text-sm text-pink-500 hover:text-pink-700 font-semibold transition-colors px-3 py-1.5 rounded-lg hover:bg-pink-50"
              >
                다시 시작
              </button>
            )}
          </div>
        </header>

        <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
          {/* 히어로 섹션 */}
          {step === "input" && (
            <div className="text-center space-y-4 animate-fade-in-up">
              <div className="flex justify-center">
                <GanadiCharacter className="w-36 h-40 animate-float" />
              </div>
              <div>
                <h2 className="text-2xl font-black gradient-text">
                  문제를 올려줘! 📸
                </h2>
                <p className="text-gray-500 text-sm mt-1.5">
                  틀린 문제를 사진으로 찍어 올리면<br />
                  AI가 비슷한 문제를 만들어 드려요 ✨
                </p>
              </div>
            </div>
          )}

          {/* 로딩 섹션 */}
          {isLoading && (
            <div className="text-center space-y-5 py-8 animate-fade-in-up">
              <div className="flex justify-center">
                <GanadiCharacter className="w-32 h-36 animate-float" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <Loader2 size={22} className="text-pink-400 animate-spin" />
                  <span className="font-bold text-gray-700 text-lg">
                    {step === "analyzing" ? "문제를 분석하고 있어요..." : "문제를 만들고 있어요..."}
                  </span>
                </div>
                <p className="text-sm text-gray-400">
                  {step === "analyzing"
                    ? "AI가 업로드한 문제의 주제와 개념을 파악 중이에요"
                    : `${count}개의 유사 문제와 빈칸 문제 10개를 생성 중이에요`}
                </p>
              </div>
              <div className="flex justify-center gap-1.5 mt-2">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-full bg-pink-300 animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* 에러 메시지 */}
          {error && (
            <div className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-2xl px-4 py-3 animate-fade-in-up">
              <AlertCircle size={18} className="text-red-400 flex-shrink-0" />
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* 입력 섹션 */}
          {step === "input" && (
            <div className="space-y-6 animate-fade-in-up">
              <section className="bg-white/90 rounded-2xl p-5 shadow-sm border border-pink-100">
                <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center text-xs font-black">1</span>
                  과목 선택
                </h3>
                <SubjectSelector selected={subject} onChange={setSubject} />
              </section>

              <section className="bg-white/90 rounded-2xl p-5 shadow-sm border border-pink-100">
                <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center text-xs font-black">2</span>
                  문제 사진 업로드
                </h3>
                <ImageUploader
                  onImageSelect={setImagePreview}
                  preview={imagePreview}
                  onClear={() => setImagePreview(null)}
                />
              </section>

              <section className="bg-white/90 rounded-2xl p-5 shadow-sm border border-pink-100">
                <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center text-xs font-black">3</span>
                  문제 설정
                </h3>
                <ProblemSettings
                  count={count}
                  difficulty={difficulty}
                  onCountChange={setCount}
                  onDifficultyChange={setDifficulty}
                />
              </section>

              <button
                onClick={handleGenerate}
                disabled={!canGenerate}
                className={`w-full py-4 rounded-2xl font-black text-lg text-white shadow-lg transition-all duration-200
                  ${canGenerate
                    ? "shimmer-btn hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]"
                    : "bg-pink-100 text-pink-300 cursor-not-allowed"
                  }`}
              >
                {canGenerate ? (
                  <span className="flex items-center justify-center gap-2">
                    <Sparkles size={22} />
                    문제 생성하기
                  </span>
                ) : (
                  <span>과목 선택과 이미지 업로드를 완료해주세요</span>
                )}
              </button>
            </div>
          )}

          {/* 결과 섹션 */}
          {step === "done" && result && (
            <div className="space-y-6 animate-fade-in-up">
              <ConceptSummary analysis={result.analysis} />
              <GeneratedProblems
                problems={result.problems}
                fillInBlank={result.fillInBlank}
              />
              <button
                onClick={handleReset}
                className="w-full py-3.5 rounded-2xl font-bold text-base text-pink-600 border-2 border-pink-200 bg-white hover:bg-pink-50 transition-colors shadow-sm"
              >
                새 문제 분석하기 🔄
              </button>
            </div>
          )}
        </div>

        <footer className="text-center py-6 text-xs text-pink-300">
          하율이의 오답노트 · Powered by GPT-4o ✨
        </footer>
      </main>
    </>
  );
}
