import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PPT 智能生成器",
  description: "语音输入 → AI 大纲 → 自动配图 → 一键导出 PPT",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
