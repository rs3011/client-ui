'use client';

import React from 'react';
import {
  BuilderOnboardingData,
  BuyerOnboardingData,
  JourneyDefinition,
  OnboardingConfig,
  OwnerOnboardingData,
} from '../types';
import { BuyerSetup } from './setup/BuyerSetup';
import { OwnerSetup } from './setup/OwnerSetup';
import { BuilderSetup } from './setup/BuilderSetup';

interface SceneSetupProps {
  journey: JourneyDefinition;
  config: OnboardingConfig;
  step: number;
  buyerData: BuyerOnboardingData;
  ownerData: OwnerOnboardingData;
  builderData: BuilderOnboardingData;
  onUpdateBuyer: (patch: Partial<BuyerOnboardingData>) => void;
  onUpdateOwner: (patch: Partial<OwnerOnboardingData>) => void;
  onUpdateBuilder: (patch: Partial<BuilderOnboardingData>) => void;
  onJumpToStep: (target: number) => void;
  onNext: () => void;
  onBack: () => void;
}

export function SceneSetup({
  journey,
  config,
  step,
  buyerData,
  ownerData,
  builderData,
  onUpdateBuyer,
  onUpdateOwner,
  onUpdateBuilder,
  onJumpToStep,
  onNext,
  onBack,
}: SceneSetupProps) {
  if (journey.id === 'buyer') {
    return (
      <BuyerSetup
        journey={journey}
        config={config}
        step={step}
        data={buyerData}
        onUpdate={onUpdateBuyer}
        onJumpToStep={onJumpToStep}
        onNext={onNext}
        onBack={onBack}
      />
    );
  }

  if (journey.id === 'owner') {
    return (
      <OwnerSetup
        journey={journey}
        config={config}
        step={step}
        data={ownerData}
        onUpdate={onUpdateOwner}
        onNext={onNext}
        onBack={onBack}
      />
    );
  }

  return (
    <BuilderSetup
      journey={journey}
      config={config}
      step={step}
      data={builderData}
      onUpdate={onUpdateBuilder}
      onNext={onNext}
      onBack={onBack}
    />
  );
}
