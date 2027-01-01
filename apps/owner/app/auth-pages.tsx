import Link from 'next/link';
import type { ReactNode } from 'react';
import Icon from './ui/petista-icon';

export default function AuthPage({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="auth-page">
      <aside className="auth-aside">
        <Link className="public-brand" href="/">
          <span className="brand-symbol"><Icon name="paw" /></span>
          PETISTA
        </Link>
        <div className="auth-aside-message">
          <p className="eyebrow">A calmer kind of pet care</p>
          <h1>More presence for the moments that matter.</h1>
          <p>Keep your pet profiles and the care around them thoughtfully organised in one place.</p>
        </div>
        <span className="auth-aside-footnote">PETISTA · CARE, BEAUTIFULLY CONNECTED</span>
      </aside>
      <section className="auth-main">
        <div className="auth-card">
          <Link className="auth-back-link" href="/">← Back to PETISTA</Link>
          <p className="eyebrow">OWNER ACCOUNT</p>
          <h2>{title}</h2>
          <p>{description}</p>
          {children}
        </div>
      </section>
    </main>
  );
}
