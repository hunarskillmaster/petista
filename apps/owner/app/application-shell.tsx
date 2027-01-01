'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import type { PetistaRole } from '@petista/authentication';
import Icon, { type IconName } from './ui/petista-icon';

type NavigationItem = {
  label: string;
  href: string;
  icon: IconName;
  description: string;
};

const navigation: NavigationItem[] = [
  { label: 'Overview', href: '/dashboard', icon: 'grid', description: 'Your owner home' },
  { label: 'My pets', href: '/pets', icon: 'paw', description: 'Pet profiles' },
  { label: 'PetMatch', href: '/petmatch', icon: 'paw', description: 'Explore pet categories with a short quiz' },
  { label: 'Healthcare', href: '/healthcare', icon: 'health', description: 'Health and care records' },
  { label: 'Explore', href: '/marketplace', icon: 'search', description: 'Discover services, places, and activities' },
  { label: 'Bookings', href: '/bookings', icon: 'calendar', description: 'Appointments and requests' },
  { label: 'Community', href: '/community', icon: 'community', description: 'Owner discussions, groups, and playdates' },
  { label: 'PETISTA AI', href: '/petista-ai', icon: 'spark', description: 'Pet-care assistant' },
];

const secondaryNavigation: NavigationItem[] = [
  { label: 'Notifications', href: '/notifications', icon: 'bell', description: 'Account updates' },
  { label: 'My profile', href: '/profile', icon: 'user', description: 'Personal details and addresses' },
  { label: 'Settings', href: '/settings', icon: 'settings', description: 'Account preferences' },
];

const pageTitles = [...navigation, ...secondaryNavigation];

export default function ApplicationShell({
  displayName,
  email,
  avatarUrl,
  roles,
  children,
}: {
  displayName: string;
  email: string;
  avatarUrl: string | null;
  roles: PetistaRole[];
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const items = useMemo(() => {
    const items = [...navigation, ...secondaryNavigation];
    if (roles.includes('provider')) {
      items.push({
        label: 'Provider Studio',
        href: '/provider-studio',
        icon: 'grid',
        description: 'Verified provider workspace',
      });
    }
    return items;
  }, [roles]);
  const results = search.trim()
    ? items.filter((item) => `${item.label} ${item.description}`.toLowerCase().includes(search.trim().toLowerCase()))
    : [];
  const pageTitle = pageTitles.find((item) => pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(`${item.href}/`)))?.label
    ?? (pathname === '/provider-studio' ? 'Provider Studio' : pathname === '/provider-onboarding' ? 'Provider verification' : pathname === '/onboarding' ? 'Welcome' : pathname.startsWith('/pets/') ? 'Pet profile' : 'PETISTA');
  const initials = displayName.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('') || 'P';

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  function navigateToFirstResult(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (results[0]) {
      router.push(results[0].href);
      setSearch('');
    }
  }

  function renderLinks(itemsToRender: NavigationItem[]) {
    return itemsToRender.map((item) => {
      const active = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(`${item.href}/`));
      return (
        <Link
          aria-current={active ? 'page' : undefined}
          className="sidebar-link"
          href={item.href}
          key={item.href}
          onClick={() => setMobileOpen(false)}
          title={collapsed ? item.label : undefined}
        >
          <Icon name={item.icon} className="sidebar-icon" />
          <span className="sidebar-link-label">{item.label}</span>
          {active && <span className="sidebar-active-mark" />}
        </Link>
      );
    });
  }

  return (
    <div className={`app-frame${collapsed ? ' sidebar-collapsed' : ''}${mobileOpen ? ' mobile-nav-open' : ''}`}>
      {mobileOpen && <button aria-label="Close navigation" className="mobile-nav-backdrop" onClick={() => setMobileOpen(false)} />}
      <aside className="app-sidebar" aria-label="Main navigation">
        <Link className="sidebar-brand" href="/dashboard" aria-label="PETISTA overview">
          <span className="brand-symbol"><Icon name="paw" /></span>
          <span className="sidebar-brand-name">PETISTA</span>
        </Link>
        <div className="sidebar-section-label">WORKSPACE</div>
        <nav className="sidebar-nav" aria-label="Workspace">
          {renderLinks(navigation)}
        </nav>
        <div className="sidebar-section-label sidebar-section-secondary">YOUR ACCOUNT</div>
        <nav className="sidebar-nav" aria-label="Your account">
          {renderLinks(secondaryNavigation)}
          {roles.includes('provider') && renderLinks([{
            label: 'Provider Studio',
            href: '/provider-studio',
            icon: 'grid',
            description: 'Verified provider workspace',
          }])}
        </nav>
        <div className="sidebar-bottom">
          {!roles.includes('provider') && (
            <Link href="/provider-onboarding" className="provider-invite">
              <span className="provider-invite-icon"><Icon name="shield" /></span>
              <span className="sidebar-link-label"><strong>Offer pet care?</strong><small>Request provider access</small></span>
              <Icon name="chevron" className="provider-invite-chevron" />
            </Link>
          )}
          <button className="sidebar-collapse" type="button" onClick={() => setCollapsed((value) => !value)} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
            <Icon name="chevron" className={collapsed ? 'collapse-chevron reversed' : 'collapse-chevron'} />
            <span className="sidebar-link-label">{collapsed ? 'Expand' : 'Collapse sidebar'}</span>
          </button>
        </div>
      </aside>

      <div className="app-main">
        <header className="app-topbar">
          <button className="mobile-menu-button" type="button" aria-label="Open navigation" onClick={() => setMobileOpen(true)}>
            <Icon name="menu" />
          </button>
          <div className="topbar-heading">
            <span className="topbar-eyebrow">OWNER WORKSPACE</span>
            <h1>{pageTitle}</h1>
          </div>
          <div className="topbar-actions">
            <div className="global-search-wrap">
              <form className="global-search" role="search" onSubmit={navigateToFirstResult}>
                <Icon name="search" />
                <input
                  aria-label="Search PETISTA pages"
                  autoComplete="off"
                  onBlur={() => window.setTimeout(() => setSearchOpen(false), 120)}
                  onChange={(event) => setSearch(event.target.value)}
                  onFocus={() => setSearchOpen(true)}
                  placeholder="Search PETISTA"
                  value={search}
                />
              </form>
              {searchOpen && search.trim() && (
                <div className="search-results" role="region" aria-label="Matching pages">
                  {results.length ? results.map((item) => (
                    <Link href={item.href} key={item.href} onMouseDown={(event) => event.preventDefault()} onClick={() => setSearch('')}>
                      <Icon name={item.icon} />
                      <span><strong>{item.label}</strong><small>{item.description}</small></span>
                      <Icon name="arrow" className="search-result-arrow" />
                    </Link>
                  )) : <p>No matching PETISTA pages.</p>}
                </div>
              )}
            </div>
            <Link className="topbar-icon-link" href="/notifications" aria-label="Notifications">
              <Icon name="bell" />
            </Link>
            <details className="account-menu">
              <summary aria-label="Open account menu">
                <span className="avatar">{avatarUrl ? <img src={avatarUrl} alt="" /> : initials}</span>
                <span className="account-name">{displayName}</span>
                <Icon name="chevron" className="account-chevron" />
              </summary>
              <div className="account-menu-panel">
                <div className="account-menu-identity"><strong>{displayName}</strong><span>{email}</span></div>
                {roles.includes('provider') && (
                  <form action="/auth/experience" method="post" className="experience-switcher">
                    <label htmlFor="shell-experience">Experience</label>
                    <select id="shell-experience" name="experience" defaultValue={pathname.startsWith('/provider-studio') ? 'provider' : 'owner'}>
                      <option value="owner">Owner</option>
                      <option value="provider">Provider</option>
                    </select>
                    <button type="submit">Switch experience</button>
                  </form>
                )}
                <Link href="/profile"><Icon name="user" />My profile</Link>
                <Link href="/settings"><Icon name="settings" />Settings</Link>
                <form action="/auth/sign-out" method="post">
                  <button type="submit"><Icon name="arrow" />Sign out</button>
                </form>
              </div>
            </details>
          </div>
        </header>
        <main className="workspace-main">{children}</main>
      </div>
    </div>
  );
}
