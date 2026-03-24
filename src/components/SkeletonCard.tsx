'use client';

export function SkeletonCard({ variant = 'artist' }: { variant?: 'artist' | 'salon' | 'list' }) {
  if (variant === 'artist') {
    return (
      <div className="w-44 shrink-0 bg-white rounded-2xl overflow-hidden card-shadow">
        <div className="h-36 shimmer" />
        <div className="px-3 pt-4 pb-3 space-y-2">
          <div className="h-3.5 shimmer rounded-lg w-3/4" />
          <div className="h-3 shimmer rounded-lg w-1/2" />
          <div className="h-3 shimmer rounded-lg w-full" />
        </div>
      </div>
    );
  }

  if (variant === 'salon') {
    return (
      <div className="bg-white rounded-2xl overflow-hidden card-shadow">
        <div className="h-40 shimmer" />
        <div className="px-4 py-3 space-y-2">
          <div className="h-4 shimmer rounded-lg w-2/3" />
          <div className="h-3 shimmer rounded-lg w-full" />
          <div className="h-3 shimmer rounded-lg w-1/2" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 bg-white rounded-2xl p-3 card-shadow">
      <div className="w-20 h-20 rounded-xl shimmer shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-4 shimmer rounded-lg w-3/4" />
        <div className="h-3 shimmer rounded-lg w-1/2" />
        <div className="h-3 shimmer rounded-lg w-full" />
      </div>
    </div>
  );
}

export function SkeletonList({ count = 4, variant = 'list' }: { count?: number; variant?: 'artist' | 'salon' | 'list' }) {
  return (
    <div className={variant === 'artist' ? 'flex gap-3 overflow-x-auto scrollbar-hide pb-1' : 'space-y-3'}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} variant={variant} />
      ))}
    </div>
  );
}
