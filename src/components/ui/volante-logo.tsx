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
        className={`flex items-center justify-center rounded-xl p-1 shadow-md ${
          compact ? 'h-9 w-9' : 'h-10 w-10'
        } ${
          isWhite
            ? 'bg-white/15 border border-white/20 backdrop-blur-sm'
            : 'bg-[#1f130b] border border-[#af8e38]/40'
        }`}
      >
        <img
          src="/logo-volante.png"
          alt="Logo Auto Escola Volante"
          className="h-full w-full object-contain"
        />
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
            isWhite ? 'text-[#e9d721]' : 'text-accent-primary'
          }`}
        >
          Auto Escola &amp; CFC
        </div>
      </div>
    </div>
  );
}
