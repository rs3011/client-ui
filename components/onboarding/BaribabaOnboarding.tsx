'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  BARIBABA_EASE,
  BARIBABA_ONBOARDING_CONFIG,
  INITIAL_DRAFT_STATE,
} from './config';
import {
  AuthState,
  BuilderOnboardingData,
  BuyerOnboardingData,
  OnboardingDraftState,
  OnboardingJourney,
  OnboardingPayload,
  OnboardingProps,
  OnboardingScene,
  OwnerOnboardingData,
  ReferralState,
} from './types';
import { PersistentChrome } from './PersistentChrome';
import { VisualStage } from './VisualStage';
import { SceneEntry } from './scenes/SceneEntry';
import { SceneWelcome } from './scenes/SceneWelcome';
import { SceneAuth } from './scenes/SceneAuth';
import { SceneReferral } from './scenes/SceneReferral';
import { SceneSetup } from './scenes/SceneSetup';
import { SceneArrival } from './scenes/SceneArrival';
import { DevHandoffDrawer } from './DevHandoffDrawer';
import { ConfirmDialog } from './ConfirmDialog';

function computeProgress(scene: OnboardingScene, setupStep: number): number {
  if (scene === 'entry') return 0;
  if (scene === 'welcome') return 0.14;
  if (scene === 'auth') return 0.28;
  if (scene === 'referral') return 0.4;
  if (scene === 'setup') return 0.5 + setupStep * 0.12;
  return 1;
}

export function BaribabaOnboarding({
  config = BARIBABA_ONBOARDING_CONFIG,
  initialJourney = null,
  initialScene = 'entry',
  initialSetupStep = 0,
  showDevHandoff = true,
  persistDraftKey = 'baribaba_onboarding_draft_v1',
  onJourneyChange,
  onAuthSubmit,
  onStepChange,
  onSkipReferral,
  onComplete,
}: OnboardingProps) {
  const [draft, setDraft] = useState<OnboardingDraftState>(() => ({
    ...INITIAL_DRAFT_STATE,
    journey: initialJourney,
    scene: initialScene,
    setupStep: initialSetupStep,
  }));
  const [direction, setDirection] = useState<1 | -1>(1);
  const [hydrated, setHydrated] = useState(false);
  const [handoffOpen, setHandoffOpen] = useState(false);
  const [handoffTab, setHandoffTab] = useState<'map' | 'state' | 'tokens'>('map');
  const [confirmChangeOpen, setConfirmChangeOpen] = useState(false);
  const [forceReducedMotion, setForceReducedMotion] = useState(false);

  // Hydrate optional saved draft once on mount (if no explicit initial deep-link scene passed)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        if (initialJourney === null && initialScene === 'entry') {
          const raw = window.localStorage.getItem(persistDraftKey);
          if (raw) {
            const parsed = JSON.parse(raw) as Partial<OnboardingDraftState>;
            if (parsed && parsed.scene) {
              setDraft((prev) => ({
                ...prev,
                ...parsed,
                auth: { ...prev.auth, ...(parsed.auth || {}), password: '', confirmPassword: '' },
                referral: { ...prev.referral, ...(parsed.referral || {}) },
                buyerData: { ...prev.buyerData, ...(parsed.buyerData || {}) },
                ownerData: { ...prev.ownerData, ...(parsed.ownerData || {}) },
                builderData: { ...prev.builderData, ...(parsed.builderData || {}) },
              }));
            }
          }
        }
      } catch {
        // Ignore storage access issues in restricted contexts
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [initialJourney, initialScene, persistDraftKey]);

  // Persist non-sensitive draft progress (never store passwords)
  useEffect(() => {
    if (!hydrated) return;
    try {
      const safeToStore: OnboardingDraftState = {
        ...draft,
        auth: {
          ...draft.auth,
          password: '',
          confirmPassword: '',
        },
      };
      window.localStorage.setItem(persistDraftKey, JSON.stringify(safeToStore));
    } catch {
      // Ignore quota errors
    }
  }, [draft, hydrated, persistDraftKey]);

  // Close overlays on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (confirmChangeOpen) setConfirmChangeOpen(false);
        else if (handoffOpen) setHandoffOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [confirmChangeOpen, handoffOpen]);

  const activeJourney = draft.journey ? config.journeys[draft.journey] : null;
  const activeVisual = activeJourney
    ? draft.scene === 'setup'
      ? activeJourney.sceneVisuals.setup[draft.setupStep] || activeJourney.sceneVisuals.setup[0]
      : draft.scene === 'entry'
      ? activeJourney.sceneVisuals.welcome
      : activeJourney.sceneVisuals[draft.scene]
    : null;

  const isDarkChrome =
    draft.scene !== 'entry' &&
    activeVisual !== null &&
    (activeVisual.scrim === 'dark-bottom' || activeVisual.scrim === 'dark-full');

  const notifyStep = useCallback(
    (next: OnboardingDraftState) => {
      onStepChange?.(next.journey, next.scene, next.setupStep, next);
    },
    [onStepChange]
  );

  const hasEnteredData =
    draft.auth.email.trim().length > 0 ||
    draft.auth.fullName.trim().length > 0 ||
    draft.referral.code.trim().length > 0 ||
    draft.ownerData.locality.trim().length > 0 ||
    draft.builderData.brandName.trim().length > 0;

  const goToEntry = () => {
    setDirection(-1);
    const next: OnboardingDraftState = { ...draft, scene: 'entry', setupStep: 0 };
    setDraft(next);
    setConfirmChangeOpen(false);
    notifyStep(next);
  };

  const requestChangeJourney = () => {
    if (draft.scene === 'entry') return;
    if (hasEnteredData && draft.scene !== 'welcome') {
      setConfirmChangeOpen(true);
    } else {
      goToEntry();
    }
  };

  const handleSelectJourney = (journeyId: OnboardingJourney) => {
    setDirection(1);
    const next: OnboardingDraftState = {
      ...draft,
      journey: journeyId,
      scene: 'welcome',
      setupStep: 0,
    };
    setDraft(next);
    onJourneyChange?.(journeyId);
    notifyStep(next);
  };

  const handleJump = (
    journey: OnboardingJourney | null,
    scene: OnboardingScene,
    setupStep = 0
  ) => {
    setDirection(1);
    const next: OnboardingDraftState = {
      ...draft,
      journey: scene === 'entry' ? journey : journey ?? draft.journey ?? 'buyer',
      scene,
      setupStep,
    };
    setDraft(next);
    notifyStep(next);
  };

  const handleResetDraft = () => {
    try {
      window.localStorage.removeItem(persistDraftKey);
    } catch {
      // ignore
    }
    setDirection(-1);
    setDraft(INITIAL_DRAFT_STATE);
    setHandoffOpen(false);
    setConfirmChangeOpen(false);
    onJourneyChange?.(null);
  };

  const updateAuth = (patch: Partial<AuthState>) =>
    setDraft((prev) => ({ ...prev, auth: { ...prev.auth, ...patch } }));

  const updateReferral = (patch: Partial<ReferralState>) =>
    setDraft((prev) => ({ ...prev, referral: { ...prev.referral, ...patch } }));

  const updateBuyer = (patch: Partial<BuyerOnboardingData>) =>
    setDraft((prev) => ({ ...prev, buyerData: { ...prev.buyerData, ...patch } }));

  const updateOwner = (patch: Partial<OwnerOnboardingData>) =>
    setDraft((prev) => ({ ...prev, ownerData: { ...prev.ownerData, ...patch } }));

  const updateBuilder = (patch: Partial<BuilderOnboardingData>) =>
    setDraft((prev) => ({ ...prev, builderData: { ...prev.builderData, ...patch } }));

  const advanceTo = (scene: OnboardingScene, setupStep = 0) => {
    setDirection(1);
    const next = { ...draft, scene, setupStep };
    setDraft(next);
    notifyStep(next);
  };

  const backTo = (scene: OnboardingScene, setupStep = 0) => {
    setDirection(-1);
    const next = { ...draft, scene, setupStep };
    setDraft(next);
    notifyStep(next);
  };

  const handleAuthSubmit = async () => {
    await onAuthSubmit?.({
      mode: draft.auth.mode,
      fullName: draft.auth.fullName,
      email: draft.auth.email,
      phone: draft.auth.phone,
    });
    advanceTo('referral', 0);
  };

  const handleSetupNext = () => {
    if (draft.setupStep < 3) {
      advanceTo('setup', draft.setupStep + 1);
      return;
    }

    const activeId = draft.journey || 'buyer';
    const nextState: OnboardingDraftState = { ...draft, scene: 'arrival' };
    setDirection(1);
    setDraft(nextState);
    notifyStep(nextState);

    const payload: OnboardingPayload = {
      journey: activeId,
      completedAt: new Date().toISOString(),
      auth: {
        mode: draft.auth.mode,
        fullName: draft.auth.fullName,
        email: draft.auth.email,
        phone: draft.auth.phone,
      },
      referral: {
        code: draft.referral.code.trim() || null,
        skipped: draft.referral.skipped,
      },
      profile:
        activeId === 'owner'
          ? draft.ownerData
          : activeId === 'builder'
          ? draft.builderData
          : draft.buyerData,
    };
    onComplete?.(payload);
  };

  const handleSetupBack = () => {
    if (draft.setupStep > 0) {
      backTo('setup', draft.setupStep - 1);
    } else {
      backTo('referral', 0);
    }
  };

  const sceneVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? 28 : -28,
    }),
    center: {
      opacity: 1,
      x: 0,
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? -24 : 24,
    }),
  };

  const stageLabel =
    activeJourney && draft.scene === 'setup'
      ? activeJourney.stageNames[draft.setupStep]
      : undefined;

  return (
    <MotionConfig reducedMotion={forceReducedMotion ? 'always' : 'user'}>
      <div className="relative min-h-screen w-full bg-white text-[#111111]">
        <PersistentChrome
          logoPath={config.logoFullWhitePath}
          journeyLabel={activeJourney?.label ?? null}
          journey={draft.journey}
          scene={draft.scene}
          setupStep={draft.setupStep}
          stageLabel={stageLabel}
          darkSurface={isDarkChrome}
          progress={computeProgress(draft.scene, draft.setupStep)}
          showDevHandoff={showDevHandoff}
          onLogoClick={requestChangeJourney}
          onChangeJourney={requestChangeJourney}
          onOpenHandoff={() => {
            setHandoffTab('map');
            setHandoffOpen(true);
          }}
        />

        {draft.scene === 'entry' || !activeJourney || !activeVisual ? (
          <AnimatePresence mode="wait">
            <motion.div
              key="scene-entry"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: BARIBABA_EASE }}
            >
              <SceneEntry config={config} onSelectJourney={handleSelectJourney} />
            </motion.div>
          </AnimatePresence>
        ) : (
          <VisualStage spec={activeVisual} journeyKey={activeJourney.id}>
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`${activeJourney.id}-${draft.scene}-${draft.setupStep}`}
                custom={direction}
                variants={sceneVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.48, ease: BARIBABA_EASE }}
              >
                {draft.scene === 'welcome' && (
                  <SceneWelcome
                    journey={activeJourney}
                    onContinue={() => advanceTo('auth', 0)}
                    onBack={goToEntry}
                  />
                )}

                {draft.scene === 'auth' && (
                  <SceneAuth
                    journey={activeJourney}
                    auth={draft.auth}
                    onUpdate={updateAuth}
                    onSubmit={handleAuthSubmit}
                    onBack={() => backTo('welcome', 0)}
                  />
                )}

                {draft.scene === 'referral' && (
                  <SceneReferral
                    journey={activeJourney}
                    referral={draft.referral}
                    onUpdate={updateReferral}
                    onContinue={() => advanceTo('setup', 0)}
                    onSkip={() => {
                      updateReferral({ skipped: true, code: '' });
                      onSkipReferral?.();
                      advanceTo('setup', 0);
                    }}
                    onBack={() => backTo('auth', 0)}
                  />
                )}

                {draft.scene === 'setup' && (
                  <SceneSetup
                    journey={activeJourney}
                    config={config}
                    step={draft.setupStep}
                    buyerData={draft.buyerData}
                    ownerData={draft.ownerData}
                    builderData={draft.builderData}
                    onUpdateBuyer={updateBuyer}
                    onUpdateOwner={updateOwner}
                    onUpdateBuilder={updateBuilder}
                    onJumpToStep={(target) => {
                      setDirection(target < draft.setupStep ? -1 : 1);
                      setDraft((prev) => ({ ...prev, setupStep: target }));
                    }}
                    onNext={handleSetupNext}
                    onBack={handleSetupBack}
                  />
                )}

                {draft.scene === 'arrival' && (
                  <SceneArrival
                    journey={activeJourney}
                    fullName={draft.auth.fullName}
                    buyerData={draft.buyerData}
                    ownerData={draft.ownerData}
                    builderData={draft.builderData}
                    showDevHandoff={showDevHandoff}
                    onEdit={() => backTo('setup', 0)}
                    onSwitchJourney={requestChangeJourney}
                    onRestart={handleResetDraft}
                    onInspectPayload={() => {
                      setHandoffTab('state');
                      setHandoffOpen(true);
                    }}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </VisualStage>
        )}

        <ConfirmDialog
          open={confirmChangeOpen}
          title="Switch onboarding journey?"
          description="Returning to the role selection screen lets you preview another journey. Your entered form fields stay saved in this draft unless you clear them."
          confirmLabel="Switch journey"
          cancelLabel="Continue current"
          onConfirm={goToEntry}
          onCancel={() => setConfirmChangeOpen(false)}
        />

        {showDevHandoff && (
          <DevHandoffDrawer
            open={handoffOpen}
            tab={handoffTab}
            onTabChange={setHandoffTab}
            config={config}
            draft={draft}
            forceReducedMotion={forceReducedMotion}
            onToggleReducedMotion={() => setForceReducedMotion((v) => !v)}
            onJump={handleJump}
            onResetDraft={handleResetDraft}
            onClose={() => setHandoffOpen(false)}
          />
        )}
      </div>
    </MotionConfig>
  );
}
