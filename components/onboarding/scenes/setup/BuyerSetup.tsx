'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Home, KeyRound, Building, Pencil } from 'lucide-react';
import {
  BuyerOnboardingData,
  JourneyDefinition,
  OnboardingConfig,
} from '../../types';
import { BARIBABA_EASE } from '../../config';
import { SetupNavFooter } from './SetupNavFooter';

interface BuyerSetupProps {
  journey: JourneyDefinition;
  config: OnboardingConfig;
  step: number;
  data: BuyerOnboardingData;
  onUpdate: (patch: Partial<BuyerOnboardingData>) => void;
  onJumpToStep: (target: number) => void;
  onNext: () => void;
  onBack: () => void;
}

export function BuyerSetup({
  journey,
  config,
  step,
  data,
  onUpdate,
  onJumpToStep,
  onNext,
  onBack,
}: BuyerSetupProps) {
  const [error, setError] = useState<string | null>(null);

  const validateAndNext = () => {
    if (step === 0 && !data.intent) {
      setError('Select whether you are looking to buy, rent, or lease commercial space.');
      return;
    }
    if (step === 1 && !data.city) {
      setError('Choose a city to focus your search.');
      return;
    }
    if (step === 2 && !data.propertyType) {
      setError('Select a property type to continue.');
      return;
    }
    setError(null);
    onNext();
  };

  const toggleLocality = (loc: string) => {
    const exists = data.localities.includes(loc);
    onUpdate({
      localities: exists
        ? data.localities.filter((l) => l !== loc)
        : [...data.localities, loc],
    });
  };

  const addCustomLocality = () => {
    const trimmed = data.customLocality.trim();
    if (!trimmed) return;
    if (!data.localities.includes(trimmed)) {
      onUpdate({
        localities: [...data.localities, trimmed],
        customLocality: '',
      });
    } else {
      onUpdate({ customLocality: '' });
    }
  };

  const toggleAmenity = (amenity: string) => {
    const exists = data.amenities.includes(amenity);
    onUpdate({
      amenities: exists
        ? data.amenities.filter((a) => a !== amenity)
        : [...data.amenities, amenity],
    });
  };

  // STEP 0 — Left-aligned editorial open surface over sunlit living room
  if (step === 0) {
    const activeIntent = data.intent || 'buy';
    const budgetChoices = config.buyerBudgets[activeIntent];
    const intents = [
      { id: 'buy' as const, label: 'Buy a home', desc: 'Resale & new residential launches', icon: Home },
      { id: 'rent' as const, label: 'Rent a residence', desc: 'Verified flats, villas & studios', icon: KeyRound },
      { id: 'commercial' as const, label: 'Commercial space', desc: 'Offices, retail & investments', icon: Building },
    ];
    const timelines = ['Immediately', 'Within 3–6 months', '6–12 months', 'Just exploring'];

    return (
      <div className="flex min-h-screen w-full items-center px-5 pt-24 pb-10 sm:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-[1440px]">
          <motion.div
            key="buyer-step-0"
            className="max-w-2xl bg-white/95 backdrop-blur-md border border-[#E5E5E3] p-6 sm:p-9 shadow-[0_28px_60px_-34px_rgba(17,17,17,0.3)]"
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: BARIBABA_EASE }}
          >
            <p className="font-mono-tabular text-[12px] text-[#737373]">
              01 / 04 · {journey.stageNames[0]}
            </p>
            <h1 className="mt-2 font-display text-[26px] sm:text-[32px] font-semibold tracking-[-0.03em] text-[#111111]">
              What are you looking for?
            </h1>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {intents.map((item) => {
                const Icon = item.icon;
                const selected = data.intent === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      const nextBudget = config.buyerBudgets[item.id][1];
                      onUpdate({ intent: item.id, budgetRange: nextBudget });
                      setError(null);
                    }}
                    className={`flex flex-col items-start border p-4 text-left transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#E90B11] bg-[#FFF1F1]'
                        : 'border-[#E5E5E3] bg-white hover:border-[#111111]'
                    }`}
                  >
                    <Icon className={`h-5 w-5 ${selected ? 'text-[#E90B11]' : 'text-[#111111]'}`} />
                    <span className="mt-3 text-[14px] font-semibold text-[#111111]">{item.label}</span>
                    <span className="mt-1 text-[12px] leading-snug text-[#525252]">{item.desc}</span>
                  </button>
                );
              })}
            </div>

            {/* Budget range selector */}
            <div className="mt-6">
              <p className="text-[13px] font-medium text-[#111111]">Target budget range</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {budgetChoices.map((b) => {
                  const selected = data.budgetRange === b;
                  return (
                    <button
                      key={b}
                      type="button"
                      onClick={() => onUpdate({ budgetRange: b })}
                      className={`min-h-[38px] px-3.5 font-mono-tabular text-[12px] border transition-colors cursor-pointer whitespace-nowrap ${
                        selected
                          ? 'border-[#111111] bg-[#111111] text-white'
                          : 'border-[#E5E5E3] bg-white text-[#111111] hover:border-[#111111]'
                      }`}
                    >
                      {b}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Timeline */}
            <div className="mt-6">
              <p className="text-[13px] font-medium text-[#111111]">Preferred timeline</p>
              <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-4 gap-2">
                {timelines.map((t) => {
                  const selected = data.timeline === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => onUpdate({ timeline: t })}
                      className={`min-h-[40px] px-3 text-[13px] border transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#E90B11] bg-[#FFF1F1] font-medium text-[#111111]'
                          : 'border-[#E5E5E3] bg-white text-[#525252] hover:text-[#111111]'
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>

            {error && <p className="mt-4 text-[13px] text-[#E90B11]">{error}</p>}
            <SetupNavFooter
              step={0}
              totalSteps={4}
              stageNames={journey.stageNames}
              onBack={onBack}
              onContinue={validateAndNext}
            />
          </motion.div>
        </div>
      </div>
    );
  }

  // STEP 1 — Wide bottom control tray anchored low so sunlit courtyard & contour lines breathe above
  if (step === 1) {
    const cityLocalities = config.localitiesByCity[data.city] || [];
    return (
      <div className="flex min-h-screen w-full items-end px-5 pt-24 pb-8 sm:px-8 sm:pb-12 lg:px-12">
        <div className="mx-auto w-full max-w-[1440px]">
          <motion.div
            key="buyer-step-1"
            className="w-full max-w-4xl bg-white border border-[#E5E5E3] p-6 sm:p-8 shadow-[0_28px_60px_-24px_rgba(0,0,0,0.45)]"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: BARIBABA_EASE }}
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <p className="font-mono-tabular text-[12px] text-[#737373]">
                  02 / 04 · {journey.stageNames[1]}
                </p>
                <h1 className="mt-1 font-display text-[25px] sm:text-[30px] font-semibold tracking-[-0.03em] text-[#111111]">
                  Where are you looking?
                </h1>
              </div>
              <p className="text-[13px] text-[#525252]">
                Selected: <span className="font-medium text-[#111111]">{data.city}</span>
                {data.localities.length > 0 ? ` · ${data.localities.length} localities` : ''}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="text-[13px] font-medium text-[#111111]">City</p>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {config.cities.map((c) => {
                    const selected = data.city === c;
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => onUpdate({ city: c, localities: [] })}
                        className={`min-h-[42px] px-3 text-left text-[13px] border transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#111111] bg-[#111111] text-white font-medium'
                            : 'border-[#E5E5E3] bg-white text-[#111111] hover:border-[#111111]'
                        }`}
                      >
                        {c}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="md:col-span-7">
                <p className="text-[13px] font-medium text-[#111111]">
                  Preferred localities in {data.city}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {cityLocalities.map((loc) => {
                    const selected = data.localities.includes(loc);
                    return (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => toggleLocality(loc)}
                        className={`inline-flex min-h-[38px] items-center gap-1.5 px-3 text-[13px] border transition-colors cursor-pointer whitespace-nowrap ${
                          selected
                            ? 'border-[#E90B11] bg-[#FFF1F1] text-[#111111] font-medium'
                            : 'border-[#E5E5E3] bg-white text-[#525252] hover:border-[#111111] hover:text-[#111111]'
                        }`}
                      >
                        {selected && <Check className="h-3.5 w-3.5 text-[#E90B11]" />}
                        <span>{loc}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Add custom locality */}
                <div className="mt-3 flex gap-2">
                  <input
                    type="text"
                    value={data.customLocality}
                    onChange={(e) => onUpdate({ customLocality: e.target.value })}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addCustomLocality();
                      }
                    }}
                    placeholder="Add another locality or landmark"
                    className="h-10 flex-1 border border-[#E5E5E3] px-3 text-[13px] text-[#111111] placeholder:text-[#A3A3A3] focus:border-[#111111] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={addCustomLocality}
                    className="h-10 border border-[#111111] px-4 text-[13px] font-medium text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Add
                  </button>
                </div>

                <div className="mt-3">
                  <input
                    type="text"
                    value={data.commuteNote}
                    onChange={(e) => onUpdate({ commuteNote: e.target.value })}
                    placeholder="Optional commute note (e.g. near Purple Line metro or IT corridor)"
                    className="h-10 w-full border border-[#E5E5E3] px-3 text-[13px] text-[#111111] placeholder:text-[#A3A3A3] focus:border-[#111111] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {error && <p className="mt-4 text-[13px] text-[#E90B11]">{error}</p>}
            <SetupNavFooter
              step={1}
              totalSteps={4}
              stageNames={journey.stageNames}
              onBack={onBack}
              onContinue={validateAndNext}
            />
          </motion.div>
        </div>
      </div>
    );
  }

  // STEP 2 — Offset right floating architectural sheet over zoomed balcony interior
  if (step === 2) {
    const furnishings = ['Unfurnished', 'Semi-furnished', 'Fully furnished', 'Any'];
    return (
      <div className="flex min-h-screen w-full items-center justify-end px-5 pt-24 pb-10 sm:px-8 lg:px-12">
        <div className="mx-auto flex w-full max-w-[1440px] justify-end">
          <motion.div
            key="buyer-step-2"
            className="w-full max-w-xl bg-white/95 backdrop-blur-md border border-[#E5E5E3] p-6 sm:p-9 shadow-[0_28px_60px_-30px_rgba(17,17,17,0.3)]"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: BARIBABA_EASE }}
          >
            <p className="font-mono-tabular text-[12px] text-[#737373]">
              03 / 04 · {journey.stageNames[2]}
            </p>
            <h1 className="mt-2 font-display text-[26px] sm:text-[31px] font-semibold tracking-[-0.03em] text-[#111111]">
              Shape your ideal home
            </h1>

            <div className="mt-6">
              <p className="text-[13px] font-medium text-[#111111]">Property type</p>
              <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-3 gap-2">
                {config.buyerPropertyTypes.map((type) => {
                  const selected = data.propertyType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => onUpdate({ propertyType: type })}
                      className={`min-h-[42px] px-3 text-[13px] border transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#E90B11] bg-[#FFF1F1] font-medium text-[#111111]'
                          : 'border-[#E5E5E3] bg-white text-[#525252] hover:text-[#111111]'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            {data.propertyType !== 'Residential Plot' &&
              data.propertyType !== 'Office / Retail Space' && (
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <p className="text-[13px] font-medium text-[#111111]">Configuration</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {config.buyerBhkOptions.map((bhk) => {
                        const selected = data.bhk === bhk;
                        return (
                          <button
                            key={bhk}
                            type="button"
                            onClick={() => onUpdate({ bhk })}
                            className={`h-9 px-3 font-mono-tabular text-[12px] border transition-colors cursor-pointer ${
                              selected
                                ? 'border-[#111111] bg-[#111111] text-white'
                                : 'border-[#E5E5E3] bg-white text-[#111111] hover:border-[#111111]'
                            }`}
                          >
                            {bhk}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="text-[13px] font-medium text-[#111111]">Furnishing</p>
                    <div className="mt-2 grid grid-cols-2 gap-1.5">
                      {furnishings.map((f) => {
                        const selected = data.furnishing === f;
                        return (
                          <button
                            key={f}
                            type="button"
                            onClick={() => onUpdate({ furnishing: f })}
                            className={`h-9 px-2.5 text-[12px] border transition-colors cursor-pointer whitespace-nowrap ${
                              selected
                                ? 'border-[#111111] bg-[#111111] text-white'
                                : 'border-[#E5E5E3] bg-white text-[#525252] hover:text-[#111111]'
                            }`}
                          >
                            {f}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

            <div className="mt-5">
              <p className="text-[13px] font-medium text-[#111111]">Must-have amenities</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {config.buyerAmenities.map((item) => {
                  const selected = data.amenities.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleAmenity(item)}
                      className={`inline-flex h-9 items-center gap-1.5 px-3 text-[12px] border transition-colors cursor-pointer whitespace-nowrap ${
                        selected
                          ? 'border-[#E90B11] bg-[#FFF1F1] text-[#111111] font-medium'
                          : 'border-[#E5E5E3] bg-white text-[#525252] hover:border-[#111111]'
                      }`}
                    >
                      {selected && <Check className="h-3 w-3 text-[#E90B11]" />}
                      <span>{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {error && <p className="mt-4 text-[13px] text-[#E90B11]">{error}</p>}
            <SetupNavFooter
              step={2}
              totalSteps={4}
              stageNames={journey.stageNames}
              onBack={onBack}
              onContinue={validateAndNext}
            />
          </motion.div>
        </div>
      </div>
    );
  }

  // STEP 3 — Centered editorial preference review over doorway keys backdrop
  const summaryRows = [
    { label: 'Intent & timeline', value: `${data.intent ? data.intent.toUpperCase() : '—'} · ${data.timeline}`, step: 0 },
    { label: 'Budget target', value: data.budgetRange || 'Flexible', step: 0 },
    { label: 'Location', value: `${data.city}${data.localities.length ? ` · ${data.localities.join(', ')}` : ''}`, step: 1 },
    { label: 'Home profile', value: `${data.bhk} ${data.propertyType} · ${data.furnishing}`, step: 2 },
    { label: 'Priorities', value: data.amenities.length ? data.amenities.join(', ') : 'No strict filter', step: 2 },
  ];

  return (
    <div className="flex min-h-screen w-full items-center justify-center px-5 pt-24 pb-10 sm:px-8 lg:px-12">
      <motion.div
        key="buyer-step-3"
        className="w-full max-w-2xl bg-white border border-[#E5E5E3] p-6 sm:p-9 shadow-[0_32px_70px_-30px_rgba(0,0,0,0.5)]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: BARIBABA_EASE }}
      >
        <p className="font-mono-tabular text-[12px] text-[#737373]">
          04 / 04 · {journey.stageNames[3]}
        </p>
        <h1 className="mt-2 font-display text-[26px] sm:text-[32px] font-semibold tracking-[-0.03em] text-[#111111]">
          Review your discovery brief
        </h1>
        <p className="mt-1.5 text-[14px] text-[#525252]">
          You can adjust any preference now or refine it anytime inside your Baribaba workspace.
        </p>

        <dl className="mt-6 divide-y divide-[#E5E5E3] border-y border-[#E5E5E3]">
          {summaryRows.map((row) => (
            <div key={row.label} className="flex items-start justify-between gap-4 py-3.5">
              <div>
                <dt className="text-[12px] text-[#737373]">{row.label}</dt>
                <dd className="mt-0.5 text-[14px] font-medium text-[#111111]">{row.value}</dd>
              </div>
              <button
                type="button"
                onClick={() => onJumpToStep(row.step)}
                className="inline-flex shrink-0 items-center gap-1 text-[12px] font-medium text-[#525252] hover:text-[#E90B11] transition-colors cursor-pointer pt-1"
              >
                <Pencil className="h-3 w-3" />
                <span>Edit</span>
              </button>
            </div>
          ))}
        </dl>

        {/* Alert cadence */}
        <div className="mt-6">
          <p className="text-[13px] font-medium text-[#111111]">New listing alerts</p>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {(['instant', 'daily', 'weekly'] as const).map((freq) => {
              const selected = data.alertFrequency === freq;
              return (
                <button
                  key={freq}
                  type="button"
                  onClick={() => onUpdate({ alertFrequency: freq })}
                  className={`min-h-[40px] capitalize text-[13px] border transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#111111] bg-[#111111] text-white font-medium'
                      : 'border-[#E5E5E3] bg-white text-[#525252] hover:text-[#111111]'
                  }`}
                >
                  {freq === 'instant' ? 'Instant alerts' : freq === 'daily' ? 'Daily digest' : 'Weekly summary'}
                </button>
              );
            })}
          </div>
        </div>

        <SetupNavFooter
          step={3}
          totalSteps={4}
          stageNames={journey.stageNames}
          continueLabel="Enter discovery workspace"
          onBack={onBack}
          onContinue={validateAndNext}
        />
      </motion.div>
    </div>
  );
}
