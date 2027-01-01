import type { ReactNode } from 'react';
import Icon, { type IconName } from './petista-icon';

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <header className="page-heading">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {description && <p className="page-description">{description}</p>}
      </div>
      {actions && <div className="page-heading-actions">{actions}</div>}
    </header>
  );
}

export function FeatureArtwork({ icon }: { icon: IconName }) {
  return (
    <div className={`feature-art feature-art-${icon}`} aria-hidden="true">
      <span className="feature-art-orbit" />
      <span className="feature-art-primary"><Icon name={icon} /></span>
      <span className="feature-art-companion"><Icon name="paw" /></span>
      <span className="feature-art-spark-mark"><Icon name="spark" /></span>
    </div>
  );
}

export function Surface({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`surface ${className}`.trim()}>{children}</section>;
}

export function EmptyState({
  icon = 'paw',
  eyebrow,
  title,
  description,
  action,
}: {
  icon?: IconName;
  eyebrow?: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="empty-state">
      <span className="empty-state-icon"><Icon name={icon} /></span>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h3>{title}</h3>
      <p>{description}</p>
      {action && <div className="empty-state-action">{action}</div>}
    </div>
  );
}

export function BackendNotice({ title = 'This area is not connected yet', children }: { title?: string; children: ReactNode }) {
  return (
    <section className="backend-notice" role="note">
      <span className="backend-notice-icon"><Icon name="shield" /></span>
      <div><h3>{title}</h3><p>{children}</p></div>
    </section>
  );
}
