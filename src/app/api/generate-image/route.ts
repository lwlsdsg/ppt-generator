import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
import type { GenerateImageRequest } from "@/types/ppt";

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "未配置 OPENAI_API_KEY 环境变量" },
        { status: 500 }
      );
    }

    const body: GenerateImageRequest = await request.json();
    const { title, layout } = body;

    if (!layout?.trim()) {
      return NextResponse.json(
        { error: "缺少构图设计描述" },
        { status: 400 }
      );
    }

    const openai = new OpenAI({ apiKey });

    const prompt = `Create a professional presentation slide illustration for a business PowerPoint.
Slide title: ${title}
Visual design requirements: ${layout}
Style: clean, modern, professional, suitable for corporate presentation.
Requirements: high quality, visually appealing, no text or letters in the image, landscape orientation.`;

    const response = await openai.images.generate({
      model: "gpt-image-1",
      prompt,
      n: 1,
      size: "1536x1024",
      quality: "medium",
    });

    const image = response.data?.[0];
    const imageUrl =
      image?.url ??
      (image?.b64_json ? `data:image/png;base64,${image.b64_json}` : undefined);

    if (!imageUrl) {
      return NextResponse.json(
        { error: "图片生成失败，未返回数据" },
        { status: 500 }
      );
    }

    return NextResponse.json({ imageUrl });
  } catch (error) {
    console.error("Generate image error:", error);
    const message =
      error instanceof Error ? error.message : "图片生成失败，请稍后重试";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
