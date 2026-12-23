'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, RotateCcw, X } from 'lucide-react';
import {
  OnboardingConfig,
  OnboardingDraftState,
  OnboardingJourney,
  OnboardingScene,
} from './types';
import { BARIBABA_EASE, INTEGRATION_CONTRACT_SNIPPET } from './config';

interface DevHandoffDrawerProps {
  open: boolean;
  tab: 'map' | 'state' | 'tokens';
  onTabChange: (tab: 'map' | 'state' | 'tokens') => void;
  config: OnboardingConfig;
  draft: OnboardingDraftState;
  forceReducedMotion: boolean;
  onToggleReducedMotion: () => void;
  onJump: (journey: OnboardingJourney | null, scene: OnboardingScene, setupStep?: number) => void;
  onResetDraft: () => void;
  onClose: () => void;
}

export function DevHandoffDrawer({
  open,
  tab,
  onTabChange,
  config,
  draft,
  forceReducedMotion,
  onToggleReducedMotion,
  onJump,
  onResetDraft,
  onClose,
}: DevHandoffDrawerProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  const sanitizedPayload = {
    journey: draft.journey,
    scene: draft.scene,
    setupStep: draft.setupStep,
    auth: {
      mode: draft.auth.mode,
      fullName: draft.auth.fullName,
      email: draft.auth.email,
      phone: draft.auth.phone,
      passwordSet: draft.auth.password.length > 0,
      acceptTerms: draft.auth.acceptTerms,
    },
    referral: draft.referral,
    profile:
      draft.journey === 'owner'
        ? draft.ownerData
        : draft.journey === 'builder'
        ? draft.builderData
        : draft.journey === 'buyer'
        ? draft.buyerData
        : null,
  };

  const jsonString = JSON.stringify(sanitizedPayload, null, 2);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Developer handoff drawer"
        >
          <motion.div
            className="absolute inset-0 bg-[#111111]/30 backdrop-blur-[1px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />

          <motion.aside
            className="relative z-10 flex h-full w-full max-w-[440px] flex-col bg-white border-l border-[#E5E5E3] shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: BARIBABA_EASE }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E5E5E3] px-5 py-4">
              <div>
                <h2 className="font-display text-[16px] font-semibold text-[#111111]">
                  Developer Handoff Tools
                </h2>
                <p className="text-[12px] text-[#737373]">
                  Inspect scenes, integration contract & design tokens
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close developer handoff drawer"
                className="p-2 text-[#525252] hover:text-[#111111] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-[#E5E5E3] px-5">
              {(
                [
                  { id: 'map', label: 'Scene map' },
                  { id: 'state', label: 'State & props' },
                  { id: 'tokens', label: 'Tokens & assets' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onTabChange(item.id)}
                  className={`relative mr-5 py-3 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    tab === item.id ? 'text-[#111111]' : 'text-[#737373] hover:text-[#111111]'
                  }`}
                >
                  {item.label}
                  {tab === item.id && (
                    <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#E90B11]" />
                  )}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="arch-scroll flex-1 overflow-y-auto px-5 py-5 space-y-6">
              {tab === 'map' && (
                <>
                  {/* Global Entry */}
                  <div>
                    <p className="text-[12px] font-medium text-[#737373]">Entry stage</p>
                    <button
                      type="button"
                      onClick={() => {
                        onJump(null, 'entry', 0);
                        onClose();
                      }}
                      className={`mt-2 flex w-full items-center justify-between border px-3.5 py-2.5 text-left text-[13px] transition-colors cursor-pointer ${
                        draft.scene === 'entry'
                          ? 'border-[#E90B11] bg-[#FFF1F1] font-medium text-[#111111]'
                          : 'border-[#E5E5E3] hover:border-[#111111]'
                      }`}
                    >
                      <span>Scene 0 · Invitation / Role Selection</span>
                      <span className="font-mono-tabular text-[11px] text-[#737373]">entry</span>
                    </button>
                  </div>

                  {/* Per-journey scene map */}
                  {(['buyer', 'owner', 'builder'] as const).map((jId) => {
                    const j = config.journeys[jId];
                    const quickScenes: Array<{ label: string; scene: OnboardingScene; step?: number }> = [
                      { label: 'Welcome', scene: 'welcome' },
                      { label: 'Auth', scene: 'auth' },
                      { label: 'Referral', scene: 'referral' },
                      { label: `4.1 ${j.stageNames[0]}`, scene: 'setup', step: 0 },
                      { label: `4.2 ${j.stageNames[1]}`, scene: 'setup', step: 1 },
                      { label: `4.3 ${j.stageNames[2]}`, scene: 'setup', step: 2 },
                      { label: `4.4 ${j.stageNames[3]}`, scene: 'setup', step: 3 },
                      { label: 'Arrival', scene: 'arrival' },
                    ];

                    return (
                      <div key={jId} className="border-t border-[#E5E5E3] pt-4">
                        <p className="text-[13px] font-semibold text-[#111111]">
                          <span className="font-mono-tabular text-[#E90B11] mr-2">{j.index}</span>
                          {j.label}
                        </p>
                        <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                          {quickScenes.map((qs) => {
                            const active =
                              draft.journey === jId &&
                              draft.scene === qs.scene &&
                              (qs.scene !== 'setup' || draft.setupStep === (qs.step ?? 0));
                            return (
                              <button
                                key={qs.label}
                                type="button"
                                onClick={() => {
                                  onJump(jId, qs.scene, qs.step ?? 0);
                                  onClose();
                                }}
                                className={`border px-2.5 py-2 text-left text-[12px] truncate transition-colors cursor-pointer ${
                                  active
                                    ? 'border-[#E90B11] bg-[#FFF1F1] font-medium text-[#111111]'
                                    : 'border-[#E5E5E3] bg-white text-[#525252] hover:border-[#111111] hover:text-[#111111]'
                                }`}
                              >
                                {qs.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </>
              )}

              {tab === 'state' && (
                <>
                  <div>
                    <div className="flex items-center justify-between">
                      <p className="text-[13px] font-semibold text-[#111111]">Live collected state</p>
                      <button
                        type="button"
                        onClick={() => copyText(jsonString, 'json')}
                        className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#525252] hover:text-[#E90B11] cursor-pointer"
                      >
                        {copiedKey === 'json' ? <Check className="h-3.5 w-3.5 text-[#E90B11]" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{copiedKey === 'json' ? 'Copied' : 'Copy JSON'}</span>
                      </button>
                    </div>
                    <pre className="arch-scroll mt-2 max-h-64 overflow-auto border border-[#E5E5E3] bg-[#F6F6F5] p-3 font-mono-tabular text-[11px] leading-relaxed text-[#111111]">
                      {jsonString}
                    </pre>
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <p className="text-[13px] font-semibold text-[#111111]">Component props contract</p>
                      <button
                        type="button"
                        onClick={() => copyText(INTEGRATION_CONTRACT_SNIPPET, 'contract')}
                        className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#525252] hover:text-[#E90B11] cursor-pointer"
                      >
                        {copiedKey === 'contract' ? <Check className="h-3.5 w-3.5 text-[#E90B11]" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{copiedKey === 'contract' ? 'Copied' : 'Copy TSX'}</span>
                      </button>
                    </div>
                    <pre className="arch-scroll mt-2 overflow-auto border border-[#E5E5E3] bg-[#111111] p-3 font-mono-tabular text-[11px] leading-relaxed text-[#F6F6F5]">
                      {INTEGRATION_CONTRACT_SNIPPET}
                    </pre>
                  </div>
                </>
              )}

              {tab === 'tokens' && (
                <>
                  {/* Colors */}
                  <div>
                    <p className="text-[13px] font-semibold text-[#111111]">Brand palette (60-30-10)</p>
                    <div className="mt-2.5 grid grid-cols-2 gap-2">
                      {[
                        { name: 'Canvas White', hex: '#FFFFFF' },
                        { name: 'Surface Alabaster', hex: '#F6F6F5' },
                        { name: 'Architectural Ink', hex: '#111111' },
                        { name: 'Hairline Stone', hex: '#E5E5E3' },
                        { name: 'Baribaba Red', hex: '#E90B11' },
                        { name: 'Red Soft Tint', hex: '#FFF1F1' },
                      ].map((swatch) => (
                        <div key={swatch.hex} className="flex items-center gap-2.5 border border-[#E5E5E3] p-2">
                          <span
                            className="h-6 w-6 shrink-0 border border-[#E5E5E3]"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <div className="min-w-0">
                            <p className="truncate text-[12px] font-medium text-[#111111]">{swatch.name}</p>
                            <p className="font-mono-tabular text-[11px] text-[#737373]">{swatch.hex}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Motion */}
                  <div className="border-t border-[#E5E5E3] pt-4">
                    <p className="text-[13px] font-semibold text-[#111111]">Motion & easing specs</p>
                    <dl className="mt-2 divide-y divide-[#E5E5E3] text-[12px]">
                      <div className="flex justify-between py-2">
                        <dt className="text-[#525252]">Easing curve</dt>
                        <dd className="font-mono-tabular text-[#111111]">[0.16, 1, 0.3, 1]</dd>
                      </div>
                      <div className="flex justify-between py-2">
                        <dt className="text-[#525252]">Micro feedback</dt>
                        <dd className="font-mono-tabular text-[#111111]">150–250 ms</dd>
                      </div>
                      <div className="flex justify-between py-2">
                        <dt className="text-[#525252]">Scene transitions</dt>
                        <dd className="font-mono-tabular text-[#111111]">550–750 ms</dd>
                      </div>
                      <div className="flex justify-between py-2">
                        <dt className="text-[#525252]">Image pan / mask</dt>
                        <dd className="font-mono-tabular text-[#111111]">650–900 ms</dd>
                      </div>
                    </dl>
                  </div>

                  {/* Asset swap manifest */}
                  <div className="border-t border-[#E5E5E3] pt-4">
                    <p className="text-[13px] font-semibold text-[#111111]">Asset swap manifest</p>
                    <div className="mt-2.5 space-y-2.5">
                      {config.assetManifest.map((asset) => (
                        <div key={asset.id} className="border border-[#E5E5E3] bg-[#F6F6F5] p-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[12px] font-semibold text-[#111111]">{asset.id}</span>
                            <span className="font-mono-tabular text-[11px] text-[#737373]">{asset.aspect}</span>
                          </div>
                          <p className="mt-1 break-all font-mono-tabular text-[11px] text-[#E90B11]">
                            {asset.path}
                          </p>
                          <p className="mt-1 text-[11px] text-[#525252]">{asset.swapGuidance}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Footer QA controls */}
            <div className="border-t border-[#E5E5E3] bg-[#F6F6F5] px-5 py-4 space-y-3">
              <label className="flex items-center justify-between gap-3 text-[13px] cursor-pointer">
                <span className="font-medium text-[#111111]">Preview reduced-motion mode</span>
                <input
                  type="checkbox"
                  checked={forceReducedMotion}
                  onChange={onToggleReducedMotion}
                  className="h-4 w-4 accent-[#E90B11]"
                />
              </label>

              <button
                type="button"
                onClick={onResetDraft}
                className="inline-flex min-h-[38px] w-full items-center justify-center gap-2 border border-[#E5E5E3] bg-white px-4 text-[12px] font-medium text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Clear saved draft & restart</span>
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
