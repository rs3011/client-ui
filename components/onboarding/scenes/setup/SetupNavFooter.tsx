'use client';

import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface SetupNavFooterProps {
  step: number;
  totalSteps: number;
  continueLabel?: string;
  onBack: () => void;
  onContinue: () => void;
  stageNames: [string, string, string, string];
}

export function SetupNavFooter({
  step,
  totalSteps,
  continueLabel,
  onBack,
  onContinue,
  stageNames,
}: SetupNavFooterProps) {
  return (
    <div className="mt-7 flex flex-col gap-4 border-t border-[#E5E5E3] pt-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-medium text-[#525252] hover:text-[#111111] transition-colors cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back</span>
        </button>

        {/* Quiet hairline chapter markers */}
        <div className="hidden sm:flex items-center gap-1.5" aria-label={`Step ${step + 1} of ${totalSteps}: ${stageNames[step]}`}>
          {Array.from({ length: totalSteps }).map((_, i) => (
            <span
              key={i}
              className={`h-[3px] transition-all duration-300 ${
                i === step
                  ? 'w-7 bg-[#E90B11]'
                  : i < step
                  ? 'w-4 bg-[#111111]'
                  : 'w-4 bg-[#E5E5E3]'
              }`}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="group inline-flex min-h-[46px] items-center justify-center gap-2.5 bg-[#E90B11] px-6 text-[14px] font-medium text-white hover:bg-[#C5070C] transition-colors cursor-pointer whitespace-nowrap"
      >
        <span>{continueLabel || (step === totalSteps - 1 ? 'Complete setup' : 'Continue')}</span>
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </button>
    </div>
  );
}
