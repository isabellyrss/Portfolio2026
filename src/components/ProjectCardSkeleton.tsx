import React from 'react';

interface ProjectCardSkeletonProps {
  key?: number | string;
  index?: number;
  viewMode?: 'grid' | 'list';
}

export default function ProjectCardSkeleton({ index = 0, viewMode = 'grid' }: ProjectCardSkeletonProps) {
  if (viewMode === 'list') {
    return (
      <div
        className="relative flex flex-col md:flex-row md:items-center justify-between gap-4 overflow-hidden rounded-xl border border-slate-200 bg-white p-4 backdrop-blur-sm shadow-sm dark:border-white/5 dark:bg-slate-900/50"
        style={{
          animationDelay: `${index * 50}ms`,
        }}
      >
        {/* Background ambient shimmer overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-100/10 to-transparent dark:via-white/5 animate-shimmer pointer-events-none" />

        <div className="animate-pulse flex flex-col md:flex-row md:items-center gap-4 flex-1">
          {/* Top category bar skeleton */}
          <div className="shrink-0">
            <div className="h-5 w-28 rounded-full bg-slate-200/80 dark:bg-slate-800/80" />
          </div>

          {/* Title & Description skeleton */}
          <div className="flex-1 space-y-2 min-w-0">
            <div className="h-4 w-40 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-3 w-full max-w-md rounded bg-slate-250/70 dark:bg-slate-800/50" />
          </div>
        </div>

        {/* Actions footer skeleton */}
        <div className="flex gap-2 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-white/5 animate-pulse shrink-0">
          <div className="h-8 w-24 rounded-lg bg-slate-200 dark:bg-slate-800" />
          <div className="h-8 w-24 rounded-lg bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 backdrop-blur-sm shadow-sm dark:border-white/5 dark:bg-slate-900/50"
      style={{
        animationDelay: `${index * 75}ms`,
      }}
    >
      {/* Background ambient shimmer overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-100/10 to-transparent dark:via-white/5 animate-shimmer pointer-events-none" />

      <div className="animate-pulse space-y-4">
        {/* Top category bar skeleton */}
        <div className="flex items-center justify-between">
          <div className="h-5 w-28 rounded-full bg-slate-200/80 dark:bg-slate-800/80" />
        </div>

        {/* Title skeleton */}
        <div className="space-y-2 mt-2">
          <div className="h-5 w-5/6 rounded bg-slate-200 dark:bg-slate-800" />
        </div>

        {/* Description skeleton - 3 lines */}
        <div className="space-y-2 mt-4">
          <div className="h-3 w-full rounded bg-slate-250/70 dark:bg-slate-800/50" />
          <div className="h-3 w-11/12 rounded bg-slate-250/70 dark:bg-slate-800/50" />
          <div className="h-3 w-4/5 rounded bg-slate-250/70 dark:bg-slate-800/50" />
        </div>
      </div>

      {/* Actions footer skeleton */}
      <div className="mt-6 flex gap-2 pt-4 border-t border-slate-100 dark:border-white/5 animate-pulse">
        {/* Copy button skeleton */}
        <div className="h-8 w-24 rounded-lg bg-slate-200 dark:bg-slate-800" />
        {/* Primary button skeleton */}
        <div className="h-8 flex-1 rounded-lg bg-slate-200 dark:bg-slate-800" />
      </div>
    </div>
  );
}
