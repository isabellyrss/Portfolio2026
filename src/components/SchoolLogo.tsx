import React from 'react';

interface SchoolLogoProps {
  variant?: 'icon' | 'full' | 'compact';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function SchoolLogo({ variant = 'full', className = '', size = 'md' }: SchoolLogoProps) {
  // Logo stripes colors
  const colors = [
    '#0f3c8a', // Deep Blue
    '#1d70b8', // Royal Blue
    '#00a3a6', // Teal
    '#5fa83b', // Green
    '#f2b822', // Gold/Yellow
  ];

  // Render the 5 nested book-like stripes
  const renderStripes = (width: string | number = '100%', height: string | number = '100%') => {
    return (
      <svg
        viewBox="0 0 300 110"
        width={width}
        height={height}
        className="overflow-visible"
        aria-hidden="true"
      >
        {colors.map((color, i) => {
          // Beautiful mathematically tapered nested wings
          const xStart = 40 + i * 3.5;
          const xEnd = 260 - i * 3.5;
          const yStart = 20 + i * 8.5;
          const yEnd = 20 + i * 8.5;
          const xCenter = 150;
          const yCenter = 64 + i * 8.5;
          
          // Control points for the quadratic bezier curves
          const cpX1 = 95 + i * 1.5;
          const cpY1 = 40 + i * 8.5;
          const cpX2 = 205 - i * 1.5;
          const cpY2 = 40 + i * 8.5;

          const pathData = `M ${xStart},${yStart} Q ${cpX1},${cpY1} ${xCenter},${yCenter} Q ${cpX2},${cpY2} ${xEnd},${yEnd}`;

          return (
            <path
              key={i}
              d={pathData}
              stroke={color}
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              className="transition-all duration-300 hover:stroke-indigo-400"
            />
          );
        })}
      </svg>
    );
  };

  if (variant === 'icon') {
    const iconSizes = {
      sm: 'h-8 w-8',
      md: 'h-10 w-10',
      lg: 'h-12 w-12',
      xl: 'h-16 w-16',
    };

    return (
      <div 
        className={`flex items-center justify-center rounded-xl bg-slate-50 p-1.5 shadow-sm border border-slate-100 dark:bg-slate-900/60 dark:border-white/5 transition-all duration-300 hover:shadow-md ${iconSizes[size]} ${className}`}
      >
        {renderStripes('100%', '100%')}
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-1.5 shadow-sm border border-slate-100 dark:bg-slate-900/60 dark:border-white/5">
          {renderStripes('100%', '100%')}
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-black tracking-tight text-slate-900 dark:text-white uppercase leading-none">
            Unidade Polo
          </span>
          <span className="text-[9px] font-semibold text-slate-500 dark:text-slate-400 mt-0.5 leading-none">
            Arapongas - PR
          </span>
        </div>
      </div>
    );
  }

  // Full high-fidelity version (Variant === 'full')
  const containerWidths = {
    sm: 'max-w-xs p-4',
    md: 'max-w-sm p-6',
    lg: 'max-w-md p-8',
    xl: 'max-w-lg p-10',
  };

  return (
    <div 
      className={`flex flex-col items-center justify-center text-center rounded-2xl border border-slate-200/80 bg-white/70 backdrop-blur-sm shadow-sm dark:border-white/5 dark:bg-slate-900/40 transition-all duration-350 hover:shadow-md ${containerWidths[size]} ${className}`}
    >
      {/* Upper typography - school name */}
      <div className="flex flex-col items-center justify-center select-none">
        <h2 className="text-2xl font-black tracking-widest text-slate-900 dark:text-white leading-none uppercase font-display">
          Unidade
        </h2>
        <h2 className="text-3xl font-black tracking-[0.25em] text-slate-900 dark:text-white leading-none uppercase mt-1 font-display pl-2">
          Polo
        </h2>
      </div>

      {/* Center stripes acting as the curved book base */}
      <div className="my-2.5 flex justify-center w-full max-w-[200px] select-none">
        {renderStripes(260, 96)}
      </div>

      {/* Bottom typography - education levels */}
      <div className="flex flex-col items-center justify-center select-none pt-1">
        <p className="text-[10px] font-bold tracking-[0.2em] text-slate-600 dark:text-slate-300 uppercase leading-normal">
          Ensino Fundamental
        </p>
        <p className="text-[10px] font-bold tracking-[0.2em] text-slate-500 dark:text-slate-400 uppercase leading-normal mt-0.5">
          Médio e Profissional
        </p>
      </div>
    </div>
  );
}
