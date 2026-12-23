'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeftRight, SlidersHorizontal } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { OnboardingJourney, OnboardingScene } from './types';
import { BARIBABA_EASE } from './config';

interface PersistentChromeProps {
  brandName?: string;
  logoPath: string;
  journeyLabel: string | null;
  journey: OnboardingJourney | null;
  scene: OnboardingScene;
  setupStep: number;
  stageLabel?: string;
  darkSurface: boolean;
  progress: number; // 0..1
  showDevHandoff: boolean;
  onLogoClick: () => void;
  onChangeJourney: () => void;
  onOpenHandoff: () => void;
}

export function PersistentChrome({
  logoPath,
  journeyLabel,
  journey,
  scene,
  setupStep,
  stageLabel,
  darkSurface,
  progress,
  showDevHandoff,
  onLogoClick,
  onChangeJourney,
  onOpenHandoff,
}: PersistentChromeProps) {
  const textPrimary = darkSurface ? 'text-white' : 'text-[#111111]';
  const textMuted = darkSurface ? 'text-white/75' : 'text-[#525252]';
  const borderHairline = darkSurface ? 'border-white/15' : 'border-[#E5E5E3]/90';
  const surfaceBg = darkSurface ? 'bg-black/20 backdrop-blur-md' : 'bg-white/85 backdrop-blur-md';

  const sceneSummary =
    scene === 'entry'
      ? null
      : scene === 'welcome'
      ? 'Overview'
      : scene === 'auth'
      ? 'Account'
      : scene === 'referral'
      ? 'Referral'
      : scene === 'setup'
      ? stageLabel
        ? `Step ${setupStep + 1} of 4 · ${stageLabel}`
        : `Step ${setupStep + 1} of 4`
      : 'Complete';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 border-b ${borderHairline} ${surfaceBg}`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        {/* Zone 1: Brand mark */}
        <button
          type="button"
          onClick={onLogoClick}
          className="inline-flex items-center whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-offset-4"
          aria-label="Return to Baribaba onboarding start"
        >
          <BrandMark
            variant={darkSurface ? 'on-dark' : 'on-light'}
            size="sm"
            logoPath={logoPath}
          />
        </button>

        {/* Zone 2: Quiet unboxed journey context (zero pills) */}
        <div className="hidden md:flex items-center gap-3 text-[13px] min-w-0">
          {journey && journeyLabel && (
            <>
              <span className={`font-medium whitespace-nowrap ${textPrimary}`}>
                {journeyLabel}
              </span>
              {sceneSummary && (
                <>
                  <span className={textMuted} aria-hidden="true">
                    ·
                  </span>
                  <span className={`truncate ${textMuted}`}>{sceneSummary}</span>
                </>
              )}
            </>
          )}
        </div>

        {/* Zone 3: Minimal contextual actions */}
        <div className="flex items-center gap-4 shrink-0">
          {journey && scene !== 'entry' && (
            <button
              type="button"
              onClick={onChangeJourney}
              className={`inline-flex items-center gap-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-opacity hover:opacity-75 cursor-pointer ${textPrimary}`}
            >
              <ArrowLeftRight className="h-3.5 w-3.5 shrink-0" />
              <span>Change journey</span>
            </button>
          )}
          {showDevHandoff && (
            <button
              type="button"
              onClick={onOpenHandoff}
              className={`inline-flex items-center gap-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 px-3 py-1.5 border transition-colors cursor-pointer ${
                darkSurface
                  ? 'border-white/25 text-white hover:bg-white/10'
                  : 'border-[#E5E5E3] text-[#111111] hover:bg-[#F6F6F5]'
              }`}
              aria-label="Open developer handoff drawer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Handoff tools</span>
            </button>
          )}
        </div>
      </div>

      {/* Animated Baribaba red journey progress hairline */}
      <div
        className={`relative h-[2px] w-full overflow-hidden ${
          darkSurface ? 'bg-white/10' : 'bg-[#E5E5E3]/70'
        }`}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
        aria-label="Onboarding progress"
      >
        <motion.div
          className="h-full origin-left bg-[#E90B11]"
          initial={false}
          animate={{ scaleX: progress }}
          transition={{ duration: 0.55, ease: BARIBABA_EASE }}
        />
      </div>
    </header>
  );
}
