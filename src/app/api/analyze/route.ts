import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import logger from "@/utils/logger";
import { Subject } from "@/utils/types";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

/**
 * POST /api/analyze
 * 업로드된 문제 이미지를 GPT-4o Vision으로 분석합니다.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { imageBase64, subject }: { imageBase64: string; subject: Subject } = body;

    if (!imageBase64) {
      return NextResponse.json({ error: "이미지가 필요합니다." }, { status: 400 });
    }

    logger.info("이미지 분석 시작", { subject });

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `당신은 한국 중학교 ${subject} 전문 교사입니다. 문제 이미지를 분석하여 주제, 핵심 개념, 단원 요약을 제공합니다. 반드시 JSON 형식으로만 응답하세요.`,
        },
        {
          role: "user",
          content: [
            {
              type: "image_url",
              image_url: { url: imageBase64 },
            },
            {
              type: "text",
              text: `이 ${subject} 문제 이미지를 분석해주세요. 다음 JSON 형식으로 응답하세요:
{
  "subject": "${subject}",
  "topic": "문제의 주제/단원명",
  "concepts": ["핵심개념1", "핵심개념2", "핵심개념3"],
  "summary": "해당 단원의 중점 개념을 3~5문장으로 요약"
}`,
            },
          ],
        },
      ],
      max_tokens: 1000,
    });

    const content = response.choices[0].message.content ?? "";
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("JSON 파싱 실패");

    const analysis = JSON.parse(jsonMatch[0]);
    logger.info("이미지 분석 완료", { topic: analysis.topic });

    return NextResponse.json({ analysis });
  } catch (err) {
    logger.error("이미지 분석 오류", err);
    return NextResponse.json({ error: "분석 중 오류가 발생했습니다." }, { status: 500 });
  }
}
