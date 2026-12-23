'use client';

import React from 'react';

interface BrandMarkProps {
  variant?: 'on-light' | 'on-dark';
  size?: 'sm' | 'md';
  logoPath?: string;
}

/**
 * Renders the authentic Baribaba logo asset across both crisp white and dark scrim surfaces.
 * - `on-dark`: Displays the full transparent white-wordmark PNG directly.
 * - `on-light`: Frames the exact red house emblem (x: 28–348, y: 97–425 inside 1536×512 PNG)
 *   alongside matching architectural dark-ink display typography so it never vanishes on white.
 */
export function BrandMark({
  variant = 'on-light',
  size = 'md',
  logoPath = '/assets/aistudio/baribaba-logo-transparent-white-ring_024f00d3.png',
}: BrandMarkProps) {
  if (variant === 'on-dark') {
    return (
      <span className="inline-flex items-center select-none shrink-0">
        <img
          src={logoPath}
          alt="Baribaba"
          referrerPolicy="no-referrer"
          className={size === 'sm' ? 'h-7 w-auto object-contain' : 'h-8 sm:h-9 w-auto object-contain'}
        />
      </span>
    );
  }

  const badgeSize = size === 'sm' ? 'h-7 w-7' : 'h-8 w-8';

  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <span
        className={`relative ${badgeSize} overflow-hidden rounded-full shrink-0 bg-[#E90B11]`}
        aria-hidden="true"
      >
        <img
          src={logoPath}
          alt=""
          referrerPolicy="no-referrer"
          className="absolute max-w-none pointer-events-none"
          style={{
            width: '462.6%',
            height: 'auto',
            left: '-7.2%',
            top: '-28.6%',
          }}
        />
      </span>
      <span
        className={`font-display font-bold tracking-[-0.04em] text-[#111111] leading-none ${
          size === 'sm' ? 'text-[19px]' : 'text-[22px]'
        }`}
      >
        baribaba
      </span>
    </span>
  );
}
