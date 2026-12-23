'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { JourneyDefinition, OnboardingConfig, OnboardingJourney } from '../types';
import { BARIBABA_EASE } from '../config';

interface SceneEntryProps {
  config: OnboardingConfig;
  onSelectJourney: (journey: OnboardingJourney) => void;
}

export function SceneEntry({ config, onSelectJourney }: SceneEntryProps) {
  const [hovered, setHovered] = useState<OnboardingJourney | null>(null);
  const journeys: JourneyDefinition[] = [
    config.journeys.buyer,
    config.journeys.owner,
    config.journeys.builder,
  ];

  // Asymmetric portal geometry: staggered heights, varied crops, zero uniform card grid
  const portalLayout: Record<
    OnboardingJourney,
    { colClass: string; heightClass: string; imgPos: string }
  > = {
    buyer: {
      colClass: 'lg:col-span-5 lg:mt-0',
      heightClass: 'h-[300px] sm:h-[360px] lg:h-[440px]',
      imgPos: '58% 48%',
    },
    owner: {
      colClass: 'lg:col-span-4 lg:mt-14',
      heightClass: 'h-[280px] sm:h-[330px] lg:h-[384px]',
      imgPos: '46% 52%',
    },
    builder: {
      colClass: 'lg:col-span-3 lg:-mt-8',
      heightClass: 'h-[290px] sm:h-[350px] lg:h-[472px]',
      imgPos: '82% 45%',
    },
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-white">
      {/* Subtle architectural courtyard wash behind header + left upper margin */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[56vh] overflow-hidden opacity-[0.22]">
        <img
          src={config.entryHeroImage}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[65%_42%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/75 to-white" />
      </div>

      {/* Subtle architectural vertical reference guides */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px] border-x border-[#E5E5E3]/45"
      />

      <main className="relative z-10 mx-auto flex min-h-screen max-w-[1440px] flex-col justify-between px-5 pt-24 pb-12 sm:px-8 lg:px-12 lg:pt-28 lg:pb-14">
        {/* Editorial headline block anchored in clean negative space */}
        <motion.div
          className="max-w-3xl"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: BARIBABA_EASE }}
        >
          <p className="text-[13px] font-medium tracking-[0.02em] text-[#525252]">
            Baribaba Property Marketplace · Choose your journey
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.25rem,4.6vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#111111]">
            {config.entryHeadline}
          </h1>
          <p className="mt-4 max-w-xl text-[15px] sm:text-[16px] leading-[1.6] text-[#525252]">
            {config.entrySubheading}
          </p>
        </motion.div>

        {/* Three asymmetric image-led architectural entry portals */}
        <div
          className="mt-10 lg:mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7 items-end"
          role="list"
          aria-label="Onboarding journeys"
        >
          {journeys.map((journey, idx) => {
            const layout = portalLayout[journey.id];
            const isHovered = hovered === journey.id;
            const anotherHovered = hovered !== null && !isHovered;

            return (
              <motion.div
                key={journey.id}
                role="listitem"
                className={layout.colClass}
                initial={{ opacity: 0, y: 28 }}
                animate={{
                  opacity: anotherHovered ? 0.58 : 1,
                  y: isHovered ? -6 : 0,
                }}
                transition={{
                  duration: 0.55,
                  delay: hovered ? 0 : 0.1 + idx * 0.08,
                  ease: BARIBABA_EASE,
                }}
              >
                <button
                  type="button"
                  onClick={() => onSelectJourney(journey.id)}
                  onMouseEnter={() => setHovered(journey.id)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(journey.id)}
                  onBlur={() => setHovered(null)}
                  className="group relative block w-full overflow-hidden text-left bg-[#111111] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E90B11] focus-visible:outline-offset-4"
                >
                  <motion.div
                    layoutId={`journey-image-${journey.id}`}
                    className={`relative w-full overflow-hidden ${layout.heightClass}`}
                  >
                    <motion.img
                      src={journey.heroImage}
                      alt={`${journey.label} — ${journey.tagline}`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                      style={{ objectPosition: layout.imgPos }}
                      animate={{
                        scale: isHovered ? 1.065 : 1.0,
                      }}
                      transition={{ duration: 0.7, ease: BARIBABA_EASE }}
                    />
                    {/* Calibrated dark bottom scrim for guaranteed WCAG contrast */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/88 via-[#0B0B0B]/30 to-transparent transition-opacity duration-300 group-hover:from-[#0B0B0B]/92" />

                    {/* Top thin red selection hairline appearing on hover/focus */}
                    <motion.div
                      className="absolute inset-x-0 top-0 h-[3px] bg-[#E90B11] origin-left"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isHovered ? 1 : 0 }}
                      transition={{ duration: 0.35, ease: BARIBABA_EASE }}
                    />

                    {/* Minimal editorial index text */}
                    <div className="absolute left-5 top-5 right-5 flex items-center justify-between text-white/85">
                      <span className="font-mono-tabular text-[12px] tracking-[0.04em]">
                        {journey.index}
                      </span>
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center border border-white/30 bg-black/25 backdrop-blur-xs transition-colors duration-200 ${
                          isHovered ? 'bg-[#E90B11] border-[#E90B11] text-white' : 'text-white'
                        }`}
                      >
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    {/* Foreground copy anchored cleanly inside bottom negative space */}
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <p className="text-[12px] font-medium tracking-[0.01em] text-white/80">
                        {journey.tagline}
                      </p>
                      <h2 className="mt-1 font-display text-[22px] sm:text-[25px] font-semibold leading-tight tracking-[-0.02em] text-white">
                        {journey.label}
                      </h2>
                      <p
                        className={`mt-2 text-[13px] leading-[1.5] text-white/85 transition-all duration-300 ${
                          isHovered ? 'opacity-100 translate-y-0' : 'opacity-85 lg:opacity-75'
                        }`}
                      >
                        {journey.entrySummary}
                      </p>
                    </div>
                  </motion.div>
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Quiet architectural footer note */}
        <div className="mt-10 flex flex-col gap-2 border-t border-[#E5E5E3] pt-5 text-[12px] text-[#737373] sm:flex-row sm:items-center sm:justify-between">
          <span>Residential & commercial onboarding template · India</span>
          <span>Keyboard ready · Reduced-motion compatible</span>
        </div>
      </main>
    </div>
  );
}
