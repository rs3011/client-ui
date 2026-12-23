'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Building2, FileCheck2, Layers3 } from 'lucide-react';
import {
  BuilderOnboardingData,
  JourneyDefinition,
  OnboardingConfig,
} from '../../types';
import { BARIBABA_EASE } from '../../config';
import { SetupNavFooter } from './SetupNavFooter';

interface BuilderSetupProps {
  journey: JourneyDefinition;
  config: OnboardingConfig;
  step: number;
  data: BuilderOnboardingData;
  onUpdate: (patch: Partial<BuilderOnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function BuilderSetup({
  journey,
  config,
  step,
  data,
  onUpdate,
  onNext,
  onBack,
}: BuilderSetupProps) {
  const [error, setError] = useState<string | null>(null);

  const validateAndNext = () => {
    if (step === 0 && !data.brandName.trim()) {
      setError('Enter your developer brand or company name.');
      return;
    }
    if (step === 1 && !data.flagshipProject.trim()) {
      setError('Enter at least one flagship or upcoming project name.');
      return;
    }
    if (step === 2 && !data.repName.trim()) {
      setError('Enter the authorized representative name.');
      return;
    }
    if (step === 3 && !data.nextMilestone) {
      setError('Choose how you would like to begin inside the workspace.');
      return;
    }
    setError(null);
    onNext();
  };

  // STEP 0 — Crisp left sheet aligned over pale morning sky half of tower skyline
  if (step === 0) {
    return (
      <div className="flex min-h-screen w-full items-center px-5 pt-24 pb-10 sm:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-[1440px]">
          <motion.div
            key="builder-step-0"
            className="w-full max-w-xl bg-white border border-[#E5E5E3] p-6 sm:p-9 shadow-[0_28px_60px_-34px_rgba(17,17,17,0.28)]"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: BARIBABA_EASE }}
          >
            <p className="font-mono-tabular text-[12px] text-[#737373]">
              01 / 04 · {journey.stageNames[0]}
            </p>
            <h1 className="mt-2 font-display text-[26px] sm:text-[31px] font-semibold tracking-[-0.03em] text-[#111111]">
              Introduce your organisation
            </h1>
            <p className="mt-1.5 text-[14px] text-[#525252]">
              This identity anchors every residential and commercial showcase you publish.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label htmlFor="builder-brand" className="block text-[13px] font-medium text-[#111111]">
                  Brand / display name
                </label>
                <input
                  id="builder-brand"
                  type="text"
                  value={data.brandName}
                  onChange={(e) => {
                    onUpdate({ brandName: e.target.value });
                    setError(null);
                  }}
                  placeholder="e.g. Aranya Estates"
                  className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3.5 text-[14px] text-[#111111] placeholder:text-[#A3A3A3] focus:border-[#111111] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="builder-legal" className="block text-[13px] font-medium text-[#111111]">
                  Registered legal entity (optional)
                </label>
                <input
                  id="builder-legal"
                  type="text"
                  value={data.legalName}
                  onChange={(e) => onUpdate({ legalName: e.target.value })}
                  placeholder="e.g. Aranya Urban Developments Pvt. Ltd."
                  className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3.5 text-[14px] text-[#111111] placeholder:text-[#A3A3A3] focus:border-[#111111] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="builder-hq" className="block text-[13px] font-medium text-[#111111]">
                  Headquarters city
                </label>
                <select
                  id="builder-hq"
                  value={data.hqCity}
                  onChange={(e) => onUpdate({ hqCity: e.target.value })}
                  className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3 text-[14px] text-[#111111] focus:border-[#111111] focus:outline-none"
                >
                  {config.cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="builder-year" className="block text-[13px] font-medium text-[#111111]">
                  Year established
                </label>
                <input
                  id="builder-year"
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  value={data.establishedYear}
                  onChange={(e) =>
                    onUpdate({ establishedYear: e.target.value.replace(/\D/g, '') })
                  }
                  placeholder="2014"
                  className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3.5 font-mono-tabular text-[14px] text-[#111111] focus:border-[#111111] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="builder-website" className="block text-[13px] font-medium text-[#111111]">
                  Official website (optional)
                </label>
                <input
                  id="builder-website"
                  type="url"
                  value={data.website}
                  onChange={(e) => onUpdate({ website: e.target.value })}
                  placeholder="https://company-domain.in"
                  className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3.5 text-[14px] text-[#111111] placeholder:text-[#A3A3A3] focus:border-[#111111] focus:outline-none"
                />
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

  // STEP 1 — Right offset sheet floating over architectural white scale model
  if (step === 1) {
    const counts = ['1–2 active projects', '3–5 active projects', '6–15 active projects', '15+ active projects'];
    return (
      <div className="flex min-h-screen w-full items-center justify-end px-5 pt-24 pb-10 sm:px-8 lg:px-12">
        <div className="mx-auto flex w-full max-w-[1440px] justify-end">
          <motion.div
            key="builder-step-1"
            className="w-full max-w-xl bg-white/96 backdrop-blur-md border border-[#E5E5E3] p-6 sm:p-9 shadow-[0_28px_60px_-30px_rgba(17,17,17,0.3)]"
            initial={{ opacity: 0, x: 22 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: BARIBABA_EASE }}
          >
            <p className="font-mono-tabular text-[12px] text-[#737373]">
              02 / 04 · {journey.stageNames[1]}
            </p>
            <h1 className="mt-2 font-display text-[26px] sm:text-[31px] font-semibold tracking-[-0.03em] text-[#111111]">
              Project & RERA context
            </h1>

            <div className="mt-6 space-y-4">
              <div>
                <p className="text-[13px] font-medium text-[#111111]">Primary development segment</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {config.builderSegments.map((seg) => {
                    const selected = data.segment === seg;
                    return (
                      <button
                        key={seg}
                        type="button"
                        onClick={() => onUpdate({ segment: seg })}
                        className={`min-h-[40px] px-3 text-left text-[12px] border transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#111111] bg-[#111111] text-white font-medium'
                            : 'border-[#E5E5E3] bg-white text-[#525252] hover:text-[#111111]'
                        }`}
                      >
                        {seg}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="builder-flagship" className="block text-[13px] font-medium text-[#111111]">
                    Flagship project name
                  </label>
                  <input
                    id="builder-flagship"
                    type="text"
                    value={data.flagshipProject}
                    onChange={(e) => {
                      onUpdate({ flagshipProject: e.target.value });
                      setError(null);
                    }}
                    placeholder="e.g. Aranya Courtyard Towers"
                    className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3.5 text-[14px] text-[#111111] placeholder:text-[#A3A3A3] focus:border-[#111111] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="builder-project-city" className="block text-[13px] font-medium text-[#111111]">
                    Project city
                  </label>
                  <select
                    id="builder-project-city"
                    value={data.flagshipCity}
                    onChange={(e) => onUpdate({ flagshipCity: e.target.value })}
                    className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3 text-[14px] text-[#111111] focus:border-[#111111] focus:outline-none"
                  >
                    {config.cities.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="builder-rera" className="block text-[13px] font-medium text-[#111111]">
                    RERA registration ID (optional)
                  </label>
                  <input
                    id="builder-rera"
                    type="text"
                    value={data.reraId}
                    onChange={(e) =>
                      onUpdate({ reraId: e.target.value.toUpperCase() })
                    }
                    placeholder="State RERA ID"
                    className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3.5 font-mono-tabular text-[13px] text-[#111111] placeholder:font-sans placeholder:text-[#A3A3A3] focus:border-[#111111] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="builder-active" className="block text-[13px] font-medium text-[#111111]">
                    Active portfolio scale
                  </label>
                  <select
                    id="builder-active"
                    value={data.activeProjects}
                    onChange={(e) => onUpdate({ activeProjects: e.target.value })}
                    className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3 text-[14px] text-[#111111] focus:border-[#111111] focus:outline-none"
                  >
                    {counts.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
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

  // STEP 2 — Wide lower horizontal contact band across the rising residential towers
  if (step === 2) {
    return (
      <div className="flex min-h-screen w-full items-end px-5 pt-24 pb-8 sm:px-8 sm:pb-12 lg:px-12">
        <div className="mx-auto w-full max-w-[1440px]">
          <motion.div
            key="builder-step-2"
            className="w-full max-w-4xl bg-white border border-[#E5E5E3] p-6 sm:p-8 shadow-[0_28px_60px_-24px_rgba(0,0,0,0.45)]"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: BARIBABA_EASE }}
          >
            <p className="font-mono-tabular text-[12px] text-[#737373]">
              03 / 04 · {journey.stageNames[2]}
            </p>
            <h1 className="mt-1.5 font-display text-[25px] sm:text-[31px] font-semibold tracking-[-0.03em] text-[#111111]">
              Authorized representative
            </h1>
            <p className="mt-1 text-[14px] text-[#525252]">
              Who should Baribaba coordinate with for developer verification and qualified buyer inquiries?
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label htmlFor="builder-rep-name" className="block text-[13px] font-medium text-[#111111]">
                  Full name
                </label>
                <input
                  id="builder-rep-name"
                  type="text"
                  value={data.repName}
                  onChange={(e) => {
                    onUpdate({ repName: e.target.value });
                    setError(null);
                  }}
                  placeholder="e.g. Vikram Nair"
                  className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3.5 text-[14px] text-[#111111] placeholder:text-[#A3A3A3] focus:border-[#111111] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="builder-rep-role" className="block text-[13px] font-medium text-[#111111]">
                  Designation
                </label>
                <input
                  id="builder-rep-role"
                  type="text"
                  value={data.repDesignation}
                  onChange={(e) => onUpdate({ repDesignation: e.target.value })}
                  placeholder="e.g. VP Sales & Marketing"
                  className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3.5 text-[14px] text-[#111111] placeholder:text-[#A3A3A3] focus:border-[#111111] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="builder-rep-email" className="block text-[13px] font-medium text-[#111111]">
                  Corporate email
                </label>
                <input
                  id="builder-rep-email"
                  type="email"
                  value={data.repEmail}
                  onChange={(e) => onUpdate({ repEmail: e.target.value })}
                  placeholder="sales@company.in"
                  className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3.5 text-[14px] text-[#111111] placeholder:text-[#A3A3A3] focus:border-[#111111] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="builder-desk-phone" className="block text-[13px] font-medium text-[#111111]">
                  Project inquiry desk
                </label>
                <input
                  id="builder-desk-phone"
                  type="tel"
                  value={data.deskPhone}
                  onChange={(e) => onUpdate({ deskPhone: e.target.value })}
                  placeholder="+91 80 4123 4567"
                  className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3.5 font-mono-tabular text-[13px] text-[#111111] placeholder:font-sans placeholder:text-[#A3A3A3] focus:border-[#111111] focus:outline-none"
                />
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

  // STEP 3 — Centered launch milestone selector over physical architectural scale model
  const milestones = [
    {
      id: 'verification' as const,
      title: 'Start organisation verification',
      desc: 'Upload GST, incorporation, and RERA credentials to earn the verified developer profile prior to publishing.',
      icon: FileCheck2,
      steps: ['Upload corporate registration', 'Link active RERA numbers', 'Schedule trust review'],
    },
    {
      id: 'draft-project' as const,
      title: 'Draft first project showcase',
      desc: 'Enter tower inventory, floor plans, pricing sheets, and hero imagery while verification runs in parallel.',
      icon: Layers3,
      steps: ['Add project overview & location', 'Attach unit configurations', 'Publish preview internally'],
    },
  ];

  return (
    <div className="flex min-h-screen w-full items-center justify-center px-5 pt-24 pb-10 sm:px-8 lg:px-12">
      <motion.div
        key="builder-step-3"
        className="w-full max-w-3xl bg-white border border-[#E5E5E3] p-6 sm:p-9 shadow-[0_32px_70px_-30px_rgba(0,0,0,0.5)]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: BARIBABA_EASE }}
      >
        <div className="flex items-center gap-2 text-[12px] font-medium text-[#737373]">
          <Building2 className="h-4 w-4 text-[#E90B11]" />
          <span className="font-mono-tabular">04 / 04 · {journey.stageNames[3]}</span>
        </div>
        <h1 className="mt-2 font-display text-[26px] sm:text-[32px] font-semibold tracking-[-0.03em] text-[#111111]">
          Choose your next milestone
        </h1>
        <p className="mt-1.5 text-[14px] text-[#525252]">
          {data.brandName || 'Your organisation'} is almost ready. Select where your developer workspace should open first.
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {milestones.map((m) => {
            const Icon = m.icon;
            const selected = data.nextMilestone === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  onUpdate({ nextMilestone: m.id });
                  setError(null);
                }}
                className={`flex flex-col items-start border p-5 text-left transition-colors cursor-pointer ${
                  selected
                    ? 'border-[#E90B11] bg-[#FFF1F1]'
                    : 'border-[#E5E5E3] bg-white hover:border-[#111111]'
                }`}
              >
                <Icon className={`h-5 w-5 ${selected ? 'text-[#E90B11]' : 'text-[#111111]'}`} />
                <h2 className="mt-3 font-display text-[17px] font-semibold text-[#111111]">
                  {m.title}
                </h2>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#525252]">{m.desc}</p>
                <ul className="mt-4 w-full space-y-1.5 border-t border-[#E5E5E3]/80 pt-3 text-[12px] text-[#111111]">
                  {m.steps.map((s, idx) => (
                    <li key={s} className="flex items-baseline gap-2">
                      <span className="font-mono-tabular text-[#E90B11]">0{idx + 1}</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        {error && <p className="mt-4 text-[13px] text-[#E90B11]">{error}</p>}
        <SetupNavFooter
          step={3}
          totalSteps={4}
          stageNames={journey.stageNames}
          continueLabel="Open developer workspace"
          onBack={onBack}
          onContinue={validateAndNext}
        />
      </motion.div>
    </div>
  );
}
