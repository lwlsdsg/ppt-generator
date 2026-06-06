"use client";

interface InputFormProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  loading: boolean;
}

export default function InputForm({
  value,
  onChange,
  onSubmit,
  loading,
}: InputFormProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <label
        htmlFor="description"
        className="mb-2 block text-sm font-semibold text-gray-700"
      >
        PPT 内容描述
      </label>
      <textarea
        id="description"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="请描述你的PPT主题和内容，例如：&#10;&#10;我要做一个关于人工智能发展趋势的汇报PPT，面向公司管理层，需要涵盖AI技术现状、行业应用案例、未来发展方向以及对我们业务的建议等内容，整体风格要专业简洁。"
        rows={6}
        className="w-full resize-none rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm leading-relaxed text-gray-800 placeholder:text-gray-400 transition-colors focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-100"
        disabled={loading}
      />
      <div className="mt-4 flex items-center justify-between">
        <p className="text-xs text-gray-400">
          描述越详细，生成的大纲越精准
        </p>
        <button
          onClick={onSubmit}
          disabled={loading || !value.trim()}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-brand-700 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <svg
                className="h-4 w-4 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              生成中...
            </>
          ) : (
            <>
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
              生成 PPT 大纲
            </>
          )}
        </button>
      </div>
    </div>
  );
}
