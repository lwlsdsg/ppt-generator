"use client";

import { STEP_LABELS, type WorkflowStep } from "@/types/ppt";

interface StepIndicatorProps {
  currentStep: WorkflowStep;
  completedSteps: Set<WorkflowStep>;
}

export default function StepIndicator({
  currentStep,
  completedSteps,
}: StepIndicatorProps) {
  const steps: WorkflowStep[] = [1, 2, 3, 4];

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = completedSteps.has(step);
          const isCurrent = currentStep === step;
          const isActive = isCurrent || isCompleted;

          return (
            <div key={step} className="flex flex-1 items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold transition-all ${
                    isCompleted
                      ? "bg-brand-600 text-white shadow-md"
                      : isCurrent
                        ? "bg-brand-600 text-white shadow-md ring-4 ring-brand-100"
                        : "bg-gray-100 text-gray-400"
                  }`}
                >
                  {isCompleted && !isCurrent ? (
                    <svg
                      className="h-5 w-5"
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
                  ) : (
                    step
                  )}
                </div>
                <span
                  className={`mt-2 text-xs font-medium ${
                    isActive ? "text-brand-700" : "text-gray-400"
                  }`}
                >
                  {STEP_LABELS[step]}
                </span>
              </div>

              {index < steps.length - 1 && (
                <div
                  className={`mx-2 h-0.5 flex-1 transition-colors ${
                    completedSteps.has(step) ? "bg-brand-400" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
