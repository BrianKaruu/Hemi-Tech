'use client';
import { useState } from 'react';
import Link from 'next/link';
import { UiIcon, CHECK } from '@/components/Icon';
import { PRICING, FAQS } from '@/lib/data';

function FaqAccordion() {
  const [open, setOpen] = useState(-1);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {FAQS.map((f, i) => (
        <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
          <button onClick={() => setOpen(open === i ? -1 : i)} style={{ width: '100%', textAlign: 'left', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '18px 20px', background: 'none', border: 0, cursor: 'pointer', fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 16, color: 'var(--ink)' }}>
            {f.q}<span style={{ flexShrink: 0, fontSize: 22, color: 'var(--accent)', transition: 'transform .2s', transform: open === i ? 'rotate(45deg)' : 'none' }}>+</span>
          </button>
          {open === i && <div style={{ padding: '0 20px 20px', fontSize: 14.5, lineHeight: 1.6, color: 'var(--soft)', animation: 'fadeIn .25s' }}>{f.a}</div>}
        </div>
      ))}
    </div>
  );
}

export default function PricingPage() {
  return (
    <main>
      <section data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '66px 24px 12px', textAlign: 'center' }}>
        <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '.04em', color: 'var(--accent)', marginBottom: 14 }}>PRICING</div>
        <h1 data-h1 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 48, lineHeight: 1.08, letterSpacing: '-.02em', margin: '0 0 16px' }}>Simple, honest pricing.</h1>
        <p style={{ fontSize: 18, color: 'var(--soft)', lineHeight: 1.6, maxWidth: 560, margin: '0 auto' }}>Fixed quotes, no hidden fees. Choose a package or mix services — we&apos;ll tailor it to your business on a free call.</p>
      </section>

      <section data-pad style={{ maxWidth: 1140, margin: '0 auto', padding: '44px 24px 20px' }}>
        <div data-stack style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20, alignItems: 'start' }}>
          {PRICING.map(p => (
            <div key={p.id} style={{ background: 'var(--surface)', border: p.popular ? '1.5px solid var(--accent)' : '1px solid var(--border)', borderRadius: 20, padding: 32, boxShadow: p.popular ? 'var(--shadow)' : 'none', transform: p.popular ? 'translateY(-8px)' : 'none', display: 'flex', flexDirection: 'column', gap: 6, position: 'relative' }}>
              {p.popular && <span style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: 'var(--grad)', color: '#fff', fontSize: 12, fontWeight: 700, letterSpacing: '.04em', padding: '5px 14px', borderRadius: 100, whiteSpace: 'nowrap' }}>MOST POPULAR</span>}
              <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 20 }}>{p.name}</div>
              <div style={{ fontSize: 14, color: 'var(--soft)', lineHeight: 1.4, minHeight: 38 }}>{p.tagline}</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', margin: '10px 0 6px' }}>{p.period}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 18 }}>
                <span style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 42 }}>€{p.price}</span>
              </div>
              <Link href="/contact" style={{ display: 'block', width: '100%', padding: 14, borderRadius: 11, border: p.popular ? 0 : '1px solid var(--border)', background: p.popular ? 'var(--ink)' : 'transparent', color: p.popular ? 'var(--bg)' : 'var(--ink)', fontWeight: 600, fontSize: 15, textDecoration: 'none', textAlign: 'center', marginBottom: 22 }}>{p.cta}</Link>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {p.features.map(f => (
                  <div key={f} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 1 }}><UiIcon d={CHECK} size={18} sw={2.4} /></span>
                    <span style={{ fontSize: 14.5, color: 'var(--soft)', lineHeight: 1.45 }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '20px 24px 30px' }}>
        <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 18, padding: 30, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 20, marginBottom: 6 }}>Ongoing care plans from €29/month</div>
            <div style={{ fontSize: 15, color: 'var(--soft)', lineHeight: 1.5, maxWidth: 520 }}>Keep your site fast, secure and up to date with updates, backups, monitoring and monthly edits — cancel anytime.</div>
          </div>
          <Link href="/contact" style={{ display: 'inline-block', padding: '13px 22px', borderRadius: 11, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)', fontWeight: 600, fontSize: 15, textDecoration: 'none', whiteSpace: 'nowrap' }}>Ask about care plans</Link>
        </div>
      </section>

      <section style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)' }}>
        <div data-pad style={{ maxWidth: 820, margin: '0 auto', padding: '56px 24px' }}>
          <h2 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 28, textAlign: 'center', margin: '0 0 32px' }}>Pricing questions</h2>
          <FaqAccordion />
        </div>
      </section>
    </main>
  );
}
