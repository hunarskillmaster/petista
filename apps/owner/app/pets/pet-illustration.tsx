function Illustration({ species }: { species: string }) {
  switch (species) {
    case 'dog':
      return (
        <>
          <path d="M31 30C19 14 8 22 15 43l7 17c-3 22 10 34 28 34s31-12 28-34l7-17c7-21-4-29-16-13-11-8-27-8-38 0Z" fill="#24364B" />
          <ellipse cx="39" cy="59" rx="3" ry="4" fill="#F4F8FC" />
          <ellipse cx="61" cy="59" rx="3" ry="4" fill="#F4F8FC" />
          <ellipse cx="50" cy="73" rx="12" ry="9" fill="#91BFEA" />
          <path d="M47 71c2-2 4-2 6 0v3h-6zM44 80c4 4 8 4 12 0" fill="none" stroke="#24364B" strokeLinecap="round" strokeWidth="2" />
        </>
      );
    case 'cat':
      return (
        <>
          <path d="m24 36-1-20 21 12a31 31 0 0 1 12 0l21-12-1 20c8 9 10 18 8 29-3 15-16 24-39 24S9 80 6 65c-2-11 0-20 8-29Z" fill="#24364B" transform="translate(8 0)" />
          <path d="M35 56c4-4 8-4 12 0m8 0c4-4 8-4 12 0" fill="none" stroke="#F4F8FC" strokeLinecap="round" strokeWidth="3" />
          <path d="m46 68 4-3 4 3-4 4z" fill="#D6B878" />
          <path d="M50 72c-3 5-7 6-11 4m11-4c3 5 7 6 11 4" fill="none" stroke="#F4F8FC" strokeLinecap="round" strokeWidth="2" />
        </>
      );
    case 'bird':
      return (
        <>
          <path d="M25 59c0-20 12-34 29-34 16 0 26 13 26 31 0 16-11 27-29 27-16 0-26-9-26-24Z" fill="#91BFEA" stroke="#24364B" strokeWidth="4" />
          <path d="M53 52c-7 10-12 20-12 31 13-4 23-13 27-26" fill="#D6B878" stroke="#24364B" strokeLinejoin="round" strokeWidth="3" />
          <circle cx="63" cy="43" r="3" fill="#24364B" />
          <path d="m77 48 14 5-13 8" fill="#D6B878" stroke="#24364B" strokeLinejoin="round" strokeWidth="3" />
          <path d="M42 84v7m18-7v7" stroke="#24364B" strokeLinecap="round" strokeWidth="3" />
        </>
      );
    case 'fish':
      return (
        <>
          <ellipse cx="46" cy="52" rx="30" ry="21" fill="#91BFEA" stroke="#24364B" strokeWidth="4" />
          <path d="m73 52 19-16v32L73 52Z" fill="#D6B878" stroke="#24364B" strokeLinejoin="round" strokeWidth="4" />
          <path d="M36 34c8 8 8 28 0 36m14-39c8 10 8 28 0 39" fill="none" stroke="#F4F8FC" strokeWidth="3" />
          <circle cx="29" cy="48" r="3" fill="#24364B" />
        </>
      );
    case 'reptile':
      return (
        <>
          <path d="M25 57c0-13 11-23 26-23h12c8 0 13 5 13 12s-5 12-13 12H52c-9 0-13 5-16 11l-8 11m38-22 9 13m-26-13-3 14" fill="none" stroke="#24364B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="8" />
          <path d="M40 47c11-9 21-9 30-3" fill="none" stroke="#91BFEA" strokeLinecap="round" strokeWidth="5" />
          <circle cx="67" cy="43" r="2.5" fill="#D6B878" />
          <circle cx="55" cy="45" r="2" fill="#D6B878" />
        </>
      );
    case 'small_mammal':
      return (
        <>
          <ellipse cx="50" cy="62" rx="32" ry="26" fill="#F4F8FC" stroke="#24364B" strokeWidth="4" />
          <circle cx="32" cy="42" r="12" fill="#91BFEA" stroke="#24364B" strokeWidth="4" />
          <circle cx="68" cy="42" r="12" fill="#91BFEA" stroke="#24364B" strokeWidth="4" />
          <circle cx="41" cy="58" r="3" fill="#24364B" />
          <circle cx="59" cy="58" r="3" fill="#24364B" />
          <ellipse cx="50" cy="69" rx="12" ry="8" fill="#D6B878" />
          <path d="m47 67 3-2 3 2-3 3zM50 71v4m0-4c-3 4-6 4-8 2m8-2c3 4 6 4 8 2" fill="none" stroke="#24364B" strokeLinecap="round" strokeWidth="2" />
        </>
      );
    case 'rabbit':
      return (
        <>
          <path d="M37 48c-12-31-5-41 5-40 11 1 14 17 13 39m8 1c-3-28 2-40 13-39 13 2 15 16 6 42" fill="#91BFEA" stroke="#24364B" strokeLinejoin="round" strokeWidth="4" />
          <path d="M44 42c-5-18-4-25 0-26 5-1 8 10 9 25m12 1c0-16 2-25 7-25 5 1 4 11 1 27" fill="none" stroke="#F4F8FC" strokeLinecap="round" strokeWidth="3" />
          <ellipse cx="51" cy="66" rx="30" ry="24" fill="#F4F8FC" stroke="#24364B" strokeWidth="4" />
          <circle cx="41" cy="62" r="3" fill="#24364B" />
          <circle cx="61" cy="62" r="3" fill="#24364B" />
          <path d="m47 72 4-3 4 3-4 4zM51 76v4m0-4c-3 4-7 4-10 2m10-2c3 4 7 4 10 2" fill="none" stroke="#24364B" strokeLinecap="round" strokeWidth="2" />
        </>
      );
    case 'hamster':
      return (
        <>
          <circle cx="33" cy="43" r="11" fill="#D6B878" stroke="#24364B" strokeWidth="4" />
          <circle cx="67" cy="43" r="11" fill="#D6B878" stroke="#24364B" strokeWidth="4" />
          <ellipse cx="50" cy="63" rx="31" ry="27" fill="#D6B878" stroke="#24364B" strokeWidth="4" />
          <ellipse cx="50" cy="70" rx="20" ry="15" fill="#F4F8FC" />
          <circle cx="40" cy="59" r="3" fill="#24364B" />
          <circle cx="60" cy="59" r="3" fill="#24364B" />
          <path d="m47 69 3-2 3 2-3 3zM50 72v4m0-4c-3 4-6 4-8 2m8-2c3 4 6 4 8 2" fill="none" stroke="#24364B" strokeLinecap="round" strokeWidth="2" />
        </>
      );
    case 'guinea_pig':
      return (
        <>
          <path d="M20 62c0-17 12-27 30-27h12c15 0 23 10 23 24 0 16-12 26-31 26H44c-15 0-24-8-24-23Z" fill="#F4F8FC" stroke="#24364B" strokeWidth="4" />
          <path d="M30 40c8-8 18-8 27-1-2 11-10 17-22 17-5-4-7-9-5-16Z" fill="#D6B878" />
          <circle cx="36" cy="59" r="3" fill="#24364B" />
          <circle cx="72" cy="58" r="3" fill="#24364B" />
          <path d="m76 65 5 3-5 3z" fill="#D6B878" />
          <path d="M39 82v5m38-5v5" stroke="#24364B" strokeLinecap="round" strokeWidth="4" />
        </>
      );
    case 'ferret':
      return (
        <>
          <path d="M17 67c9-18 21-27 39-26 14 1 21 10 19 21-2 11-12 18-27 17-10-1-17 3-22 10-5 7-15 4-14-4 1-6 5-12 12-18Z" fill="#F4F8FC" stroke="#24364B" strokeLinejoin="round" strokeWidth="4" />
          <path d="M72 63c7-5 14-5 19 0" fill="none" stroke="#24364B" strokeLinecap="round" strokeWidth="4" />
          <path d="M35 48c4 8 4 15 0 22m17-28c4 10 4 20 0 29" fill="none" stroke="#D6B878" strokeLinecap="round" strokeWidth="7" />
          <circle cx="69" cy="57" r="2.5" fill="#24364B" />
          <path d="M31 82v6m34-8v7" stroke="#24364B" strokeLinecap="round" strokeWidth="4" />
        </>
      );
    case 'turtle':
      return (
        <>
          <path d="m37 47-13-9-5 13 13 8m32-12 13-9 5 13-13 8M38 72 25 82l-3 10 17-8m25-12 13 10 3 10-17-8" fill="#91BFEA" stroke="#24364B" strokeLinejoin="round" strokeWidth="4" />
          <ellipse cx="50" cy="61" rx="28" ry="23" fill="#D6B878" stroke="#24364B" strokeWidth="4" />
          <path d="M50 39v44M24 60h52M34 45l16 15 16-15M34 76l16-16 16 16" fill="none" stroke="#24364B" strokeWidth="2.5" />
          <path d="M77 59c5-9 13-12 18-7 5 6 1 17-7 20-5 2-10-2-11-7Z" fill="#91BFEA" stroke="#24364B" strokeWidth="4" />
          <circle cx="86" cy="58" r="2" fill="#24364B" />
        </>
      );
    case 'amphibian':
      return (
        <>
          <path d="M20 57c0-18 13-29 30-29s30 11 30 29c0 18-12 28-30 28S20 75 20 57Z" fill="#91BFEA" stroke="#24364B" strokeWidth="4" />
          <circle cx="36" cy="36" r="11" fill="#F4F8FC" stroke="#24364B" strokeWidth="4" />
          <circle cx="64" cy="36" r="11" fill="#F4F8FC" stroke="#24364B" strokeWidth="4" />
          <circle cx="36" cy="37" r="3" fill="#24364B" />
          <circle cx="64" cy="37" r="3" fill="#24364B" />
          <path d="M39 66c7 8 15 8 22 0" fill="none" stroke="#24364B" strokeLinecap="round" strokeWidth="3" />
        </>
      );
    default:
      return (
        <>
          <path d="M18 58c0-19 14-33 32-33s32 14 32 33-14 32-32 32S18 77 18 58Z" fill="#91BFEA" stroke="#24364B" strokeWidth="4" />
          <path d="M31 58c8-10 30-10 38 0-8 10-30 10-38 0Z" fill="#F4F8FC" stroke="#24364B" strokeWidth="3" />
          <circle cx="50" cy="58" r="7" fill="#D6B878" stroke="#24364B" strokeWidth="3" />
          <circle cx="50" cy="58" r="2.5" fill="#24364B" />
          <path d="M29 35 20 25m51 10 9-10M29 81l-9 10m51-10 9 10" fill="none" stroke="#24364B" strokeLinecap="round" strokeWidth="4" />
        </>
      );
  }
}

function resolveIllustrationSpecies(species: string, variant?: string) {
  const detail = variant?.trim().toLowerCase() ?? '';
  if (detail.includes('guinea')) return 'guinea_pig';
  if (detail.includes('hamster')) return 'hamster';
  if (detail.includes('ferret')) return 'ferret';
  if (detail.includes('rabbit') || detail.includes('bunny')) return 'rabbit';
  if (detail.includes('turtle') || detail.includes('tortoise')) return 'turtle';
  return species;
}

export default function PetIllustration({
  species,
  variant,
  className,
  label,
}: {
  species: string;
  variant?: string | null;
  className?: string;
  label?: string;
}) {
  const illustrationSpecies = resolveIllustrationSpecies(species, variant ?? undefined);
  return (
    <span
      className={`pet-illustration pet-illustration--${illustrationSpecies}${className ? ` ${className}` : ''}`}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
    >
      <svg viewBox="0 0 100 100" focusable="false" aria-hidden="true">
        <Illustration species={illustrationSpecies} />
      </svg>
    </span>
  );
}
