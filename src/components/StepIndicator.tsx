import React from 'react';
import { Check } from 'lucide-react';

interface StepIndicatorProps {
  currentStep: number;
  completedSteps: boolean[];
}

export default function StepIndicator({ currentStep, completedSteps }: StepIndicatorProps) {
  const steps = [1, 2, 3, 4];

  return (
    <div className="flex items-center justify-center space-x-4 mb-8">
      {steps.map((step, index) => (
        <React.Fragment key={step}>
          <div className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-semibold text-sm
                ${currentStep === step
                  ? 'bg-green-500 border-green-500 text-white'
                  : completedSteps[index]
                  ? 'bg-green-500 border-green-500 text-white'
                  : 'bg-gray-300 border-gray-300 text-gray-500'
                }`}
            >
              {completedSteps[index] ? (
                <Check className="w-5 h-5" />
              ) : (
                step
              )}
            </div>
          </div>
          {index < steps.length - 1 && (
            <div className="w-8 h-0.5 bg-gray-300"></div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}