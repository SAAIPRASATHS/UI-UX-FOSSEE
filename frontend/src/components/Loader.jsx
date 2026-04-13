import './Loader.css';

function SkeletonBlock({ className }) {
  return <div className={`skeleton ${className || ''}`} />;
}

export function HeroSkeleton() {
  return (
    <div className="skeleton-hero container">
      <div className="skeleton-hero__left">
        <SkeletonBlock className="skeleton--badge" />
        <SkeletonBlock className="skeleton--heading" />
        <SkeletonBlock className="skeleton--heading-sm" />
        <SkeletonBlock className="skeleton--text" />
        <SkeletonBlock className="skeleton--text-short" />
        <div className="skeleton-hero__btns">
          <SkeletonBlock className="skeleton--btn" />
          <SkeletonBlock className="skeleton--btn" />
        </div>
      </div>
      <div className="skeleton-hero__right">
        <SkeletonBlock className="skeleton--card-large" />
      </div>
    </div>
  );
}

export function StatsSkeleton() {
  return (
    <div className="skeleton-stats container">
      {Array.from({ length: 4 }).map((_, i) => (
        <SkeletonBlock key={i} className="skeleton--stat" />
      ))}
    </div>
  );
}

export function WorkshopsSkeleton() {
  return (
    <div className="skeleton-workshops container">
      {Array.from({ length: 6 }).map((_, i) => (
        <SkeletonBlock key={i} className="skeleton--workshop" />
      ))}
    </div>
  );
}

export function EmptyState({ message, onAction, actionLabel }) {
  return (
    <div className="empty-state">
      <div className="empty-state__icon">📭</div>
      <h3 className="empty-state__title">{message || 'No workshops available'}</h3>
      <p className="empty-state__desc">
        Check back later or propose a new workshop to get started.
      </p>
      {onAction && (
        <button className="btn btn--primary btn--lg" onClick={onAction}>
          {actionLabel || 'Propose Workshop'}
        </button>
      )}
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="empty-state">
      <div className="empty-state__icon">⚠️</div>
      <h3 className="empty-state__title">{message || 'Something went wrong'}</h3>
      <p className="empty-state__desc">
        We couldn't load the workshops. Please try again.
      </p>
      {onRetry && (
        <button className="btn btn--primary btn--lg" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}
