"use client";

import type { PptSlide } from "@/types/ppt";

interface SlideTableProps {
  slides: PptSlide[];
}

export default function SlideTable({ slides }: SlideTableProps) {
  if (slides.length === 0) return null;

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="w-12 px-4 py-3 font-semibold text-gray-600">
                序号
              </th>
              <th className="w-1/5 px-4 py-3 font-semibold text-gray-600">
                标题
              </th>
              <th className="w-2/5 px-4 py-3 font-semibold text-gray-600">
                内容
              </th>
              <th className="w-1/3 px-4 py-3 font-semibold text-gray-600">
                构图设计
              </th>
            </tr>
          </thead>
          <tbody>
            {slides.map((slide, index) => (
              <tr
                key={index}
                className="border-b border-gray-100 transition-colors hover:bg-brand-50/40"
              >
                <td className="px-4 py-4 text-center font-medium text-brand-600">
                  {index + 1}
                </td>
                <td className="px-4 py-4 font-medium text-gray-900">
                  {slide.title}
                </td>
                <td className="px-4 py-4 leading-relaxed text-gray-700">
                  {slide.content}
                </td>
                <td className="px-4 py-4 leading-relaxed text-gray-600">
                  {slide.layout}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
