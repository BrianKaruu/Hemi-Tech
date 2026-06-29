'use client';
import { useState } from 'react';
import Link from 'next/link';
import Logo from './Logo';

const FOOTER_COLS = [
  { title: 'Services', items: [{ label: 'Website Development', href: '/services/web' }, { label: 'SEO', href: '/services/seo' }, { label: 'Digital Marketing', href: '/services/marketing' }, { label: 'E-commerce', href: '/services/ecommerce' }] },
  { title: 'Company', items: [{ label: 'About', href: '/about' }, { label: 'Portfolio', href: '/portfolio' }, { label: 'Pricing', href: '/pricing' }, { label: 'Blog', href: '/blog' }] },
  { title: 'Get in touch', items: [{ label: 'Contact us', href: '/contact' }, { label: 'Book a call', href: '/contact' }, { label: '+49 30 1234 5678', href: '/contact' }, { label: 'hello@hemi.tech', href: '/contact' }] },
];

export default function Footer() {
  const [email, setEmail] = useState('');

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setEmail('');
    alert('You\'re subscribed! Thanks for joining.');
  };

  return (
    <footer style={{ borderTop: '1px solid var(--border)', background: 'var(--bg2)' }}>
      <div data-pad style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px 30px' }}>
        <div data-stack-2 style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr 1fr', gap: '40px 24px' }}>
          <div style={{ maxWidth: 300 }}>
            <div style={{ marginBottom: 16 }}><Logo size="sm" /></div>
            <p style={{ fontSize: 14, color: 'var(--soft)', lineHeight: 1.6, margin: '0 0 18px' }}>
              Helping Berlin&apos;s small &amp; medium businesses go digital — simply and affordably.
            </p>
            <div style={{ display: 'flex', gap: 9 }}>
              {['Instagram', 'LinkedIn', 'Facebook', 'X'].map((s) => (
                <a key={s} href="#" aria-label={s} style={{ width: 36, height: 36, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--soft)', transition: '.15s', fontSize: 12, fontWeight: 600 }}>
                  {s[0]}
                </a>
              ))}
            </div>
          </div>
          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <div style={{ fontWeight: 700, fontSize: 13, letterSpacing: '.04em', textTransform: 'uppercase', color: 'var(--ink)', marginBottom: 16 }}>{col.title}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                {col.items.map((it) => (
                  <Link key={it.label} href={it.href} style={{ fontSize: 14, color: 'var(--soft)', transition: 'color .15s' }}>{it.label}</Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 48, padding: 28, borderRadius: 16, border: '1px solid var(--border)', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 18 }}>Subscribe to our newsletter</div>
            <div style={{ fontSize: 14, color: 'var(--soft)', marginTop: 4 }}>Practical tips on going digital — once a month, no spam.</div>
          </div>
          <form onSubmit={subscribe} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="you@business.de" aria-label="Email" style={{ padding: '12px 16px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--ink)', fontSize: 14, minWidth: 220, fontFamily: 'inherit', outline: 'none' }} />
            <button type="submit" style={{ padding: '12px 22px', borderRadius: 10, border: 0, background: 'var(--ink)', color: 'var(--bg)', fontWeight: 600, fontSize: 14, cursor: 'pointer', whiteSpace: 'nowrap' }}>Subscribe</button>
          </form>
        </div>

        <div style={{ marginTop: 34, paddingTop: 24, borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap', fontSize: 13, color: 'var(--muted)' }}>
          <span>© 2026 Hemi Technologies · Berlin, Germany</span>
          <span style={{ display: 'flex', gap: 18 }}>
            <Link href="/admin" style={{ color: 'var(--muted)' }}>Admin</Link>
            <a href="#" style={{ color: 'var(--muted)' }}>Privacy</a>
            <a href="#" style={{ color: 'var(--muted)' }}>Imprint</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
