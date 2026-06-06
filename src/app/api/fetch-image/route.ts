import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { imageUrl } = await request.json();

    if (!imageUrl?.trim()) {
      return NextResponse.json({ error: "缺少图片 URL" }, { status: 400 });
    }

    const res = await fetch(imageUrl);
    if (!res.ok) {
      return NextResponse.json({ error: "图片下载失败" }, { status: 500 });
    }

    const buffer = await res.arrayBuffer();
    const base64 = Buffer.from(buffer).toString("base64");
    const contentType = res.headers.get("content-type") || "image/png";

    return NextResponse.json({
      imageBase64: `data:${contentType};base64,${base64}`,
    });
  } catch (error) {
    console.error("Fetch image error:", error);
    return NextResponse.json({ error: "图片获取失败" }, { status: 500 });
  }
}
