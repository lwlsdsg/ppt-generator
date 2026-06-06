"use client";

import { useState } from "react";
import { generatePptx } from "@/lib/pptx";
import type { PptSlide } from "@/types/ppt";

interface StepExportProps {
  slides: PptSlide[];
  onBack: () => void;
  onRestart: () => void;
}

export default function StepExport({
  slides,
  onBack,
  onRestart,
}: StepExportProps) {
  const [generating, setGenerating] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function handleExport() {
    setGenerating(true);
    setError("");

    try {
      const title = slides[0]?.title || "演示文稿";
      await generatePptx(slides, `${title}.pptx`);
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "PPT 生成失败");
    } finally {
      setGenerating(false);
    }
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900">第四步：导出 PPT</h2>
        <p className="mt-1 text-sm text-gray-500">
          将所有内容合成为可下载的 .pptx 文件
        </p>
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg bg-brand-50 p-4 text-center">
          <p className="text-2xl font-bold text-brand-600">{slides.length}</p>
          <p className="text-xs text-gray-500">幻灯片页数</p>
        </div>
        <div className="rounded-lg bg-green-50 p-4 text-center">
          <p className="text-2xl font-bold text-green-600">
            {slides.filter((s) => s.imageUrl).length}
          </p>
          <p className="text-xs text-gray-500">已生成配图</p>
        </div>
        <div className="rounded-lg bg-purple-50 p-4 text-center">
          <p className="text-2xl font-bold text-purple-600">16:9</p>
          <p className="text-xs text-gray-500">宽屏比例</p>
        </div>
      </div>

      <div className="mb-6 max-h-64 space-y-2 overflow-y-auto">
        {slides.map((slide, index) => (
          <div
            key={index}
            className="flex items-center gap-3 rounded-lg border border-gray-100 bg-gray-50 p-3"
          >
            {slide.imageUrl ? (
              <img
                src={slide.imageUrl}
                alt=""
                className="h-10 w-16 shrink-0 rounded object-cover"
              />
            ) : (
              <div className="flex h-10 w-16 shrink-0 items-center justify-center rounded bg-gray-200 text-xs text-gray-400">
                无图
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-gray-800">
                {index + 1}. {slide.title}
              </p>
              <p className="truncate text-xs text-gray-500">{slide.content}</p>
            </div>
          </div>
        ))}
      </div>

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {done ? (
        <div className="mb-6 flex flex-col items-center gap-3 rounded-lg border border-green-200 bg-green-50 py-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-white">
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <p className="text-sm font-medium text-green-800">PPT 已成功下载！</p>
          <button
            onClick={handleExport}
            className="text-xs text-green-600 underline hover:text-green-800"
          >
            重新下载
          </button>
        </div>
      ) : (
        <button
          onClick={handleExport}
          disabled={generating}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-brand-700 hover:shadow-md disabled:opacity-50"
        >
          {generating ? (
            <>
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              正在生成 PPT 文件...
            </>
          ) : (
            <>
              <svg
                className="h-5 w-5"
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
              下载 .pptx 文件
            </>
          )}
        </button>
      )}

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
          onClick={onRestart}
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
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          重新开始
        </button>
      </div>
    </div>
  );
}
