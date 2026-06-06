"use client";

import { useState } from "react";
import SlideTable from "@/components/SlideTable";
import { exportToExcel } from "@/lib/excel";
import type { PptSlide } from "@/types/ppt";

interface StepOutlineProps {
  description: string;
  slides: PptSlide[];
  onSlidesGenerated: (slides: PptSlide[]) => void;
  onComplete: () => void;
  onBack: () => void;
}

export default function StepOutline({
  description,
  slides,
  onSlidesGenerated,
  onComplete,
  onBack,
}: StepOutlineProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleGenerate() {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "生成失败");

      onSlidesGenerated(data.slides);
    } catch (err) {
      setError(err instanceof Error ? err.message : "生成失败，请稍后重试");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900">第二步：生成大纲</h2>
        <p className="mt-1 text-sm text-gray-500">
          AI 将根据你的描述生成结构化 PPT 大纲
        </p>
      </div>

      <div className="mb-4 rounded-lg bg-gray-50 p-4">
        <p className="mb-1 text-xs font-medium text-gray-500">你的描述</p>
        <p className="text-sm leading-relaxed text-gray-700 line-clamp-3">
          {description}
        </p>
      </div>

      {slides.length === 0 && !loading && (
        <button
          onClick={handleGenerate}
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
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
          开始生成 PPT 大纲
        </button>
      )}

      {loading && (
        <div className="flex flex-col items-center gap-3 py-12">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" />
          <p className="text-sm text-gray-500">Claude 正在分析内容并生成大纲...</p>
        </div>
      )}

      {error && (
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
          <button
            onClick={handleGenerate}
            className="ml-auto text-xs font-medium text-red-600 underline"
          >
            重试
          </button>
        </div>
      )}

      {slides.length > 0 && (
        <div className="mt-4">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-gray-600">
              共生成 <span className="font-semibold text-brand-600">{slides.length}</span> 页幻灯片
            </p>
            <button
              onClick={() => exportToExcel(slides)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:border-brand-300 hover:text-brand-600"
            >
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              下载 Excel
            </button>
          </div>
          <SlideTable slides={slides} />
        </div>
      )}

      <div className="mt-6 flex justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50"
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
          disabled={slides.length === 0}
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
