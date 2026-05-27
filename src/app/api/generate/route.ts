import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import logger from "@/utils/logger";
import { AnalysisResult, Difficulty, ProblemCount } from "@/utils/types";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

/**
 * POST /api/generate
 * 분석 결과를 바탕으로 유사 문제와 빈칸 문제를 생성합니다.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      analysis,
      count,
      difficulty,
    }: { analysis: AnalysisResult; count: ProblemCount; difficulty: Difficulty } = body;

    logger.info("문제 생성 시작", { topic: analysis.topic, count, difficulty });

    const difficultyDesc =
      difficulty === "쉬움"
        ? "기본 개념을 묻는 쉬운"
        : difficulty === "보통"
          ? "응용력을 요구하는 보통 난이도의"
          : "심화 사고력을 요구하는 어려운";

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `당신은 한국 중학교 ${analysis.subject} 전문 교사입니다. 학생의 오답 문제를 분석하여 유사 문제를 만들어줍니다. 반드시 JSON 형식으로만 응답하세요.`,
        },
        {
          role: "user",
          content: `다음 분석 결과를 바탕으로 문제를 생성해주세요.

주제: ${analysis.topic}
핵심 개념: ${analysis.concepts.join(", ")}
요약: ${analysis.summary}

요구사항:
1. 위 주제와 유사한 ${difficultyDesc} 문제 ${count}개 (객관식 또는 단답형)
2. 해당 단원의 핵심 개념 빈칸 뚫기 문제 10개

다음 JSON 형식으로 응답하세요:
{
  "problems": [
    {
      "id": 1,
      "question": "문제 내용",
      "options": ["①선택지1", "②선택지2", "③선택지3", "④선택지4", "⑤선택지5"],
      "answer": "정답",
      "explanation": "해설",
      "type": "multiple"
    }
  ],
  "fillInBlank": [
    {
      "id": 1,
      "sentence": "___은(는) 핵심 개념의 정의이다.",
      "answer": "정답 단어",
      "hint": "힌트 (선택)"
    }
  ]
}

주의: problems의 type은 "multiple"(객관식) 또는 "short"(단답형) 중 하나. fillInBlank는 반드시 10개.`,
        },
      ],
      max_tokens: 4000,
    });

    const content = response.choices[0].message.content ?? "";
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("JSON 파싱 실패");

    const result = JSON.parse(jsonMatch[0]);
    logger.info("문제 생성 완료", { problemCount: result.problems?.length });

    return NextResponse.json(result);
  } catch (err) {
    logger.error("문제 생성 오류", err);
    return NextResponse.json({ error: "문제 생성 중 오류가 발생했습니다." }, { status: 500 });
  }
}
