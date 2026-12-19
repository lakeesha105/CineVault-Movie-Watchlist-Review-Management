// Skeleton placeholders that match the shape of the real content.

export const PosterGridSkeleton = ({ count = 10 }) => (
  <div className="grid grid-cols-2 items-stretch gap-gutter-md md:grid-cols-3 lg:gap-gutter-lg xl:grid-cols-5" role="status" aria-label="Loading movies">
    {Array.from({ length: count }, (_, i) => (
      <div key={i} className="overflow-hidden rounded-md border border-outline bg-surface-card">
        <div className="cv-skeleton aspect-[2/3] !bg-surface-secondary" />
        <div className="flex flex-col gap-2 p-gutter-md">
          <div className="cv-skeleton h-4 w-3/4 rounded-sm !bg-surface-elevated" />
          <div className="cv-skeleton h-3 w-1/2 rounded-sm !bg-surface-elevated" />
        </div>
      </div>
    ))}
  </div>
);

export const CardRowSkeleton = ({ count = 3 }) => (
  <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3" role="status" aria-label="Loading">
    {Array.from({ length: count }, (_, i) => <div key={i} className="cv-skeleton h-44 rounded-md border border-outline" />)}
  </div>
);

export const StatCardsSkeleton = ({ count = 4 }) => (
  <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 xl:grid-cols-4 lg:gap-gutter-lg" role="status" aria-label="Loading statistics">
    {Array.from({ length: count }, (_, i) => <div key={i} className="cv-skeleton h-36 rounded-md border border-outline" />)}
  </div>
);

export const BlockSkeleton = ({ className = "h-64" }) => <div role="status" aria-label="Loading" className={`cv-skeleton rounded-md border border-outline ${className}`} />;
