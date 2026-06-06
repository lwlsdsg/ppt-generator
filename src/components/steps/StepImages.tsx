"use client";

import { useState } from "react";
import type { PptSlide } from "@/types/ppt";

interface StepImagesProps {
  slides: PptSlide[];
  onSlidesUpdated: (slides: PptSlide[]) => void;
  onComplete: () => void;
  onBack: () => void;
}

export default function StepImages({
  slides,
  onSlidesUpdated,
  onComplete,
  onBack,
}: StepImagesProps) {
  const [generating, setGenerating] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [error, setError] = useState("");

  const completedCount = slides.filter((s) => s.imageUrl).length;
  const allDone = completedCount === slides.length && slides.length > 0;

  async function generateAllImages() {
    setGenerating(true);
    setError("");

    const updated = [...slides];

    for (let i = 0; i < updated.length; i++) {
      if (updated[i].imageUrl) continue;

      setCurrentIndex(i);

      try {
        const res = await fetch("/api/generate-image", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: updated[i].title,
            layout: updated[i].layout,
            slideIndex: i,
          }),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || `第 ${i + 1} 页配图失败`);

        updated[i] = { ...updated[i], imageUrl: data.imageUrl };
        onSlidesUpdated([...updated]);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "配图生成失败";
        setError(msg);
        setGenerating(false);
        setCurrentIndex(-1);
        return;
      }
    }

    setGenerating(false);
    setCurrentIndex(-1);
  }

  async function retrySingle(index: number) {
    setCurrentIndex(index);
    setError("");

    try {
      const res = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: slides[index].title,
          layout: slides[index].layout,
          slideIndex: index,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "配图生成失败");

      const updated = [...slides];
      updated[index] = { ...updated[index], imageUrl: data.imageUrl };
      onSlidesUpdated(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "配图生成失败");
    } finally {
      setCurrentIndex(-1);
    }
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900">第三步：生成配图</h2>
        <p className="mt-1 text-sm text-gray-500">
          DALL-E 3 将根据每页构图设计自动生成配图
        </p>
      </div>

      {!allDone && !generating && (
        <button
          onClick={generateAllImages}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-medium text-white shadow-sm transition-all hover:bg-brand-700 hover:shadow-md"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          {completedCount > 0
            ? `继续生成配图（已完成 ${completedCount}/${slides.length}）`
            : "开始生成全部配图"}
        </button>
      )}

      {generating && (
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-gray-600">
              正在生成第 {currentIndex + 1} 页配图...
            </span>
            <span className="font-medium text-brand-600">
              {completedCount}/{slides.length}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-brand-500 transition-all duration-500"
              style={{
                width: `${(completedCount / slides.length) * 100}%`,
              }}
            />
          </div>
          <p className="mt-2 text-xs text-gray-400">
            每页配图约需 10-20 秒，请耐心等待
          </p>
        </div>
      )}

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {slides.map((slide, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-lg border border-gray-200 transition-shadow hover:shadow-md"
          >
            <div className="relative aspect-video bg-gray-100">
              {slide.imageUrl ? (
                <img
                  src={slide.imageUrl}
                  alt={slide.title}
                  className="h-full w-full object-cover"
                />
              ) : currentIndex === index ? (
                <div className="flex h-full items-center justify-center">
                  <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" />
                </div>
              ) : (
                <div className="flex h-full flex-col items-center justify-center text-gray-400">
                  <svg
                    className="mb-2 h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span className="text-xs">等待生成</span>
                </div>
              )}
              <span className="absolute left-2 top-2 rounded bg-black/50 px-2 py-0.5 text-xs font-medium text-white">
                第 {index + 1} 页
              </span>
            </div>
            <div className="p-3">
              <p className="text-sm font-medium text-gray-800">{slide.title}</p>
              {!slide.imageUrl && !generating && (
                <button
                  onClick={() => retrySingle(index)}
                  className="mt-1 text-xs text-brand-600 hover:underline"
                >
                  单独生成
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-between">
        <button
          onClick={onBack}
          disabled={generating}
          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 disabled:opacity-50"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          上一步
        </button>
        <button
          onClick={onComplete}
          disabled={!allDone || generating}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          确认，进入下一步
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
