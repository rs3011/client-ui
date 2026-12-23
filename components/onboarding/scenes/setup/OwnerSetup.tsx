'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, ShieldCheck, UserCheck } from 'lucide-react';
import {
  JourneyDefinition,
  OnboardingConfig,
  OwnerOnboardingData,
} from '../../types';
import { BARIBABA_EASE } from '../../config';
import { SetupNavFooter } from './SetupNavFooter';

interface OwnerSetupProps {
  journey: JourneyDefinition;
  config: OnboardingConfig;
  step: number;
  data: OwnerOnboardingData;
  onUpdate: (patch: Partial<OwnerOnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function OwnerSetup({
  journey,
  config,
  step,
  data,
  onUpdate,
  onNext,
  onBack,
}: OwnerSetupProps) {
  const [error, setError] = useState<string | null>(null);

  const validateAndNext = () => {
    if (step === 0 && !data.roleType) {
      setError('Select the role that best describes your ownership.');
      return;
    }
    if (step === 1 && !data.locality.trim()) {
      setError('Enter the locality or neighbourhood of your property.');
      return;
    }
    if (step === 2 && !data.displayName.trim()) {
      setError('Enter how your public publisher name should appear.');
      return;
    }
    if (step === 3 && !data.accuracyConfirmed) {
      setError('Please confirm ownership accuracy before completing setup.');
      return;
    }
    setError(null);
    onNext();
  };

  // STEP 0 — Wide bottom band over golden-hour villa facade
  if (step === 0) {
    const roles = [
      {
        id: 'individual' as const,
        title: 'Individual Owner',
        desc: 'Sole legal owner listing a personal residence or investment.',
      },
      {
        id: 'co-owner' as const,
        title: 'Family Co-Owner',
        desc: 'Jointly held property represented on behalf of family members.',
      },
      {
        id: 'poa' as const,
        title: 'Power of Attorney',
        desc: 'Authorized signatory managing sale or leasing documentation.',
      },
      {
        id: 'nri' as const,
        title: 'NRI Owner',
        desc: 'Overseas owner seeking verified tenant or buyer management.',
      },
    ];

    return (
      <div className="flex min-h-screen w-full items-end px-5 pt-24 pb-8 sm:px-8 sm:pb-12 lg:px-12">
        <div className="mx-auto w-full max-w-[1440px]">
          <motion.div
            key="owner-step-0"
            className="w-full max-w-4xl bg-white border border-[#E5E5E3] p-6 sm:p-8 shadow-[0_28px_60px_-24px_rgba(0,0,0,0.45)]"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: BARIBABA_EASE }}
          >
            <p className="font-mono-tabular text-[12px] text-[#737373]">
              01 / 04 · {journey.stageNames[0]}
            </p>
            <h1 className="mt-1.5 font-display text-[25px] sm:text-[31px] font-semibold tracking-[-0.03em] text-[#111111]">
              What best describes your ownership role?
            </h1>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {roles.map((r) => {
                const selected = data.roleType === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      onUpdate({ roleType: r.id });
                      setError(null);
                    }}
                    className={`flex flex-col items-start border p-4 text-left transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#E90B11] bg-[#FFF1F1]'
                        : 'border-[#E5E5E3] bg-white hover:border-[#111111]'
                    }`}
                  >
                    <UserCheck className={`h-4 w-4 ${selected ? 'text-[#E90B11]' : 'text-[#111111]'}`} />
                    <span className="mt-3 text-[14px] font-semibold text-[#111111]">{r.title}</span>
                    <span className="mt-1 text-[12px] leading-snug text-[#525252]">{r.desc}</span>
                  </button>
                );
              })}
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

  // STEP 1 — Left architectural plinth with property snapshot fields
  if (step === 1) {
    return (
      <div className="flex min-h-screen w-full items-center px-5 pt-24 pb-10 sm:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-[1440px]">
          <motion.div
            key="owner-step-1"
            className="w-full max-w-2xl bg-white/95 backdrop-blur-md border border-[#E5E5E3] p-6 sm:p-9 shadow-[0_28px_60px_-34px_rgba(17,17,17,0.3)]"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: BARIBABA_EASE }}
          >
            <p className="font-mono-tabular text-[12px] text-[#737373]">
              02 / 04 · {journey.stageNames[1]}
            </p>
            <h1 className="mt-2 font-display text-[26px] sm:text-[31px] font-semibold tracking-[-0.03em] text-[#111111]">
              Tell us about your property
            </h1>

            {/* Intent switch */}
            <div className="mt-5">
              <p className="text-[13px] font-medium text-[#111111]">Listing purpose</p>
              <div className="mt-2 inline-flex border border-[#E5E5E3] bg-[#F6F6F5] p-1">
                {(
                  [
                    { id: 'sale', label: 'For sale' },
                    { id: 'rent', label: 'For rent' },
                    { id: 'pg', label: 'PG / Co-living' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onUpdate({ listingIntent: item.id })}
                    className={`px-4 py-1.5 text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      data.listingIntent === item.id
                        ? 'bg-white text-[#111111] shadow-xs'
                        : 'text-[#525252] hover:text-[#111111]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="owner-category" className="block text-[13px] font-medium text-[#111111]">
                  Property category
                </label>
                <select
                  id="owner-category"
                  value={data.propertyCategory}
                  onChange={(e) => onUpdate({ propertyCategory: e.target.value })}
                  className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3 text-[14px] text-[#111111] focus:border-[#111111] focus:outline-none"
                >
                  {config.ownerPropertyCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="owner-city" className="block text-[13px] font-medium text-[#111111]">
                  City
                </label>
                <select
                  id="owner-city"
                  value={data.city}
                  onChange={(e) => onUpdate({ city: e.target.value })}
                  className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3 text-[14px] text-[#111111] focus:border-[#111111] focus:outline-none"
                >
                  {config.cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="owner-locality" className="block text-[13px] font-medium text-[#111111]">
                  Locality / neighbourhood
                </label>
                <input
                  id="owner-locality"
                  type="text"
                  value={data.locality}
                  onChange={(e) => {
                    onUpdate({ locality: e.target.value });
                    setError(null);
                  }}
                  placeholder="e.g. Bandra West, Powai, Indiranagar"
                  className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3.5 text-[14px] text-[#111111] placeholder:text-[#A3A3A3] focus:border-[#111111] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="owner-bhk" className="block text-[13px] font-medium text-[#111111]">
                  Configuration
                </label>
                <select
                  id="owner-bhk"
                  value={data.bhk}
                  onChange={(e) => onUpdate({ bhk: e.target.value })}
                  className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3 text-[14px] text-[#111111] focus:border-[#111111] focus:outline-none"
                >
                  {config.buyerBhkOptions.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="owner-area" className="block text-[13px] font-medium text-[#111111]">
                  Carpet area (sq.ft.)
                </label>
                <input
                  id="owner-area"
                  type="text"
                  inputMode="numeric"
                  value={data.areaSqft}
                  onChange={(e) =>
                    onUpdate({ areaSqft: e.target.value.replace(/\D/g, '') })
                  }
                  placeholder="1150"
                  className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3.5 font-mono-tabular text-[14px] text-[#111111] focus:border-[#111111] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="owner-price" className="block text-[13px] font-medium text-[#111111]">
                  {data.listingIntent === 'sale' ? 'Expected sale price' : 'Expected monthly rent'}
                </label>
                <input
                  id="owner-price"
                  type="text"
                  value={data.expectedPrice}
                  onChange={(e) => onUpdate({ expectedPrice: e.target.value })}
                  placeholder={data.listingIntent === 'sale' ? 'e.g. ₹1.45 Cr' : 'e.g. ₹68,000 / month'}
                  className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3.5 font-mono-tabular text-[14px] text-[#111111] placeholder:font-sans placeholder:text-[#A3A3A3] focus:border-[#111111] focus:outline-none"
                />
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

  // STEP 2 — Split-depth composition pairing publisher inputs with live emerging listing preview frame
  if (step === 2) {
    const windows = [
      'Weekends, 10:00 AM – 5:00 PM',
      'Weekday evenings, 5:30 PM – 8:00 PM',
      'Flexible with prior notice',
    ];

    return (
      <div className="flex min-h-screen w-full items-center px-5 pt-24 pb-10 sm:px-8 lg:px-12">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          {/* Emerging live listing frame preview */}
          <motion.div
            className="lg:col-span-5 order-1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: BARIBABA_EASE }}
          >
            <div className="max-w-sm bg-white border border-[#E5E5E3] p-3 shadow-[0_28px_60px_-28px_rgba(17,17,17,0.35)]">
              <div className="aspect-[16/10] overflow-hidden bg-[#F6F6F5]">
                <img
                  src={journey.heroImage}
                  alt="Listing preview facade"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="px-1.5 pt-4 pb-2">
                <p className="text-[11px] font-medium text-[#737373]">
                  Live listing preview · Draft frame
                </p>
                <p className="mt-1 font-display text-[19px] font-semibold tracking-[-0.02em] text-[#111111]">
                  {data.bhk} {data.propertyCategory}
                </p>
                <p className="mt-1 inline-flex items-center gap-1 text-[13px] text-[#525252]">
                  <MapPin className="h-3.5 w-3.5 text-[#E90B11]" />
                  <span>{data.locality || 'Your locality'}, {data.city}</span>
                </p>
                <p className="mt-3 border-t border-[#E5E5E3] pt-3 font-mono-tabular text-[14px] font-medium text-[#111111]">
                  {data.expectedPrice || 'Price on request'}
                  <span className="text-[#737373] font-normal"> · {data.areaSqft || '—'} sq.ft.</span>
                </p>
                <p className="mt-2 text-[12px] text-[#525252]">
                  Listed by <span className="font-medium text-[#111111]">{data.displayName || 'Your publisher name'}</span>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Publisher identity inputs */}
          <motion.div
            key="owner-step-2"
            className="lg:col-start-6 lg:col-span-7 order-2 w-full max-w-xl bg-white/95 backdrop-blur-md border border-[#E5E5E3] p-6 sm:p-9 shadow-[0_28px_60px_-34px_rgba(17,17,17,0.3)]"
            initial={{ opacity: 0, x: 22 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: BARIBABA_EASE }}
          >
            <p className="font-mono-tabular text-[12px] text-[#737373]">
              03 / 04 · {journey.stageNames[2]}
            </p>
            <h1 className="mt-2 font-display text-[26px] sm:text-[31px] font-semibold tracking-[-0.03em] text-[#111111]">
              How should your identity appear?
            </h1>

            <div className="mt-6 space-y-4">
              <div>
                <label htmlFor="owner-display-name" className="block text-[13px] font-medium text-[#111111]">
                  Public publisher name
                </label>
                <input
                  id="owner-display-name"
                  type="text"
                  value={data.displayName}
                  onChange={(e) => {
                    onUpdate({ displayName: e.target.value });
                    setError(null);
                  }}
                  placeholder="e.g. Rajeshwar Kulkarni"
                  className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3.5 text-[14px] text-[#111111] placeholder:text-[#A3A3A3] focus:border-[#111111] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="owner-headline" className="block text-[13px] font-medium text-[#111111]">
                  Short listing headline (optional)
                </label>
                <input
                  id="owner-headline"
                  type="text"
                  value={data.headline}
                  onChange={(e) => onUpdate({ headline: e.target.value })}
                  placeholder="e.g. Sunlit corner unit overlooking park greenery"
                  className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3.5 text-[14px] text-[#111111] placeholder:text-[#A3A3A3] focus:border-[#111111] focus:outline-none"
                />
              </div>

              <div>
                <p className="text-[13px] font-medium text-[#111111]">Preferred viewing schedule</p>
                <div className="mt-2 space-y-2">
                  {windows.map((w) => {
                    const selected = data.viewingWindow === w;
                    return (
                      <button
                        key={w}
                        type="button"
                        onClick={() => onUpdate({ viewingWindow: w })}
                        className={`flex w-full items-center justify-between border px-4 py-2.5 text-left text-[13px] transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#E90B11] bg-[#FFF1F1] font-medium text-[#111111]'
                            : 'border-[#E5E5E3] bg-white text-[#525252] hover:text-[#111111]'
                        }`}
                      >
                        <span>{w}</span>
                        <span
                          className={`h-2 w-2 rounded-full ${
                            selected ? 'bg-[#E90B11]' : 'bg-[#E5E5E3]'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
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

  // STEP 3 — Centered high-contrast consent & visibility sheet
  return (
    <div className="flex min-h-screen w-full items-center justify-center px-5 pt-24 pb-10 sm:px-8 lg:px-12">
      <motion.div
        key="owner-step-3"
        className="w-full max-w-2xl bg-white border border-[#E5E5E3] p-6 sm:p-9 shadow-[0_32px_70px_-30px_rgba(0,0,0,0.5)]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: BARIBABA_EASE }}
      >
        <div className="flex items-center gap-2 text-[12px] font-medium text-[#737373]">
          <ShieldCheck className="h-4 w-4 text-[#E90B11]" />
          <span className="font-mono-tabular">04 / 04 · {journey.stageNames[3]}</span>
        </div>
        <h1 className="mt-2 font-display text-[26px] sm:text-[32px] font-semibold tracking-[-0.03em] text-[#111111]">
          Control how people reach you
        </h1>
        <p className="mt-1.5 text-[14px] text-[#525252]">
          Clear privacy preferences keep spam out and direct serious inquiries to you.
        </p>

        <div className="mt-6 divide-y divide-[#E5E5E3] border-y border-[#E5E5E3]">
          {[
            {
              key: 'showPhoneToVerified' as const,
              title: 'Show phone number to verified seekers only',
              desc: 'Only signed-in users with verified mobile numbers can reveal your contact.',
            },
            {
              key: 'allowWhatsApp' as const,
              title: 'Allow WhatsApp viewing inquiries',
              desc: 'Receive structured visit requests directly on your registered WhatsApp number.',
            },
            {
              key: 'allowBrokers' as const,
              title: 'Open to inquiries from brokers & agents',
              desc: 'Leave unchecked to keep your listing strictly direct-to-seeker.',
            },
          ].map((item) => (
            <label
              key={item.key}
              className="flex items-start justify-between gap-4 py-4 cursor-pointer"
            >
              <div>
                <p className="text-[14px] font-medium text-[#111111]">{item.title}</p>
                <p className="mt-0.5 text-[13px] text-[#525252]">{item.desc}</p>
              </div>
              <input
                type="checkbox"
                checked={data[item.key]}
                onChange={(e) => onUpdate({ [item.key]: e.target.checked })}
                className="mt-1 h-4 w-4 accent-[#E90B11] shrink-0"
              />
            </label>
          ))}
        </div>

        <label className="mt-5 flex items-start gap-2.5 bg-[#F6F6F5] p-4 border border-[#E5E5E3] text-[13px] leading-snug text-[#111111] cursor-pointer">
          <input
            type="checkbox"
            checked={data.accuracyConfirmed}
            onChange={(e) => {
              onUpdate({ accuracyConfirmed: e.target.checked });
              setError(null);
            }}
            className="mt-0.5 h-4 w-4 accent-[#E90B11] shrink-0"
          />
          <span>
            I confirm I am authorized to represent this property and will provide accurate details before publishing on Baribaba.
          </span>
        </label>

        {error && <p className="mt-3 text-[13px] text-[#E90B11]">{error}</p>}
        <SetupNavFooter
          step={3}
          totalSteps={4}
          stageNames={journey.stageNames}
          continueLabel="Enter listing studio"
          onBack={onBack}
          onContinue={validateAndNext}
        />
      </motion.div>
    </div>
  );
}
