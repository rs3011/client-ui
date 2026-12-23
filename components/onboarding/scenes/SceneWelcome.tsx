'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { JourneyDefinition } from '../types';
import { BARIBABA_EASE } from '../config';

interface SceneWelcomeProps {
  journey: JourneyDefinition;
  onContinue: () => void;
  onBack: () => void;
}

export function SceneWelcome({ journey, onContinue, onBack }: SceneWelcomeProps) {
  const isOwner = journey.id === 'owner';
  const isBuilder = journey.id === 'builder';

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-end lg:justify-center px-5 pt-24 pb-10 sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-[1440px]">
        <div
          className={`grid grid-cols-1 gap-10 items-center lg:grid-cols-12 ${
            isOwner ? 'lg:text-left' : ''
          }`}
        >
          {/* Text block shifts position per journey for non-repetitive composition */}
          <motion.div
            className={`${
              isOwner
                ? 'lg:col-start-6 lg:col-span-7 order-2 lg:order-2'
                : isBuilder
                ? 'lg:col-span-6 order-2 lg:order-1'
                : 'lg:col-span-6 order-2 lg:order-1'
            }`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: BARIBABA_EASE }}
          >
            <div className="inline-flex items-center gap-2.5 text-[13px] font-medium text-[#525252]">
              <span className="font-mono-tabular text-[#E90B11]">{journey.index}</span>
              <span aria-hidden="true">/</span>
              <span className="text-[#111111]">{journey.label}</span>
              <span aria-hidden="true">·</span>
              <span>{journey.tagline}</span>
            </div>

            <h1 className="mt-4 font-display text-[clamp(2.35rem,4.8vw,4.1rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#111111] max-w-xl">
              {journey.welcomeHeadline}
            </h1>

            <p className="mt-5 max-w-md text-[16px] leading-[1.65] text-[#525252]">
              {journey.welcomeSupport}
            </p>

            {/* Unboxed stage roadmap */}
            <div className="mt-8 border-t border-[#E5E5E3] pt-5 max-w-lg">
              <p className="text-[12px] font-medium text-[#737373]">What we will set up together</p>
              <ol className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[14px]">
                {journey.stageNames.map((name, i) => (
                  <li key={name} className="flex items-baseline gap-2.5 text-[#111111]">
                    <span className="font-mono-tabular text-[12px] text-[#E90B11]">
                      0{i + 1}
                    </span>
                    <span>{name}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Clear primary + quiet secondary action */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onContinue}
                className="group inline-flex min-h-[48px] items-center gap-3 bg-[#E90B11] px-7 text-[15px] font-medium text-white transition-colors hover:bg-[#C5070C] cursor-pointer whitespace-nowrap"
              >
                <span>{journey.welcomeCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={onBack}
                className="inline-flex min-h-[48px] items-center gap-2 px-4 text-[14px] font-medium text-[#111111] hover:text-[#E90B11] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>All journeys</span>
              </button>
            </div>
          </motion.div>

          {/* Layered architectural inset vignette echoing real-world cut-out depth */}
          <motion.div
            className={`order-1 ${
              isOwner
                ? 'lg:col-start-1 lg:col-span-4 lg:order-1 hidden lg:block'
                : isBuilder
                ? 'lg:col-start-8 lg:col-span-4 lg:order-2 flex justify-start lg:justify-end'
                : 'lg:col-start-8 lg:col-span-4 lg:order-2 flex justify-start lg:justify-end'
            }`}
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: BARIBABA_EASE }}
          >
            {journey.detailImage && (
              <figure className="relative w-full max-w-[290px] sm:max-w-[320px] bg-white p-2.5 border border-[#E5E5E3]/90 shadow-[0_24px_50px_-24px_rgba(17,17,17,0.28)]">
                <div
                  className={`overflow-hidden ${
                    isBuilder ? 'aspect-[4/3]' : 'aspect-[3/4]'
                  }`}
                >
                  <img
                    src={journey.detailImage}
                    alt={journey.detailCaption}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between gap-3 px-0.5 text-[11px] text-[#525252]">
                  <span className="truncate">{journey.detailCaption}</span>
                  <span className="font-mono-tabular text-[#E90B11] shrink-0">
                    {journey.index}
                  </span>
                </figcaption>
              </figure>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
