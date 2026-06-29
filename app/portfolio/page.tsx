'use client';
import { useState } from 'react';
import Link from 'next/link';
import { UiIcon, TREND } from '@/components/Icon';
import { PORTFOLIO } from '@/lib/data';

const CATS = ['All', 'Hospitality', 'Retail', 'Health', 'Trades', 'Wellness'];

export default function PortfolioPage() {
  const [filter, setFilter] = useState('All');
  const items = filter === 'All' ? PORTFOLIO : PORTFOLIO.filter(p => p.cat === filter);

  return (
    <main>
      <section data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '66px 24px 12px' }}>
        <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '.04em', color: 'var(--accent)', marginBottom: 14 }}>OUR WORK</div>
        <h1 data-h1 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 48, lineHeight: 1.08, letterSpacing: '-.02em', margin: '0 0 18px', maxWidth: 760 }}>Real businesses. Real results.</h1>
        <p style={{ fontSize: 18, color: 'var(--soft)', lineHeight: 1.6, maxWidth: 620, margin: 0 }}>A selection of recent projects across hospitality, retail, health and trades — each with measurable impact on the bottom line.</p>
      </section>

      <section data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '30px 24px 6px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
          {CATS.map(c => (
            <button key={c} onClick={() => setFilter(c)} style={{ padding: '9px 18px', borderRadius: 100, border: `1px solid ${c === filter ? 'var(--ink)' : 'var(--border)'}`, background: c === filter ? 'var(--ink)' : 'var(--surface)', color: c === filter ? 'var(--bg)' : 'var(--soft)', fontWeight: 600, fontSize: 14, cursor: 'pointer', transition: '.15s' }}>{c}</button>
          ))}
        </div>
      </section>

      <section data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '26px 24px 30px' }}>
        <div data-stack style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 18 }}>
          {items.map(p => (
            <div key={p.id} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 18, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ height: 160, background: p.art, position: 'relative', display: 'flex', alignItems: 'flex-end', padding: 16 }}>
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.05em', textTransform: 'uppercase', color: '#fff', background: 'rgba(0,0,0,.28)', backdropFilter: 'blur(4px)', padding: '5px 11px', borderRadius: 100 }}>{p.cat}</span>
              </div>
              <div style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 19 }}>{p.name}</div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 14, fontWeight: 600, color: 'var(--accent)' }}><UiIcon d={TREND} size={16} sw={2.2} />{p.result}</div>
                <div style={{ fontSize: 14.5, color: 'var(--soft)', lineHeight: 1.55, flex: 1 }}>{p.impact}</div>
                <div style={{ fontSize: 12.5, color: 'var(--muted)', paddingTop: 10, borderTop: '1px solid var(--border)' }}>{p.tech}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '30px 24px 70px' }}>
        <div style={{ borderRadius: 20, background: 'var(--ink)', padding: '48px 36px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'var(--grad)', opacity: .16 }} />
          <div style={{ position: 'relative' }}>
            <h2 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 30, color: '#fff', margin: '0 0 12px' }}>Could your business be next?</h2>
            <p style={{ color: 'rgba(255,255,255,.75)', fontSize: 16, margin: '0 auto 24px', maxWidth: 460 }}>Let&apos;s talk about the results you want — and how we&apos;ll get there.</p>
            <Link href="/contact" style={{ display: 'inline-block', padding: '14px 26px', borderRadius: 11, border: 0, background: '#fff', color: 'var(--ink)', fontWeight: 700, fontSize: 15, textDecoration: 'none' }}>Start your project</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
