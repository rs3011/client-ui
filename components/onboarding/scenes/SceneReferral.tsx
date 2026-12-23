'use client';

import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ChevronDown, Tag } from 'lucide-react';
import { JourneyDefinition, ReferralState } from '../types';
import { BARIBABA_EASE } from '../config';

interface SceneReferralProps {
  journey: JourneyDefinition;
  referral: ReferralState;
  onUpdate: (patch: Partial<ReferralState>) => void;
  onContinue: () => void;
  onSkip: () => void;
  onBack: () => void;
}

export function SceneReferral({
  journey,
  referral,
  onUpdate,
  onContinue,
  onSkip,
  onBack,
}: SceneReferralProps) {
  return (
    <div className="relative flex min-h-screen w-full items-end px-5 pt-24 pb-10 sm:px-8 sm:pb-14 lg:px-12">
      <div className="mx-auto w-full max-w-[1440px]">
        {/* Calm lower interlude band keeping the visual scene completely alive above */}
        <motion.div
          className="max-w-2xl bg-white/95 backdrop-blur-md border border-[#E5E5E3] p-6 sm:p-8 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.45)]"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: BARIBABA_EASE }}
        >
          <p className="text-[12px] font-medium text-[#737373]">
            {journey.label} · Optional step
          </p>
          <h1 className="mt-1.5 font-display text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] text-[#111111]">
            Joining through a referral?
          </h1>
          <p className="mt-2 text-[14px] leading-relaxed text-[#525252]">
            If an advisor, friend, or partner team invited you to Baribaba, enter their code below. Otherwise continue directly to setup.
          </p>

          {/* Expandable referral code input */}
          <div className="mt-5">
            <button
              type="button"
              onClick={() => onUpdate({ expanded: !referral.expanded })}
              aria-expanded={referral.expanded}
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[#111111] hover:text-[#E90B11] transition-colors cursor-pointer"
            >
              <Tag className="h-4 w-4 text-[#E90B11]" />
              <span>Have a referral code?</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  referral.expanded ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {referral.expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: BARIBABA_EASE }}
                  className="overflow-hidden"
                >
                  <div className="pt-4">
                    <label
                      htmlFor="referral-code-input"
                      className="block text-[13px] font-medium text-[#111111]"
                    >
                      Referral code
                    </label>
                    <input
                      id="referral-code-input"
                      type="text"
                      value={referral.code}
                      onChange={(e) =>
                        onUpdate({
                          code: e.target.value.toUpperCase().replace(/\s+/g, ''),
                          skipped: false,
                        })
                      }
                      placeholder="Enter code"
                      className="mt-1.5 h-11 w-full max-w-xs border border-[#E5E5E3] bg-white px-3.5 font-mono-tabular text-[14px] tracking-[0.06em] text-[#111111] placeholder:font-sans placeholder:tracking-normal placeholder:text-[#A3A3A3] focus:border-[#111111] focus:outline-none"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Unmistakable Skip + Continue controls */}
          <div className="mt-7 flex flex-col-reverse gap-3 border-t border-[#E5E5E3] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-medium text-[#525252] hover:text-[#111111] transition-colors cursor-pointer self-start"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onSkip}
                className="min-h-[44px] border border-[#E5E5E3] bg-white px-5 text-[14px] font-medium text-[#111111] hover:bg-[#F6F6F5] transition-colors cursor-pointer whitespace-nowrap"
              >
                Skip for now
              </button>
              <button
                type="button"
                onClick={onContinue}
                className="group inline-flex min-h-[44px] items-center gap-2 bg-[#E90B11] px-6 text-[14px] font-medium text-white hover:bg-[#C5070C] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{referral.code.trim() ? 'Apply & continue' : 'Continue'}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
