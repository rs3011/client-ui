export type OnboardingJourney = 'buyer' | 'owner' | 'builder';

export type OnboardingScene =
  | 'entry'
  | 'welcome'
  | 'auth'
  | 'referral'
  | 'setup'
  | 'arrival';

export type AuthMode = 'signup' | 'signin' | 'forgot';

export type OverlayMotif =
  | 'courtyard-grid'
  | 'doorway-frame'
  | 'locality-contour'
  | 'floor-plan'
  | 'listing-frame'
  | 'elevation-lines'
  | 'blueprint-grid'
  | 'none';

export interface SceneVisualSpec {
  image: string;
  secondaryImage?: string;
  objectPosition: string;
  scale: number;
  xOffset: number;
  yOffset: number;
  scrim: 'light-left' | 'light-right' | 'dark-bottom' | 'dark-full' | 'split-right' | 'soft-top' | 'none';
  motif: OverlayMotif;
}

export interface JourneyDefinition {
  id: OnboardingJourney;
  label: string;
  shortLabel: string;
  index: string;
  tagline: string;
  entrySummary: string;
  welcomeHeadline: string;
  welcomeSupport: string;
  welcomeCta: string;
  heroImage: string;
  detailImage?: string;
  detailCaption: string;
  stageNames: [string, string, string, string];
  authSurfacePlacement: 'offset-right' | 'anchored-left' | 'bottom-center';
  sceneVisuals: {
    welcome: SceneVisualSpec;
    auth: SceneVisualSpec;
    referral: SceneVisualSpec;
    setup: [SceneVisualSpec, SceneVisualSpec, SceneVisualSpec, SceneVisualSpec];
    arrival: SceneVisualSpec;
  };
}

export interface AuthState {
  mode: AuthMode;
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  rememberMe: boolean;
  acceptTerms: boolean;
  resetSent: boolean;
}

export interface ReferralState {
  expanded: boolean;
  code: string;
  skipped: boolean;
}

export interface BuyerOnboardingData {
  intent: 'buy' | 'rent' | 'commercial' | '';
  timeline: string;
  budgetRange: string;
  city: string;
  localities: string[];
  customLocality: string;
  commuteNote: string;
  propertyType: string;
  bhk: string;
  furnishing: string;
  amenities: string[];
  alertFrequency: 'instant' | 'daily' | 'weekly';
}

export interface OwnerOnboardingData {
  roleType: 'individual' | 'co-owner' | 'poa' | 'nri' | '';
  listingIntent: 'sale' | 'rent' | 'pg' | '';
  propertyCategory: string;
  city: string;
  locality: string;
  bhk: string;
  areaSqft: string;
  expectedPrice: string;
  displayName: string;
  headline: string;
  viewingWindow: string;
  showPhoneToVerified: boolean;
  allowWhatsApp: boolean;
  allowBrokers: boolean;
  accuracyConfirmed: boolean;
}

export interface BuilderOnboardingData {
  legalName: string;
  brandName: string;
  establishedYear: string;
  hqCity: string;
  website: string;
  reraId: string;
  activeProjects: string;
  segment: string;
  flagshipProject: string;
  flagshipCity: string;
  repName: string;
  repDesignation: string;
  repEmail: string;
  deskPhone: string;
  nextMilestone: 'verification' | 'draft-project' | '';
}

export interface OnboardingDraftState {
  journey: OnboardingJourney | null;
  scene: OnboardingScene;
  setupStep: number;
  auth: AuthState;
  referral: ReferralState;
  buyerData: BuyerOnboardingData;
  ownerData: OwnerOnboardingData;
  builderData: BuilderOnboardingData;
}

export interface OnboardingPayload {
  journey: OnboardingJourney;
  completedAt: string;
  auth: {
    mode: AuthMode;
    fullName: string;
    email: string;
    phone: string;
  };
  referral: {
    code: string | null;
    skipped: boolean;
  };
  profile: BuyerOnboardingData | OwnerOnboardingData | BuilderOnboardingData;
}

export interface AssetManifestItem {
  id: string;
  path: string;
  aspect: string;
  usedIn: string;
  swapGuidance: string;
}

export interface OnboardingConfig {
  brandName: string;
  entryHeadline: string;
  entrySubheading: string;
  entryHeroImage: string;
  logoFullWhitePath: string;
  cities: string[];
  localitiesByCity: Record<string, string[]>;
  buyerBudgets: Record<'buy' | 'rent' | 'commercial', string[]>;
  buyerPropertyTypes: string[];
  buyerBhkOptions: string[];
  buyerAmenities: string[];
  ownerPropertyCategories: string[];
  builderSegments: string[];
  journeys: Record<OnboardingJourney, JourneyDefinition>;
  assetManifest: AssetManifestItem[];
}

export interface OnboardingProps {
  config?: OnboardingConfig;
  initialJourney?: OnboardingJourney | null;
  initialScene?: OnboardingScene;
  initialSetupStep?: number;
  showDevHandoff?: boolean;
  persistDraftKey?: string;
  onJourneyChange?: (journey: OnboardingJourney | null) => void;
  onAuthSubmit?: (payload: {
    mode: AuthMode;
    fullName: string;
    email: string;
    phone: string;
  }) => void | Promise<void>;
  onStepChange?: (
    journey: OnboardingJourney | null,
    scene: OnboardingScene,
    setupStep: number,
    draft: OnboardingDraftState
  ) => void;
  onSkipReferral?: () => void;
  onComplete?: (payload: OnboardingPayload) => void;
}
