"use client";

import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";

interface StepVoiceProps {
  description: string;
  onChange: (value: string) => void;
  onComplete: () => void;
}

export default function StepVoice({
  description,
  onChange,
  onComplete,
}: StepVoiceProps) {
  const { isListening, isSupported, error, toggle } = useSpeechRecognition({
    onResult: (text) => {
      onChange(description ? `${description}${text}` : text);
    },
  });

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900">第一步：语音输入</h2>
        <p className="mt-1 text-sm text-gray-500">
          点击麦克风录音，或直接输入 PPT 内容描述
        </p>
      </div>

      <div className="mb-4 flex items-center gap-4">
        <button
          onClick={toggle}
          disabled={!isSupported}
          className={`relative flex h-16 w-16 items-center justify-center rounded-full transition-all ${
            isListening
              ? "bg-red-500 text-white shadow-lg shadow-red-200 animate-pulse"
              : "bg-brand-600 text-white shadow-md hover:bg-brand-700 hover:shadow-lg"
          } disabled:cursor-not-allowed disabled:opacity-50`}
        >
          {isListening ? (
            <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
              <rect x="6" y="6" width="12" height="12" rx="2" />
            </svg>
          ) : (
            <svg
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
              />
            </svg>
          )}
          {isListening && (
            <span className="absolute -right-1 -top-1 flex h-4 w-4">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex h-4 w-4 rounded-full bg-red-500" />
            </span>
          )}
        </button>

        <div>
          <p className="text-sm font-medium text-gray-700">
            {isListening ? "正在录音，请说话..." : "点击开始录音"}
          </p>
          <p className="text-xs text-gray-400">
            {isSupported
              ? "支持中文语音识别，录音内容会自动填入下方"
              : "浏览器不支持语音，请手动输入"}
          </p>
        </div>
      </div>

      {(error || !isSupported) && (
        <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm text-amber-700">
          {error || "当前浏览器不支持 Web Speech API，请使用 Chrome 浏览器或手动输入"}
        </div>
      )}

      <label
        htmlFor="description"
        className="mb-2 block text-sm font-semibold text-gray-700"
      >
        PPT 内容描述
      </label>
      <textarea
        id="description"
        value={description}
        onChange={(e) => onChange(e.target.value)}
        placeholder="请描述你的 PPT 主题和内容，也可通过上方麦克风语音输入..."
        rows={8}
        className="w-full resize-none rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm leading-relaxed text-gray-800 placeholder:text-gray-400 transition-colors focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-100"
      />

      <div className="mt-6 flex justify-end">
        <button
          onClick={onComplete}
          disabled={!description.trim()}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-brand-700 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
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
