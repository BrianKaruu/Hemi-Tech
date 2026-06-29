'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/context/theme';
import Logo from './Logo';
import { UiIcon, SUN, MOON, MENU, CLOSE } from './Icon';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/portfolio' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Nav() {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50, backdropFilter: 'saturate(180%) blur(14px)', background: 'color-mix(in srgb,var(--bg) 80%,transparent)', borderBottom: '1px solid var(--border)' }}>
      <nav data-pad style={{ maxWidth: 1200, margin: '0 auto', padding: '14px 24px', display: 'flex', alignItems: 'center', gap: 18 }}>
        <Logo />

        <div data-nav-links style={{ display: 'flex', alignItems: 'center', gap: 4, marginLeft: 14 }}>
          {NAV_LINKS.map(({ label, href }) => (
            <Link key={href} href={href} style={{ background: 'none', border: 0, cursor: 'pointer', fontSize: 14.5, fontWeight: isActive(href) ? 700 : 500, color: isActive(href) ? 'var(--ink)' : 'var(--soft)', padding: '8px 13px', borderRadius: 8, transition: 'color .15s', textDecoration: 'none', display: 'inline-block' }}>
              {label}
            </Link>
          ))}
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
          <button onClick={toggleTheme} aria-label="Toggle dark mode" style={{ width: 38, height: 38, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--soft)', cursor: 'pointer', transition: '.15s' }}>
            <UiIcon d={theme === 'dark' ? SUN : MOON} size={18} sw={2} />
          </button>
          <Link href="/contact" data-hidesm style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '10px 18px', borderRadius: 10, border: 0, background: 'var(--ink)', color: 'var(--bg)', fontWeight: 600, fontSize: 14.5, cursor: 'pointer', textDecoration: 'none', transition: 'transform .15s,opacity .15s' }} className="hover-op">
            Get started
          </Link>
          <button data-mob onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu" style={{ display: 'none', width: 38, height: 38, alignItems: 'center', justifyContent: 'center', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)', cursor: 'pointer' }}>
            <UiIcon d={mobileOpen ? CLOSE : MENU} size={20} sw={2} />
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div style={{ borderTop: '1px solid var(--border)', padding: '10px 18px 18px', display: 'flex', flexDirection: 'column', gap: 2, animation: 'fadeIn .2s' }}>
          {NAV_LINKS.map(({ label, href }) => (
            <Link key={href} href={href} onClick={() => setMobileOpen(false)} style={{ textAlign: 'left', background: 'none', border: 0, cursor: 'pointer', fontSize: 16, fontWeight: 600, color: 'var(--soft)', padding: '13px 8px', borderRadius: 8, textDecoration: 'none', display: 'block' }}>
              {label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setMobileOpen(false)} style={{ marginTop: 8, padding: 13, borderRadius: 10, border: 0, background: 'var(--ink)', color: 'var(--bg)', fontWeight: 600, fontSize: 15, cursor: 'pointer', textAlign: 'center', textDecoration: 'none', display: 'block' }}>
            Get started
          </Link>
        </div>
      )}
    </header>
  );
}
