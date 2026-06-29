import Link from 'next/link';

export default function Logo({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const w = size === 'sm' ? 24 : 30;
  const h = size === 'sm' ? 22 : 27;
  const titleSize = size === 'sm' ? 16 : 18;
  const subSize = size === 'sm' ? 7.5 : 8.5;

  return (
    <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 11, textDecoration: 'none' }}>
      <svg viewBox="0 0 44 40" width={w} height={h} aria-hidden="true">
        <defs>
          <linearGradient id="hg-logo" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--accent)" />
            <stop offset="1" stopColor="var(--accent2)" />
          </linearGradient>
        </defs>
        <g fill="url(#hg-logo)">
          <rect x="13" y="6" width="6" height="28" rx="1.5" />
          <rect x="25" y="6" width="6" height="28" rx="1.5" />
          <rect x="17" y="17" width="10" height="6" rx="1.5" />
        </g>
        <g fill="var(--accent2)">
          <rect x="2" y="6" width="4.2" height="4.2" rx="1" />
          <rect x="7.5" y="2.5" width="3" height="3" rx="1" opacity=".75" />
          <rect x="2.5" y="13.5" width="3" height="3" rx="1" opacity=".55" />
          <rect x="8.5" y="11" width="2.4" height="2.4" rx=".8" opacity=".4" />
        </g>
      </svg>
      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1, textAlign: 'left' }}>
        <span style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: titleSize, letterSpacing: '.04em', color: 'var(--ink)' }}>HEMI</span>
        <span style={{ fontSize: subSize, letterSpacing: '.34em', color: 'var(--muted)', fontWeight: 600, marginTop: 2 }}>TECHNOLOGIES</span>
      </span>
    </Link>
  );
}
