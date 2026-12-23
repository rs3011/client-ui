'use client';

import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { BARIBABA_EASE } from './config';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = 'Stay here',
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-dialog-title"
        >
          <motion.div
            className="absolute inset-0 bg-[#111111]/45 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onCancel}
          />
          <motion.div
            className="relative z-10 w-full max-w-md bg-white border border-[#E5E5E3] p-6 sm:p-7"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: BARIBABA_EASE }}
          >
            <button
              type="button"
              onClick={onCancel}
              aria-label="Close dialog"
              className="absolute right-4 top-4 p-1.5 text-[#737373] hover:text-[#111111] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <h2
              id="confirm-dialog-title"
              className="font-display text-xl font-semibold tracking-[-0.02em] text-[#111111] pr-6"
            >
              {title}
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-[#525252]">
              {description}
            </p>
            <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
              <button
                type="button"
                onClick={onCancel}
                className="min-h-[42px] px-5 border border-[#E5E5E3] text-[14px] font-medium text-[#111111] hover:bg-[#F6F6F5] transition-colors cursor-pointer whitespace-nowrap"
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className="min-h-[42px] px-5 bg-[#E90B11] text-[14px] font-medium text-white hover:bg-[#C5070C] transition-colors cursor-pointer whitespace-nowrap"
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
