import * as XLSX from "xlsx";
import type { PptSlide } from "@/types/ppt";

export function exportToExcel(slides: PptSlide[], filename = "PPT大纲.xlsx") {
  const data = slides.map((slide, index) => ({
    序号: index + 1,
    标题: slide.title,
    内容: slide.content,
    构图设计: slide.layout,
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);

  worksheet["!cols"] = [
    { wch: 6 },
    { wch: 25 },
    { wch: 50 },
    { wch: 35 },
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "PPT大纲");

  XLSX.writeFile(workbook, filename);
}
