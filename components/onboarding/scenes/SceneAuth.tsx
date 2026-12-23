'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { AuthMode, AuthState, JourneyDefinition } from '../types';
import { BARIBABA_EASE } from '../config';

interface SceneAuthProps {
  journey: JourneyDefinition;
  auth: AuthState;
  onUpdate: (patch: Partial<AuthState>) => void;
  onSubmit: () => void;
  onBack: () => void;
}

function getPasswordStrength(pw: string): { score: number; label: string; color: string } {
  if (!pw) return { score: 0, label: '', color: '#E5E5E3' };
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw)) score += 1;
  if (/\d/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;
  if (score <= 1) return { score: 1, label: 'Weak', color: '#E90B11' };
  if (score === 2) return { score: 2, label: 'Fair', color: '#D97706' };
  if (score === 3) return { score: 3, label: 'Good', color: '#059669' };
  return { score: 4, label: 'Strong', color: '#111111' };
}

export function SceneAuth({ journey, auth, onUpdate, onSubmit, onBack }: SceneAuthProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const strength = getPasswordStrength(auth.password);

  const placementClass =
    journey.authSurfacePlacement === 'anchored-left'
      ? 'justify-start'
      : journey.authSurfacePlacement === 'bottom-center'
      ? 'justify-center items-end'
      : 'justify-end';

  const setMode = (mode: AuthMode) => {
    setErrors({});
    onUpdate({ mode, resetSent: false });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(auth.email.trim());

    if (auth.mode === 'forgot') {
      if (!emailValid) {
        nextErrors.email = 'Enter a valid email address to receive a reset link.';
        setErrors(nextErrors);
        return;
      }
      setErrors({});
      onUpdate({ resetSent: true });
      return;
    }

    if (auth.mode === 'signup') {
      if (auth.fullName.trim().length < 2) {
        nextErrors.fullName = 'Please enter your full name.';
      }
      if (!emailValid) {
        nextErrors.email = 'Enter a valid email address.';
      }
      const digits = auth.phone.replace(/\D/g, '');
      if (digits.length < 10) {
        nextErrors.phone = 'Enter a 10-digit Indian mobile number.';
      }
      if (auth.password.length < 8) {
        nextErrors.password = 'Password must be at least 8 characters.';
      }
      if (auth.confirmPassword !== auth.password) {
        nextErrors.confirmPassword = 'Passwords do not match.';
      }
      if (!auth.acceptTerms) {
        nextErrors.acceptTerms = 'Please accept the terms to create your account.';
      }
    } else {
      if (!emailValid) {
        nextErrors.email = 'Enter a valid email address.';
      }
      if (auth.password.length < 6) {
        nextErrors.password = 'Enter your account password.';
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      onSubmit();
    }
  };

  return (
    <div className="relative flex min-h-screen w-full items-center px-5 pt-24 pb-10 sm:px-8 lg:px-12">
      <div className={`mx-auto flex w-full max-w-[1440px] ${placementClass}`}>
        <div
          className={`w-full ${
            journey.authSurfacePlacement === 'bottom-center' ? 'max-w-[780px]' : 'max-w-[490px]'
          }`}
        >
          {/* Floating crisp architectural white surface over live photographic scene */}
          <motion.div
            className="bg-white border border-[#E5E5E3] p-6 sm:p-8 shadow-[0_32px_70px_-32px_rgba(0,0,0,0.5)]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: BARIBABA_EASE }}
          >
            {/* Header + Segmented Create Account / Sign In toggle */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-[12px] font-medium text-[#737373]">
                  {journey.label} · Account access
                </p>
                <h1 className="mt-1 font-display text-[24px] sm:text-[26px] font-semibold tracking-[-0.025em] text-[#111111]">
                  {auth.mode === 'signup'
                    ? 'Create your account'
                    : auth.mode === 'signin'
                    ? 'Welcome back'
                    : 'Reset password'}
                </h1>
              </div>

              {auth.mode !== 'forgot' && (
                <div
                  className="inline-flex shrink-0 border border-[#E5E5E3] bg-[#F6F6F5] p-1 self-start"
                  role="tablist"
                  aria-label="Authentication mode"
                >
                  {(['signup', 'signin'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      role="tab"
                      aria-selected={auth.mode === m}
                      onClick={() => setMode(m)}
                      className={`px-3.5 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        auth.mode === m
                          ? 'bg-white text-[#111111] shadow-xs'
                          : 'text-[#525252] hover:text-[#111111]'
                      }`}
                    >
                      {m === 'signup' ? 'Create account' : 'Sign in'}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="mt-6" noValidate>
              <AnimatePresence mode="wait">
                {auth.mode === 'forgot' ? (
                  <motion.div
                    key="forgot"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.25, ease: BARIBABA_EASE }}
                    className="space-y-4"
                  >
                    {auth.resetSent ? (
                      <div className="border border-[#E5E5E3] bg-[#F6F6F5] p-5">
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-[#E90B11] shrink-0 mt-0.5" />
                          <div>
                            <p className="text-[14px] font-medium text-[#111111]">
                              Reset link preview sent
                            </p>
                            <p className="mt-1 text-[13px] leading-relaxed text-[#525252]">
                              If an account exists for <span className="font-medium text-[#111111]">{auth.email}</span>, password reset instructions will arrive shortly. (UI template simulation.)
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setMode('signin')}
                          className="mt-4 text-[13px] font-medium text-[#E90B11] hover:underline cursor-pointer"
                        >
                          Return to sign in
                        </button>
                      </div>
                    ) : (
                      <>
                        <p className="text-[14px] text-[#525252]">
                          Enter the email linked to your Baribaba account and we will prepare a reset link.
                        </p>
                        <div>
                          <label htmlFor="auth-reset-email" className="block text-[13px] font-medium text-[#111111]">
                            Email address
                          </label>
                          <input
                            id="auth-reset-email"
                            type="email"
                            autoComplete="email"
                            value={auth.email}
                            onChange={(e) => onUpdate({ email: e.target.value })}
                            placeholder="name@domain.com"
                            className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3.5 text-[14px] text-[#111111] placeholder:text-[#A3A3A3] focus:border-[#111111] focus:outline-none"
                          />
                          {errors.email && (
                            <p className="mt-1.5 text-[12px] text-[#E90B11]">{errors.email}</p>
                          )}
                        </div>
                        <div className="pt-2 flex items-center justify-between gap-4">
                          <button
                            type="button"
                            onClick={() => setMode('signin')}
                            className="text-[13px] font-medium text-[#525252] hover:text-[#111111] cursor-pointer"
                          >
                            Back to sign in
                          </button>
                          <button
                            type="submit"
                            className="min-h-[44px] bg-[#E90B11] px-6 text-[14px] font-medium text-white hover:bg-[#C5070C] transition-colors cursor-pointer"
                          >
                            Send reset link
                          </button>
                        </div>
                      </>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key={auth.mode}
                    initial={{ opacity: 0, x: auth.mode === 'signup' ? -8 : 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: auth.mode === 'signup' ? 8 : -8 }}
                    transition={{ duration: 0.25, ease: BARIBABA_EASE }}
                    className={
                      journey.authSurfacePlacement === 'bottom-center' && auth.mode === 'signup'
                        ? 'grid grid-cols-1 sm:grid-cols-2 gap-4'
                        : 'space-y-4'
                    }
                  >
                    {auth.mode === 'signup' && (
                      <div>
                        <label htmlFor="auth-fullname" className="block text-[13px] font-medium text-[#111111]">
                          Full name
                        </label>
                        <input
                          id="auth-fullname"
                          type="text"
                          autoComplete="name"
                          value={auth.fullName}
                          onChange={(e) => onUpdate({ fullName: e.target.value })}
                          placeholder="e.g. Ananya Deshmukh"
                          className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3.5 text-[14px] text-[#111111] placeholder:text-[#A3A3A3] focus:border-[#111111] focus:outline-none"
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-[12px] text-[#E90B11]">{errors.fullName}</p>
                        )}
                      </div>
                    )}

                    <div>
                      <label htmlFor="auth-email" className="block text-[13px] font-medium text-[#111111]">
                        Email address
                      </label>
                      <input
                        id="auth-email"
                        type="email"
                        autoComplete="email"
                        value={auth.email}
                        onChange={(e) => onUpdate({ email: e.target.value })}
                        placeholder="you@domain.com"
                        className="mt-1.5 h-11 w-full border border-[#E5E5E3] bg-white px-3.5 text-[14px] text-[#111111] placeholder:text-[#A3A3A3] focus:border-[#111111] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-[12px] text-[#E90B11]">{errors.email}</p>
                      )}
                    </div>

                    {auth.mode === 'signup' && (
                      <div>
                        <label htmlFor="auth-phone" className="block text-[13px] font-medium text-[#111111]">
                          Mobile number
                        </label>
                        <div className="mt-1.5 flex">
                          <span className="inline-flex h-11 items-center border border-r-0 border-[#E5E5E3] bg-[#F6F6F5] px-3 font-mono-tabular text-[13px] text-[#525252]">
                            +91
                          </span>
                          <input
                            id="auth-phone"
                            type="tel"
                            autoComplete="tel-national"
                            inputMode="numeric"
                            maxLength={12}
                            value={auth.phone}
                            onChange={(e) =>
                              onUpdate({ phone: e.target.value.replace(/[^\d\s]/g, '') })
                            }
                            placeholder="98765 43210"
                            className="h-11 w-full border border-[#E5E5E3] bg-white px-3.5 font-mono-tabular text-[14px] text-[#111111] placeholder:text-[#A3A3A3] focus:border-[#111111] focus:outline-none"
                          />
                        </div>
                        {errors.phone && (
                          <p className="mt-1 text-[12px] text-[#E90B11]">{errors.phone}</p>
                        )}
                      </div>
                    )}

                    <div>
                      <div className="flex items-center justify-between">
                        <label htmlFor="auth-password" className="block text-[13px] font-medium text-[#111111]">
                          Password
                        </label>
                        {auth.mode === 'signin' && (
                          <button
                            type="button"
                            onClick={() => setMode('forgot')}
                            className="text-[12px] font-medium text-[#525252] hover:text-[#E90B11] cursor-pointer"
                          >
                            Forgot password?
                          </button>
                        )}
                      </div>
                      <div className="relative mt-1.5">
                        <input
                          id="auth-password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete={auth.mode === 'signup' ? 'new-password' : 'current-password'}
                          value={auth.password}
                          onChange={(e) => onUpdate({ password: e.target.value })}
                          placeholder={auth.mode === 'signup' ? 'Minimum 8 characters' : 'Enter password'}
                          className="h-11 w-full border border-[#E5E5E3] bg-white pl-3.5 pr-11 text-[14px] text-[#111111] placeholder:text-[#A3A3A3] focus:border-[#111111] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center text-[#737373] hover:text-[#111111] cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {auth.mode === 'signup' && auth.password.length > 0 && (
                        <div className="mt-2 flex items-center gap-2">
                          <div className="flex flex-1 gap-1">
                            {[1, 2, 3, 4].map((seg) => (
                              <span
                                key={seg}
                                className="h-1 flex-1 transition-colors"
                                style={{
                                  backgroundColor:
                                    seg <= strength.score ? strength.color : '#E5E5E3',
                                }}
                              />
                            ))}
                          </div>
                          <span className="text-[11px] font-medium text-[#525252]">
                            {strength.label}
                          </span>
                        </div>
                      )}
                      {errors.password && (
                        <p className="mt-1 text-[12px] text-[#E90B11]">{errors.password}</p>
                      )}
                    </div>

                    {auth.mode === 'signup' && (
                      <div>
                        <label htmlFor="auth-confirm" className="block text-[13px] font-medium text-[#111111]">
                          Confirm password
                        </label>
                        <div className="relative mt-1.5">
                          <input
                            id="auth-confirm"
                            type={showConfirm ? 'text' : 'password'}
                            autoComplete="new-password"
                            value={auth.confirmPassword}
                            onChange={(e) => onUpdate({ confirmPassword: e.target.value })}
                            placeholder="Re-enter password"
                            className="h-11 w-full border border-[#E5E5E3] bg-white pl-3.5 pr-11 text-[14px] text-[#111111] placeholder:text-[#A3A3A3] focus:border-[#111111] focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirm((v) => !v)}
                            aria-label={showConfirm ? 'Hide password' : 'Show password'}
                            className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center text-[#737373] hover:text-[#111111] cursor-pointer"
                          >
                            {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                        {errors.confirmPassword && (
                          <p className="mt-1 text-[12px] text-[#E90B11]">{errors.confirmPassword}</p>
                        )}
                      </div>
                    )}

                    {/* Consent or Remember Me */}
                    <div
                      className={
                        journey.authSurfacePlacement === 'bottom-center' && auth.mode === 'signup'
                          ? 'sm:col-span-2 pt-1'
                          : 'pt-1'
                      }
                    >
                      {auth.mode === 'signup' ? (
                        <label className="flex items-start gap-2.5 text-[13px] leading-snug text-[#525252] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={auth.acceptTerms}
                            onChange={(e) => onUpdate({ acceptTerms: e.target.checked })}
                            className="mt-0.5 h-4 w-4 accent-[#E90B11] shrink-0"
                          />
                          <span>
                            I agree to Baribaba’s terms of service and privacy policy for property marketplace access.
                          </span>
                        </label>
                      ) : (
                        <label className="flex items-center gap-2.5 text-[13px] text-[#525252] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={auth.rememberMe}
                            onChange={(e) => onUpdate({ rememberMe: e.target.checked })}
                            className="h-4 w-4 accent-[#E90B11] shrink-0"
                          />
                          <span>Keep me signed in on this device</span>
                        </label>
                      )}
                      {errors.acceptTerms && (
                        <p className="mt-1 text-[12px] text-[#E90B11]">{errors.acceptTerms}</p>
                      )}
                    </div>

                    {/* Footer actions */}
                    <div
                      className={`pt-3 flex items-center justify-between gap-4 border-t border-[#E5E5E3] ${
                        journey.authSurfacePlacement === 'bottom-center' && auth.mode === 'signup'
                          ? 'sm:col-span-2'
                          : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={onBack}
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-medium text-[#525252] hover:text-[#111111] transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        <span>Back</span>
                      </button>
                      <button
                        type="submit"
                        className="group inline-flex min-h-[46px] items-center gap-2.5 bg-[#E90B11] px-6 text-[14px] font-medium text-white hover:bg-[#C5070C] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>{auth.mode === 'signup' ? 'Create account & continue' : 'Sign in & continue'}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
