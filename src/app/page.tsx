"use client";

import { useCallback, useState } from "react";
import StepIndicator from "@/components/StepIndicator";
import StepVoice from "@/components/steps/StepVoice";
import StepOutline from "@/components/steps/StepOutline";
import StepImages from "@/components/steps/StepImages";
import StepExport from "@/components/steps/StepExport";
import type { PptSlide, WorkflowStep } from "@/types/ppt";

export default function Home() {
  const [currentStep, setCurrentStep] = useState<WorkflowStep>(1);
  const [completedSteps, setCompletedSteps] = useState<Set<WorkflowStep>>(
    new Set()
  );
  const [description, setDescription] = useState("");
  const [slides, setSlides] = useState<PptSlide[]>([]);

  const completeStep = useCallback((step: WorkflowStep) => {
    setCompletedSteps((prev) => new Set([...prev, step]));
    if (step < 4) {
      setCurrentStep((step + 1) as WorkflowStep);
    }
  }, []);

  const goBack = useCallback((toStep: WorkflowStep) => {
    setCurrentStep(toStep);
  }, []);

  const handleRestart = useCallback(() => {
    setCurrentStep(1);
    setCompletedSteps(new Set());
    setDescription("");
    setSlides([]);
  }, []);

  return (
    <div className="gradient-bg min-h-screen">
      <header className="border-b border-white/60 bg-white/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white shadow-sm">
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
                  d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">PPT 智能生成器</h1>
              <p className="text-xs text-gray-500">语音输入 → AI 大纲 → 自动配图 → 一键导出</p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-8">
        <StepIndicator
          currentStep={currentStep}
          completedSteps={completedSteps}
        />

        {currentStep === 1 && (
          <StepVoice
            description={description}
            onChange={setDescription}
            onComplete={() => completeStep(1)}
          />
        )}

        {currentStep === 2 && (
          <StepOutline
            description={description}
            slides={slides}
            onSlidesGenerated={setSlides}
            onComplete={() => completeStep(2)}
            onBack={() => goBack(1)}
          />
        )}

        {currentStep === 3 && (
          <StepImages
            slides={slides}
            onSlidesUpdated={setSlides}
            onComplete={() => completeStep(3)}
            onBack={() => goBack(2)}
          />
        )}

        {currentStep === 4 && (
          <StepExport
            slides={slides}
            onBack={() => goBack(3)}
            onRestart={handleRestart}
          />
        )}
      </main>

      <footer className="mt-12 border-t border-gray-200/60 py-6 text-center text-xs text-gray-400">
        Powered by Claude AI + DALL-E 3
      </footer>
    </div>
  );
}
