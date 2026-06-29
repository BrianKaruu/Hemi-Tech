import Link from 'next/link';
import { Icon, UiIcon, CHECK } from '@/components/Icon';
import { VALUES, TEAM, PROCESS } from '@/lib/data';

const STORY_STATS = [{ v: '2019', l: 'Founded in Berlin' }, { v: '340+', l: 'Projects delivered' }, { v: '12', l: 'People on the team' }, { v: '96%', l: 'Stay with us' }];

export default function AboutPage() {
  return (
    <main>
      <section data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '66px 24px 12px' }}>
        <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '.04em', color: 'var(--accent)', marginBottom: 14 }}>ABOUT HEMI</div>
        <h1 data-h1 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 48, lineHeight: 1.08, letterSpacing: '-.02em', margin: '0 0 18px', maxWidth: 780 }}>We make technology simple and affordable for local business.</h1>
        <p style={{ fontSize: 18, color: 'var(--soft)', lineHeight: 1.6, maxWidth: 640, margin: 0 }}>Hemi Technologies started with a simple belief: every business deserves a great digital presence — not just the ones with big budgets and in-house developers.</p>
      </section>

      <section data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '46px 24px' }}>
        <div data-stack style={{ display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 48, alignItems: 'center' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 30, margin: '0 0 18px' }}>Our story</h2>
            <p style={{ fontSize: 16, color: 'var(--soft)', lineHeight: 1.7, margin: '0 0 16px' }}>We kept meeting brilliant local business owners — bakers, dentists, mechanics, yoga teachers — held back by clunky websites, no Google presence, and hours lost to manual admin. The tools existed, but they were confusing and overpriced for a small shop.</p>
            <p style={{ fontSize: 16, color: 'var(--soft)', lineHeight: 1.7, margin: 0 }}>So we built Hemi: a Berlin-based partner that handles the technology end-to-end and explains every decision in plain language. Today we&apos;ve helped hundreds of businesses go digital — and we measure our success by theirs.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {STORY_STATS.map(s => (
              <div key={s.l} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 24 }}>
                <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 32 }}>{s.v}</div>
                <div style={{ fontSize: 13.5, color: 'var(--muted)', marginTop: 4 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '30px 24px' }}>
        <div data-stack style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 18, padding: 34 }}>
            <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '.04em', color: 'var(--accent)', marginBottom: 12 }}>OUR MISSION</div>
            <p style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 22, lineHeight: 1.4, margin: 0, color: 'var(--ink)' }}>To give every small and medium business the digital tools of a big company — made simple, affordable and genuinely useful.</p>
          </div>
          <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 18, padding: 34 }}>
            <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '.04em', color: 'var(--accent)', marginBottom: 12 }}>OUR VISION</div>
            <p style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 22, lineHeight: 1.4, margin: 0, color: 'var(--ink)' }}>A world where going digital is the easy part of running a business — not the scary, expensive one.</p>
          </div>
        </div>
      </section>

      <section data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '50px 24px' }}>
        <h2 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 30, textAlign: 'center', margin: '0 0 38px' }}>What we value</h2>
        <div data-stack-2 style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
          {VALUES.map(v => (
            <div key={v.t} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 24 }}>
              <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 17, marginBottom: 8 }}>{v.t}</div>
              <div style={{ fontSize: 14, color: 'var(--soft)', lineHeight: 1.55 }}>{v.d}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '60px 24px' }}>
          <h2 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 30, textAlign: 'center', margin: '0 0 10px' }}>Meet the team</h2>
          <p style={{ textAlign: 'center', color: 'var(--soft)', fontSize: 16, margin: '0 0 40px' }}>Real people in Berlin who&apos;ll know your name and your business.</p>
          <div data-stack-2 style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
            {TEAM.map(m => (
              <div key={m.name} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 26, textAlign: 'center' }}>
                <span style={{ width: 72, height: 72, borderRadius: '50%', background: m.bg, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 24, marginBottom: 14 }}>{m.i}</span>
                <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 17 }}>{m.name}</div>
                <div style={{ fontSize: 13.5, color: 'var(--muted)', marginTop: 4 }}>{m.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '60px 24px' }}>
        <div data-stack style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 30, margin: '0 0 22px' }}>Why businesses choose Hemi</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[['One partner, not five', 'Design, build, marketing and maintenance under one roof — no agency juggling.'],['Fixed, fair pricing','Clear quotes before we start. You always know what you\'re paying.'],['You own everything','Your domain, your site, your data. No lock-in, ever.'],['We speak human','No jargon. We explain what we\'re doing and why, every step.']].map(([t, d]) => (
                <div key={t} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 1 }}><UiIcon d={CHECK} size={20} sw={2.4} /></span>
                  <div><div style={{ fontWeight: 600, fontSize: 16 }}>{t}</div><div style={{ fontSize: 14.5, color: 'var(--soft)', lineHeight: 1.5 }}>{d}</div></div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: 'var(--ink)', borderRadius: 20, padding: 42, color: '#fff', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'var(--grad)', opacity: .18 }} />
            <div style={{ position: 'relative' }}>
              <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 24, marginBottom: 12 }}>Let&apos;s talk about your business</div>
              <p style={{ color: 'rgba(255,255,255,.78)', fontSize: 15.5, lineHeight: 1.6, margin: '0 0 24px' }}>Book a free consultation. No sales pressure — just honest advice on your best next step.</p>
              <Link href="/contact" style={{ display: 'inline-block', padding: '14px 24px', borderRadius: 11, border: 0, background: '#fff', color: 'var(--ink)', fontWeight: 700, fontSize: 15, textDecoration: 'none' }}>Book free consultation</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
