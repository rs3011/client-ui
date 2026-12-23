'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeftRight,
  CheckCircle2,
  Code2,
  MapPin,
  Pencil,
  RotateCcw,
} from 'lucide-react';
import {
  BuilderOnboardingData,
  BuyerOnboardingData,
  JourneyDefinition,
  OwnerOnboardingData,
} from '../types';
import { BARIBABA_EASE } from '../config';

interface SceneArrivalProps {
  journey: JourneyDefinition;
  fullName: string;
  buyerData: BuyerOnboardingData;
  ownerData: OwnerOnboardingData;
  builderData: BuilderOnboardingData;
  showDevHandoff: boolean;
  onEdit: () => void;
  onSwitchJourney: () => void;
  onRestart: () => void;
  onInspectPayload: () => void;
}

export function SceneArrival({
  journey,
  fullName,
  buyerData,
  ownerData,
  builderData,
  showDevHandoff,
  onEdit,
  onSwitchJourney,
  onRestart,
  onInspectPayload,
}: SceneArrivalProps) {
  const firstName = fullName.trim().split(' ')[0];
  const greeting = firstName ? `Welcome to Baribaba, ${firstName}.` : 'Your Baribaba space is ready.';

  return (
    <div className="flex min-h-screen w-full items-center px-5 pt-24 pb-12 sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-[1440px]">
        <motion.div
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: BARIBABA_EASE }}
        >
          {/* Left editorial confirmation column */}
          <div className="lg:col-span-5 bg-white border border-[#E5E5E3] p-6 sm:p-9 shadow-[0_24px_60px_-34px_rgba(17,17,17,0.22)]">
            <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#111111]">
              <CheckCircle2 className="h-4 w-4 text-[#E90B11]" />
              <span>{journey.label} onboarding complete</span>
            </div>

            <h1 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#111111]">
              {greeting}
            </h1>

            <p className="mt-3 text-[15px] leading-relaxed text-[#525252]">
              {journey.id === 'buyer'
                ? 'Your discovery brief is configured. This illustrative preview shows how your tailored home feed will appear inside the live marketplace.'
                : journey.id === 'owner'
                ? 'Your publisher profile and contact rules are ready. This illustrative preview reflects your property framing inside the listing studio.'
                : 'Your developer organisation is configured. This illustrative preview reflects your project workspace and launch milestone.'}
            </p>

            <div className="mt-8 flex flex-col gap-3 border-t border-[#E5E5E3] pt-6">
              {showDevHandoff && (
                <button
                  type="button"
                  onClick={onInspectPayload}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#E90B11] px-5 text-[14px] font-medium text-white hover:bg-[#C5070C] transition-colors cursor-pointer"
                >
                  <Code2 className="h-4 w-4" />
                  <span>Inspect collected payload</span>
                </button>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onEdit}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 border border-[#E5E5E3] bg-white px-4 text-[13px] font-medium text-[#111111] hover:bg-[#F6F6F5] transition-colors cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>Edit responses</span>
                </button>
                <button
                  type="button"
                  onClick={onSwitchJourney}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 border border-[#E5E5E3] bg-white px-4 text-[13px] font-medium text-[#111111] hover:bg-[#F6F6F5] transition-colors cursor-pointer"
                >
                  <ArrowLeftRight className="h-3.5 w-3.5" />
                  <span>Try another role</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onRestart}
                className="mt-1 inline-flex items-center justify-center gap-1.5 py-2 text-[12px] font-medium text-[#737373] hover:text-[#111111] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Restart onboarding flow</span>
              </button>
            </div>
          </div>

          {/* Right illustrative destination workspace preview (zero fake live data) */}
          <motion.div
            className="lg:col-span-7 bg-white border border-[#E5E5E3] p-5 sm:p-7 shadow-[0_28px_60px_-34px_rgba(17,17,17,0.22)]"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: BARIBABA_EASE }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5E3] pb-4">
              <div>
                <p className="text-[12px] font-medium text-[#737373]">
                  Illustrative workspace preview · Not live account data
                </p>
                <h2 className="mt-0.5 font-display text-[19px] font-semibold text-[#111111]">
                  {journey.id === 'buyer'
                    ? `${buyerData.city} Discovery Feed`
                    : journey.id === 'owner'
                    ? 'Property Listing Studio'
                    : `${builderData.brandName || 'Developer'} Project Workspace`}
                </h2>
              </div>
              <span className="font-mono-tabular text-[12px] text-[#E90B11]">
                {journey.shortLabel} view
              </span>
            </div>

            {/* Hero frame inside workspace preview */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-5">
              <div className="sm:col-span-6 overflow-hidden border border-[#E5E5E3] bg-[#F6F6F5]">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={journey.heroImage}
                    alt={`${journey.label} preview`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-3.5 bg-white">
                  {journey.id === 'buyer' && (
                    <>
                      <p className="text-[11px] text-[#737373]">Saved search frame</p>
                      <p className="mt-0.5 text-[15px] font-semibold text-[#111111]">
                        {buyerData.bhk} {buyerData.propertyType}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1 text-[12px] text-[#525252]">
                        <MapPin className="h-3 w-3 text-[#E90B11]" />
                        <span>{buyerData.localities[0] || buyerData.city}</span>
                      </p>
                    </>
                  )}
                  {journey.id === 'owner' && (
                    <>
                      <p className="text-[11px] text-[#737373]">Draft listing cover</p>
                      <p className="mt-0.5 text-[15px] font-semibold text-[#111111]">
                        {ownerData.bhk} {ownerData.propertyCategory}
                      </p>
                      <p className="mt-1 text-[12px] text-[#525252]">
                        {ownerData.locality || ownerData.city} · {ownerData.expectedPrice || 'Price pending'}
                      </p>
                    </>
                  )}
                  {journey.id === 'builder' && (
                    <>
                      <p className="text-[11px] text-[#737373]">Flagship showcase draft</p>
                      <p className="mt-0.5 text-[15px] font-semibold text-[#111111]">
                        {builderData.flagshipProject || 'Flagship Project'}
                      </p>
                      <p className="mt-1 text-[12px] text-[#525252]">
                        {builderData.segment} · {builderData.flagshipCity}
                      </p>
                    </>
                  )}
                </div>
              </div>

              <div className="sm:col-span-6 flex flex-col justify-between gap-4">
                <dl className="divide-y divide-[#E5E5E3] border-y border-[#E5E5E3] text-[13px]">
                  {journey.id === 'buyer' && (
                    <>
                      <div className="py-2.5 flex justify-between gap-3">
                        <dt className="text-[#737373]">Intent</dt>
                        <dd className="font-medium text-[#111111] capitalize">{buyerData.intent || 'Buy'}</dd>
                      </div>
                      <div className="py-2.5 flex justify-between gap-3">
                        <dt className="text-[#737373]">Budget</dt>
                        <dd className="font-mono-tabular font-medium text-[#111111]">{buyerData.budgetRange}</dd>
                      </div>
                      <div className="py-2.5 flex justify-between gap-3">
                        <dt className="text-[#737373]">Timeline</dt>
                        <dd className="font-medium text-[#111111]">{buyerData.timeline}</dd>
                      </div>
                      <div className="py-2.5 flex justify-between gap-3">
                        <dt className="text-[#737373]">Alerts</dt>
                        <dd className="font-medium text-[#111111] capitalize">{buyerData.alertFrequency}</dd>
                      </div>
                    </>
                  )}

                  {journey.id === 'owner' && (
                    <>
                      <div className="py-2.5 flex justify-between gap-3">
                        <dt className="text-[#737373]">Publisher</dt>
                        <dd className="font-medium text-[#111111]">{ownerData.displayName || '—'}</dd>
                      </div>
                      <div className="py-2.5 flex justify-between gap-3">
                        <dt className="text-[#737373]">Carpet area</dt>
                        <dd className="font-mono-tabular font-medium text-[#111111]">
                          {ownerData.areaSqft ? `${ownerData.areaSqft} sq.ft.` : '—'}
                        </dd>
                      </div>
                      <div className="py-2.5 flex justify-between gap-3">
                        <dt className="text-[#737373]">Phone privacy</dt>
                        <dd className="font-medium text-[#111111]">
                          {ownerData.showPhoneToVerified ? 'Verified only' : 'Open'}
                        </dd>
                      </div>
                      <div className="py-2.5 flex justify-between gap-3">
                        <dt className="text-[#737373]">Brokers</dt>
                        <dd className="font-medium text-[#111111]">
                          {ownerData.allowBrokers ? 'Allowed' : 'Direct only'}
                        </dd>
                      </div>
                    </>
                  )}

                  {journey.id === 'builder' && (
                    <>
                      <div className="py-2.5 flex justify-between gap-3">
                        <dt className="text-[#737373]">HQ / Est.</dt>
                        <dd className="font-medium text-[#111111]">
                          {builderData.hqCity} · <span className="font-mono-tabular">{builderData.establishedYear || '—'}</span>
                        </dd>
                      </div>
                      <div className="py-2.5 flex justify-between gap-3">
                        <dt className="text-[#737373]">RERA ID</dt>
                        <dd className="font-mono-tabular font-medium text-[#111111]">
                          {builderData.reraId || 'Pending'}
                        </dd>
                      </div>
                      <div className="py-2.5 flex justify-between gap-3">
                        <dt className="text-[#737373]">Representative</dt>
                        <dd className="font-medium text-[#111111]">{builderData.repName || '—'}</dd>
                      </div>
                      <div className="py-2.5 flex justify-between gap-3">
                        <dt className="text-[#737373]">Next step</dt>
                        <dd className="font-medium text-[#111111]">
                          {builderData.nextMilestone === 'verification'
                            ? 'Verification flow'
                            : 'Draft first project'}
                        </dd>
                      </div>
                    </>
                  )}
                </dl>

                <div className="bg-[#F6F6F5] border border-[#E5E5E3] p-3.5 text-[12px] leading-relaxed text-[#525252]">
                  Development teams can replace this illustrative arrival view with a direct route redirect inside the <span className="font-mono-tabular text-[#111111]">onComplete(payload)</span> callback.
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
