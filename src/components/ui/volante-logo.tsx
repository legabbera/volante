import React from 'react';

interface VolanteLogoProps {
  variant?: 'default' | 'white';
  compact?: boolean;
}

export function VolanteLogo({ variant = 'default', compact = false }: VolanteLogoProps) {
  const isWhite = variant === 'white';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`flex items-center justify-center rounded-xl shadow-md ${
          compact ? 'h-9 w-9' : 'h-10 w-10'
        } ${
          isWhite
            ? 'bg-white/15 text-amber-400 border border-white/20'
            : 'bg-accent-primary text-white'
        }`}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className={compact ? 'h-5 w-5' : 'h-6 w-6'}
          aria-hidden="true"
        >
          <circle cx="18" cy="18" r="13" stroke="currentColor" strokeWidth="2.8" />
          <circle cx="18" cy="18" r="3.4" fill="currentColor" />
          <path
            d="M6.5 16.5H14.5M21.5 16.5H29.5M18 21.5V30.5"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M11.5 9.5C15.5 7 20.5 7 24.5 9.5"
            stroke="#F59E0B"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="leading-none">
        <div
          className={`font-display text-lg font-extrabold tracking-tight ${
            isWhite ? 'text-white' : 'text-text-primary'
          }`}
        >
          VOLANTE
        </div>
        <div
          className={`mt-0.5 text-[10px] font-bold uppercase tracking-[0.2em] ${
            isWhite ? 'text-amber-300' : 'text-accent-primary'
          }`}
        >
          Auto Escola &amp; CFC
        </div>
      </div>
    </div>
  );
}
