import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { safeParseJson } from "@/lib/parse-ai-json";
import type { GenerateRequest, GenerateResponse, PptSlide } from "@/types/ppt";

const SYSTEM_PROMPT = `你是一位专业的PPT策划师。用户会提供一段PPT内容描述，你需要将其拆解为结构化的幻灯片大纲。

要求：
1. 根据内容合理拆分为5-15页幻灯片
2. 第一页通常是封面/标题页
3. 最后一页通常是总结或致谢页
4. 内容要精炼、专业
5. 构图设计要具体，包含布局方式、配色建议、图标/图片建议等
6. 所有字段内容中不要使用英文双引号，如需引用请用中文引号「」`;

const PPT_TOOL = {
  name: "submit_ppt_outline",
  description: "提交结构化的PPT幻灯片大纲",
  input_schema: {
    type: "object" as const,
    properties: {
      slides: {
        type: "array",
        items: {
          type: "object",
          properties: {
            title: { type: "string", description: "幻灯片标题" },
            content: { type: "string", description: "幻灯片主要内容要点" },
            layout: { type: "string", description: "构图设计建议" },
          },
          required: ["title", "content", "layout"],
        },
      },
    },
    required: ["slides"],
  },
};

function parseSlidesFromResponse(
  content: Anthropic.Messages.ContentBlock[]
): PptSlide[] {
  const toolBlock = content.find((block) => block.type === "tool_use");
  if (toolBlock && toolBlock.type === "tool_use") {
    const input = toolBlock.input as GenerateResponse;
    if (input.slides && Array.isArray(input.slides)) {
      return input.slides.map((slide) => ({
        title: slide.title || "",
        content: slide.content || "",
        layout: slide.layout || "",
      }));
    }
  }

  const textBlock = content.find((block) => block.type === "text");
  if (textBlock && textBlock.type === "text") {
    const parsed = safeParseJson<GenerateResponse>(textBlock.text);
    if (parsed.slides && Array.isArray(parsed.slides)) {
      return parsed.slides.map((slide) => ({
        title: slide.title || "",
        content: slide.content || "",
        layout: slide.layout || "",
      }));
    }
  }

  throw new Error("AI 返回数据结构异常");
}

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "未配置 ANTHROPIC_API_KEY 环境变量" },
        { status: 500 }
      );
    }

    const body: GenerateRequest = await request.json();
    const { description } = body;

    if (!description?.trim()) {
      return NextResponse.json(
        { error: "请输入PPT内容描述" },
        { status: 400 }
      );
    }

    const client = new Anthropic({ apiKey });

    const message = await client.messages.create({
      model: "claude-sonnet-4-5",
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      tools: [PPT_TOOL],
      tool_choice: { type: "tool", name: "submit_ppt_outline" },
      messages: [
        {
          role: "user",
          content: `请根据以下描述生成PPT大纲：\n\n${description}`,
        },
      ],
    });

    const slides = parseSlidesFromResponse(message.content);

    return NextResponse.json({ slides });
  } catch (error) {
    console.error("Generate error:", error);
    const message =
      error instanceof Error ? error.message : "生成失败，请稍后重试";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
