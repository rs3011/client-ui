'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Building2 } from 'lucide-react';
import { OverlayMotif, SceneVisualSpec } from './types';
import { BARIBABA_EASE } from './config';

interface VisualStageProps {
  spec: SceneVisualSpec;
  journeyKey: string;
  children?: React.ReactNode;
}

function ArchitecturalMotifOverlay({ motif, lightSurface }: { motif: OverlayMotif; lightSurface: boolean }) {
  if (motif === 'none') return null;
  const stroke = lightSurface ? 'rgba(17, 17, 17, 0.11)' : 'rgba(255, 255, 255, 0.22)';
  const accentStroke = lightSurface ? 'rgba(233, 11, 17, 0.26)' : 'rgba(233, 11, 17, 0.55)';

  if (motif === 'doorway-frame') {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <motion.path
          d="M 960 900 L 960 150 L 1280 150 L 1280 900"
          fill="none"
          stroke={stroke}
          strokeWidth="1.25"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.0, ease: BARIBABA_EASE }}
        />
        <motion.line
          x1="930"
          y1="120"
          x2="1310"
          y2="120"
          stroke={accentStroke}
          strokeWidth="1.2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.15, ease: BARIBABA_EASE }}
        />
      </svg>
    );
  }

  if (motif === 'locality-contour') {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <motion.path
          d="M -40 620 C 240 540, 420 710, 740 590 C 1030 480, 1210 610, 1480 480"
          fill="none"
          stroke={stroke}
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, ease: BARIBABA_EASE }}
        />
        <motion.path
          d="M -40 690 C 280 610, 470 760, 820 650 C 1100 560, 1260 660, 1480 560"
          fill="none"
          stroke={stroke}
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.25, delay: 0.1, ease: BARIBABA_EASE }}
        />
        <motion.circle
          cx="1095"
          cy="558"
          r="6"
          fill="none"
          stroke={accentStroke}
          strokeWidth="1.5"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5, ease: BARIBABA_EASE }}
        />
      </svg>
    );
  }

  if (motif === 'floor-plan') {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <motion.rect
          x="84"
          y="160"
          width="360"
          height="240"
          fill="none"
          stroke={stroke}
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: BARIBABA_EASE }}
        />
        <motion.line
          x1="264"
          y1="160"
          x2="264"
          y2="400"
          stroke={stroke}
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.75, delay: 0.2, ease: BARIBABA_EASE }}
        />
        <motion.path
          d="M 264 310 A 48 48 0 0 1 312 358"
          fill="none"
          stroke={accentStroke}
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.65, delay: 0.35, ease: BARIBABA_EASE }}
        />
      </svg>
    );
  }

  if (motif === 'listing-frame') {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <motion.path
          d="M 64 128 L 64 96 L 96 96 M 1376 128 L 1376 96 L 1344 96 M 64 772 L 64 804 L 96 804 M 1376 772 L 1376 804 L 1344 804"
          fill="none"
          stroke={stroke}
          strokeWidth="1.2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: BARIBABA_EASE }}
        />
        <motion.line
          x1="64"
          y1="824"
          x2="220"
          y2="824"
          stroke={accentStroke}
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: BARIBABA_EASE }}
        />
      </svg>
    );
  }

  if (motif === 'elevation-lines' || motif === 'blueprint-grid') {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        {motif === 'blueprint-grid' && (
          <g stroke={stroke} strokeWidth="0.75" opacity="0.65">
            <line x1="0" y1="220" x2="1440" y2="220" />
            <line x1="0" y1="450" x2="1440" y2="450" />
            <line x1="0" y1="680" x2="1440" y2="680" />
            <line x1="360" y1="0" x2="360" y2="900" />
            <line x1="720" y1="0" x2="720" y2="900" />
            <line x1="1080" y1="0" x2="1080" y2="900" />
          </g>
        )}
        <motion.line
          x1="96"
          y1="0"
          x2="96"
          y2="900"
          stroke={stroke}
          strokeWidth="1"
          strokeDasharray="6 8"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.0, ease: BARIBABA_EASE }}
        />
        <motion.line
          x1="1260"
          y1="140"
          x2="1440"
          y2="140"
          stroke={accentStroke}
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: BARIBABA_EASE }}
        />
        <motion.line
          x1="1290"
          y1="360"
          x2="1440"
          y2="360"
          stroke={stroke}
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, delay: 0.3, ease: BARIBABA_EASE }}
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
    >
      <line x1="72" y1="0" x2="72" y2="900" stroke={stroke} strokeWidth="0.75" />
      <line x1="1368" y1="0" x2="1368" y2="900" stroke={stroke} strokeWidth="0.75" />
    </svg>
  );
}

const SCRIM_CLASSES: Record<SceneVisualSpec['scrim'], string> = {
  'light-left':
    'bg-gradient-to-r from-white/95 via-white/75 to-white/10 max-md:bg-gradient-to-b max-md:from-white/30 max-md:via-white/80 max-md:to-white',
  'light-right':
    'bg-gradient-to-l from-white/95 via-white/76 to-white/12 max-md:bg-gradient-to-b max-md:from-white/30 max-md:via-white/82 max-md:to-white',
  'dark-bottom':
    'bg-gradient-to-t from-[#0D0D0D]/82 via-[#0D0D0D]/36 to-[#0D0D0D]/16',
  'dark-full':
    'bg-[#0E0E0E]/56 backdrop-blur-[2px]',
  'split-right':
    'bg-gradient-to-r from-white via-white/92 to-white/20',
  'soft-top':
    'bg-gradient-to-b from-white/94 via-white/84 to-white/96',
  none: 'bg-transparent',
};

export function VisualStage({ spec, journeyKey, children }: VisualStageProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const isLightSurface =
    spec.scrim === 'light-left' ||
    spec.scrim === 'light-right' ||
    spec.scrim === 'split-right' ||
    spec.scrim === 'soft-top';

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#F6F6F5]">
      {/* Animated full-canvas architectural photograph */}
      <motion.div
        key={`${journeyKey}-${spec.image}`}
        className="absolute inset-0 will-change-transform"
        initial={{ opacity: 0.72, scale: spec.scale + 0.04 }}
        animate={{
          opacity: 1,
          scale: spec.scale,
          x: `${spec.xOffset}%`,
          y: `${spec.yOffset}%`,
        }}
        transition={{ duration: 0.85, ease: BARIBABA_EASE }}
      >
        {!imgFailed ? (
          <img
            src={spec.image}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-[object-position] duration-700 ease-out"
            style={{ objectPosition: spec.objectPosition }}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F4F3F1] via-[#E9E7E3] to-[#DAD7D0] text-[#737373]">
            <Building2 className="h-10 w-10 stroke-[1.2] mb-2" />
            <span className="text-xs tracking-wide">Architectural visual slot</span>
          </div>
        )}
      </motion.div>

      {/* Measured contrast scrim */}
      <motion.div
        className={`pointer-events-none absolute inset-0 transition-colors duration-500 ${SCRIM_CLASSES[spec.scrim]}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: BARIBABA_EASE }}
      />

      {/* Restrained architectural SVG overlay layer */}
      <ArchitecturalMotifOverlay motif={spec.motif} lightSurface={isLightSurface} />

      {/* Active scene composition */}
      <div className="relative z-10 min-h-screen w-full">{children}</div>
    </div>
  );
}
