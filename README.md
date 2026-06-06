# PPT 智能生成器

基于 Next.js 的完整 PPT 生成工作流，四步完成从语音输入到 PPT 文件导出。

## 工作流

| 步骤 | 功能 | 技术 |
|------|------|------|
| 1. 语音输入 | 录音自动转文字，也可手动输入 | Web Speech API |
| 2. 生成大纲 | AI 生成结构化表格（标题/内容/构图设计） | Claude API |
| 3. 生成配图 | 根据构图设计自动生成每页配图 | OpenAI DALL-E 3 |
| 4. 导出 PPT | 合成并下载 .pptx 文件 | pptxgenjs |

每步完成后才能进入下一步。

## 快速开始

```bash
npm install
cp .env.example .env.local   # 填入 API Key
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)

## 环境变量

```env
ANTHROPIC_API_KEY=sk-ant-...   # Claude API
OPENAI_API_KEY=sk-...          # DALL-E 3
```

## 技术栈

- Next.js 15 (App Router)
- Tailwind CSS
- Anthropic Claude API
- OpenAI DALL-E 3
- pptxgenjs
- Web Speech API

## 项目结构

```
src/
├── app/
│   ├── api/
│   │   ├── generate/route.ts        # Claude 大纲生成
│   │   └── generate-image/route.ts  # DALL-E 配图生成
│   └── page.tsx                     # 四步工作流主页
├── components/
│   ├── steps/                       # 各步骤组件
│   ├── StepIndicator.tsx            # 步骤指示器
│   └── SlideTable.tsx               # 大纲表格
├── hooks/
│   └── useSpeechRecognition.ts      # 语音识别 Hook
├── lib/
│   ├── pptx.ts                      # PPTX 生成
│   └── excel.ts                     # Excel 导出
└── types/
    └── ppt.ts
```

## 注意事项

- 语音识别建议使用 Chrome 浏览器
- DALL-E 3 按页计费，生成 10 页约需 1-3 分钟
- 首次使用需允许浏览器麦克风权限
