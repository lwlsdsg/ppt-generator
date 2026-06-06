export interface PptSlide {
  title: string;
  content: string;
  layout: string;
  imageUrl?: string;
  imageBase64?: string;
}

export interface GenerateRequest {
  description: string;
}

export interface GenerateResponse {
  slides: PptSlide[];
}

export interface GenerateImageRequest {
  title: string;
  layout: string;
  slideIndex: number;
}

export interface GenerateImageResponse {
  imageUrl: string;
}

export type WorkflowStep = 1 | 2 | 3 | 4;

export const STEP_LABELS: Record<WorkflowStep, string> = {
  1: "语音输入",
  2: "生成大纲",
  3: "生成配图",
  4: "导出 PPT",
};
