"use client";

import { AnalysisResult } from "@/utils/types";
import { BookOpen, Lightbulb } from "lucide-react";

interface Props {
  analysis: AnalysisResult;
}

/**
 * 문제 분석 결과 및 핵심 개념 요약 컴포넌트
 */
export default function ConceptSummary({ analysis }: Props) {
  return (
    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <BookOpen size={20} className="text-gray-600" />
        <h3 className="font-bold text-gray-700 text-lg">📚 문제 분석 결과</h3>
      </div>

      <div className="space-y-4">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-xs font-semibold text-gray-400 mb-1">단원 주제</p>
          <p className="font-bold text-gray-800 text-base">{analysis.topic}</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-1.5 mb-2">
            <Lightbulb size={16} className="text-amber-500" />
            <p className="text-xs font-semibold text-gray-400">핵심 개념</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {analysis.concepts.map((concept, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium border border-gray-200"
              >
                {concept}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-xs font-semibold text-gray-400 mb-2">단원 개념 요약</p>
          <p className="text-sm text-gray-700 leading-relaxed">{analysis.summary}</p>
        </div>
      </div>
    </div>
  );
}
