import type { PptSlide } from "@/types/ppt";

async function urlToBase64(url: string): Promise<string> {
  if (url.startsWith("data:")) return url;

  const res = await fetch("/api/fetch-image", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ imageUrl: url }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "图片获取失败");
  return data.imageBase64;
}

export async function generatePptx(
  slides: PptSlide[],
  filename = "演示文稿.pptx"
) {
  const PptxGenJS = (await import("pptxgenjs")).default;
  const pptx = new PptxGenJS();

  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "PPT 生成器";
  pptx.title = slides[0]?.title || "演示文稿";

  for (let index = 0; index < slides.length; index++) {
    const slide = slides[index];
    const s = pptx.addSlide();
    s.background = { color: "FFFFFF" };

    s.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: "100%",
      h: 0.08,
      fill: { color: "0C8CE9" },
    });

    s.addText(slide.title, {
      x: 0.5,
      y: 0.35,
      w: 9,
      h: 0.8,
      fontSize: index === 0 ? 32 : 24,
      bold: true,
      color: "1A1A2E",
      fontFace: "Microsoft YaHei",
    });

    const imageData = slide.imageBase64
      ?? (slide.imageUrl ? await urlToBase64(slide.imageUrl) : undefined);

    if (imageData) {
      s.addText(slide.content, {
        x: 0.5,
        y: 1.4,
        w: 4.8,
        h: 4.2,
        fontSize: 14,
        color: "444444",
        fontFace: "Microsoft YaHei",
        valign: "top",
        lineSpacingMultiple: 1.3,
      });

      s.addImage({
        data: imageData,
        x: 5.6,
        y: 1.4,
        w: 4.2,
        h: 3.8,
        sizing: { type: "contain", w: 4.2, h: 3.8 },
      });
    } else {
      s.addText(slide.content, {
        x: 0.5,
        y: 1.4,
        w: 9,
        h: 4.5,
        fontSize: 16,
        color: "444444",
        fontFace: "Microsoft YaHei",
        valign: "top",
        lineSpacingMultiple: 1.4,
      });
    }

    s.addText(`${index + 1} / ${slides.length}`, {
      x: 9,
      y: 5.2,
      w: 0.8,
      h: 0.3,
      fontSize: 10,
      color: "999999",
      align: "right",
    });
  }

  await pptx.writeFile({ fileName: filename });
}
