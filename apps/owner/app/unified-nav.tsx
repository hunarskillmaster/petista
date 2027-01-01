import Link from 'next/link';

const ownerLinks = [
  ['Home','/dashboard'],['My Pets','/pets'],['Healthcare','/healthcare'],['Bookings','/bookings'],
  ['Explore','/marketplace'],['Community','/community'],['PETISTA AI','/petista-ai'],['PetMatch','/petmatch'],
  ['Notifications','/notifications'],['Profile & Settings','/settings'],
] as const;

export default function UnifiedNav({ provider=false }: { provider?: boolean }) {
  return <nav className="unified-nav" aria-label="PETISTA navigation">
    {ownerLinks.map(([label,href]) => <Link key={href} href={href}>{label}</Link>)}
    {provider && <Link href="/provider-studio">Provider Studio</Link>}
  </nav>;
}
