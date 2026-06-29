'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Icon, UiIcon, ARROW, ARROW_SM, CHECK } from '@/components/Icon';
import { SERVICES, PORTFOLIO, TESTIMONIALS, PROCESS, FAQS, CLIENTS } from '@/lib/data';

const AVATARS = [{ i: 'LB', bg: '#2563EB' }, { i: 'TR', bg: '#06b6d4' }, { i: 'AV', bg: '#7c5cff' }, { i: '+', bg: 'var(--ink)' }];

function useCountUp(target: number, active: boolean, decimals = 0) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    const dur = 1100; const t0 = performance.now();
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      setVal(target * e);
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, target]);
  return decimals ? val.toFixed(decimals) : Math.round(val);
}

function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setActive(true); io.disconnect(); } }, { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const a = useCountUp(340, active); const b = useCountUp(96, active);
  const c = useCountUp(4.9, active, 1); const d = Math.max(1, useCountUp(2, active) as number);
  const stats = [{ v: `${a}+`, l: 'Projects delivered' }, { v: `${b}%`, l: 'Client retention' }, { v: String(c), l: 'Average rating' }, { v: `${d}h`, l: 'Avg. support reply' }];
  return (
    <section data-pad style={{ maxWidth: 1200, margin: '0 auto', padding: '56px 24px' }} ref={ref}>
      <div data-stack-2 style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 18 }}>
        {stats.map(({ v, l }) => (
          <div key={l} style={{ textAlign: 'center', padding: '30px 16px', borderRadius: 16, border: '1px solid var(--border)', background: 'var(--surface)' }}>
            <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 46, color: 'var(--ink)', lineHeight: 1 }}>{v}</div>
            <div style={{ color: 'var(--muted)', fontWeight: 600, fontSize: 14, marginTop: 8 }}>{l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FaqAccordion() {
  const [open, setOpen] = useState(-1);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {FAQS.map((f, i) => (
        <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
          <button onClick={() => setOpen(open === i ? -1 : i)} style={{ width: '100%', textAlign: 'left', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '20px 22px', background: 'none', border: 0, cursor: 'pointer', fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 17, color: 'var(--ink)' }}>
            {f.q}<span style={{ flexShrink: 0, fontSize: 22, color: 'var(--accent)', transition: 'transform .2s', transform: open === i ? 'rotate(45deg)' : 'none' }}>+</span>
          </button>
          {open === i && <div style={{ padding: '0 22px 22px', fontSize: 15, lineHeight: 1.6, color: 'var(--soft)', animation: 'fadeIn .25s' }}>{f.a}</div>}
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <main>
      {/* HERO */}
      <section data-pad style={{ maxWidth: 1200, margin: '0 auto', padding: '74px 24px 30px' }}>
        <div data-hero style={{ display: 'grid', gridTemplateColumns: '1.05fr .95fr', gap: 54, alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 13px', borderRadius: 100, border: '1px solid var(--border)', background: 'var(--surface)', fontSize: 13, fontWeight: 600, color: 'var(--soft)', marginBottom: 24 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent2)', animation: 'blip 1.8s infinite', display: 'inline-block' }} /> Berlin-based digital partner
            </div>
            <h1 data-h1 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 60, lineHeight: 1.04, letterSpacing: '-.02em', margin: '0 0 22px' }}>Get your business online — without the tech headache.</h1>
            <p style={{ fontSize: 19, lineHeight: 1.55, color: 'var(--soft)', margin: '0 0 32px', maxWidth: 540 }}>We build websites, handle your Google presence, and automate the busywork — so local shops, restaurants and growing SMBs can focus on customers, not code.</p>
            <div data-row style={{ display: 'flex', gap: 12, marginBottom: 34 }}>
              <Link href="/contact" className="hover-op" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '15px 26px', borderRadius: 12, border: 0, background: 'var(--ink)', color: 'var(--bg)', fontWeight: 600, fontSize: 16, textDecoration: 'none' }}>Book a free consultation <UiIcon d={ARROW} size={18} sw={2} /></Link>
              <Link href="/portfolio" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '15px 26px', borderRadius: 12, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)', fontWeight: 600, fontSize: 16, textDecoration: 'none', transition: '.15s' }}>See our work</Link>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex' }}>{AVATARS.map((a, i) => <span key={i} style={{ width: 34, height: 34, borderRadius: '50%', border: '2px solid var(--bg)', marginLeft: i ? -9 : 0, background: a.bg, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#fff' }}>{a.i}</span>)}</div>
              <div style={{ fontSize: 13.5, color: 'var(--soft)', lineHeight: 1.4 }}><strong style={{ color: 'var(--ink)' }}>340+ businesses</strong> trust Hemi<br />★★★★★ <span style={{ color: 'var(--muted)' }}>4.9 average rating</span></div>
            </div>
          </div>
          <div data-heroart style={{ position: 'relative' }}>
            <div style={{ borderRadius: 18, border: '1px solid var(--border)', background: 'var(--card)', boxShadow: 'var(--shadow)', overflow: 'hidden' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '13px 16px', borderBottom: '1px solid var(--border)', background: 'var(--bg2)' }}>
                {['#ff5f57','#febc2e','#28c840'].map(c => <span key={c} style={{ width: 11, height: 11, borderRadius: '50%', background: c, display: 'inline-block' }} />)}
                <span style={{ marginLeft: 12, fontSize: 12, color: 'var(--muted)', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 7, padding: '4px 12px' }}>cafe-morgen.de</span>
              </div>
              <div style={{ padding: 26, background: 'linear-gradient(180deg,var(--surface),var(--bg2))' }}>
                <div style={{ height: 9, width: '46%', borderRadius: 5, background: 'var(--grad)', marginBottom: 14 }} />
                <div style={{ height: 9, width: '78%', borderRadius: 5, background: 'var(--border)', marginBottom: 8 }} />
                <div style={{ height: 9, width: '64%', borderRadius: 5, background: 'var(--border)', marginBottom: 22 }} />
                <div style={{ display: 'flex', gap: 10, marginBottom: 22 }}>
                  <span style={{ padding: '9px 16px', borderRadius: 9, background: 'var(--ink)', color: 'var(--bg)', fontSize: 12, fontWeight: 600 }}>Book a table</span>
                  <span style={{ padding: '9px 16px', borderRadius: 9, border: '1px solid var(--border)', fontSize: 12, fontWeight: 600, color: 'var(--soft)' }}>Menu</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>{[0,1,2].map(i => <div key={i} style={{ height: 62, borderRadius: 10, background: 'var(--border)' }} />)}</div>
              </div>
            </div>
            <div style={{ position: 'absolute', top: -18, right: -14, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: 'var(--shadow)', padding: '12px 15px', animation: 'floatY 5s ease-in-out infinite' }}>
              <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600, marginBottom: 3 }}>Reservations</div>
              <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 20, color: 'var(--ink)' }}>+180% <span style={{ color: '#16a34a', fontSize: 13 }}>▲</span></div>
            </div>
            <div style={{ position: 'absolute', bottom: -20, left: -18, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: 'var(--shadow)', padding: '12px 15px', animation: 'floatY 6s ease-in-out 1s infinite' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <span style={{ width: 32, height: 32, borderRadius: 9, background: 'var(--grad)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 15 }}>★</span>
                <div><div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>Google rating</div><div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 16, color: 'var(--ink)' }}>4.9 / 5.0</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logo strip */}
      <section data-pad style={{ maxWidth: 1200, margin: '0 auto', padding: '30px 24px 6px' }}>
        <p style={{ textAlign: 'center', fontSize: 12.5, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--muted)', fontWeight: 600, margin: '0 0 22px' }}>Powering local businesses across Berlin &amp; beyond</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '36px 48px', alignItems: 'center', justifyContent: 'center', opacity: .7 }}>
          {CLIENTS.map(c => <span key={c} style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 17, color: 'var(--soft)' }}>{c}</span>)}
        </div>
      </section>

      <Stats />

      {/* Services */}
      <section data-pad style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px' }}>
        <div style={{ marginBottom: 38, maxWidth: 620 }}>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '.04em', color: 'var(--accent)', marginBottom: 12 }}>WHAT WE DO</div>
          <h2 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 38, lineHeight: 1.1, letterSpacing: '-.01em', margin: '0 0 14px' }}>Everything you need to grow online, under one roof.</h2>
          <p style={{ fontSize: 17, color: 'var(--soft)', lineHeight: 1.55, margin: 0 }}>No agencies to juggle. We design, build, market and maintain — and explain every step in plain language.</p>
        </div>
        <div data-stack-2 style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
          {SERVICES.map(s => (
            <Link key={s.id} href={`/services/${s.id}`} className="hover-lift" style={{ display: 'flex', flexDirection: 'column', gap: 14, textAlign: 'left', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 24, textDecoration: 'none' }}>
              <span style={{ width: 46, height: 46, borderRadius: 12, background: 'var(--bg2)', border: '1px solid var(--border)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}><Icon path={s.iconPath} size={24} /></span>
              <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 18.5, color: 'var(--ink)' }}>{s.title}</div>
              <div style={{ fontSize: 14.5, color: 'var(--soft)', lineHeight: 1.5 }}>{s.tagline}</div>
              <span style={{ marginTop: 'auto', fontSize: 13.5, fontWeight: 600, color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>Learn more <UiIcon d={ARROW_SM} size={15} sw={2} /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', marginTop: 30 }}>
        <div data-pad style={{ maxWidth: 1200, margin: '0 auto', padding: '64px 24px' }}>
          <h2 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 34, textAlign: 'center', margin: '0 0 8px' }}>From hello to launch in four simple steps</h2>
          <p style={{ textAlign: 'center', color: 'var(--soft)', fontSize: 16, margin: '0 0 44px' }}>A clear process with no surprises — most projects go live in 2–4 weeks.</p>
          <div data-stack-2 style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 18 }}>
            {PROCESS.map(p => (
              <div key={p.n} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 24 }}>
                <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 15, color: 'var(--accent)', marginBottom: 14 }}>{p.n}</div>
                <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 18, marginBottom: 8 }}>{p.t}</div>
                <div style={{ fontSize: 14, color: 'var(--soft)', lineHeight: 1.5 }}>{p.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section data-pad style={{ maxWidth: 1200, margin: '0 auto', padding: '64px 24px' }}>
        <h2 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 34, textAlign: 'center', margin: '0 0 44px' }}>Loved by business owners like you</h2>
        <div data-stack style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 18 }}>
          {TESTIMONIALS.map(t => (
            <figure key={t.name} style={{ margin: 0, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 26, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ color: 'var(--accent)', fontSize: 14, letterSpacing: 2 }}>★★★★★</div>
              <blockquote style={{ margin: 0, fontSize: 15.5, lineHeight: 1.6, color: 'var(--ink)' }}>&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 'auto' }}>
                <span style={{ width: 42, height: 42, borderRadius: '50%', background: t.bg, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{t.i}</span>
                <div><div style={{ fontWeight: 700, fontSize: 14.5 }}>{t.name}</div><div style={{ fontSize: 13, color: 'var(--muted)' }}>{t.role}</div></div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Portfolio preview */}
      <section data-pad style={{ maxWidth: 1200, margin: '0 auto', padding: '30px 24px 64px' }}>
        <div data-row style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 30, gap: 16 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '.04em', color: 'var(--accent)', marginBottom: 10 }}>RECENT WORK</div>
            <h2 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 34, margin: 0 }}>Real results for real businesses</h2>
          </div>
          <Link href="/portfolio" style={{ whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: 7, padding: '11px 18px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)', fontWeight: 600, fontSize: 14.5, textDecoration: 'none' }}>View all <UiIcon d={ARROW_SM} size={15} sw={2} /></Link>
        </div>
        <div data-stack style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 18 }}>
          {PORTFOLIO.slice(0,3).map(p => (
            <Link key={p.id} href="/portfolio" className="hover-lift" style={{ display: 'block', textDecoration: 'none', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, overflow: 'hidden' }}>
              <div style={{ height: 166, background: p.art, position: 'relative', display: 'flex', alignItems: 'flex-end', padding: 16 }}><span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.05em', textTransform: 'uppercase', color: '#fff', background: 'rgba(0,0,0,.28)', backdropFilter: 'blur(4px)', padding: '5px 11px', borderRadius: 100 }}>{p.cat}</span></div>
              <div style={{ padding: 20 }}>
                <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 18, marginBottom: 6 }}>{p.name}</div>
                <div style={{ fontSize: 14, color: 'var(--soft)', lineHeight: 1.5, marginBottom: 12 }}>{p.result}</div>
                <div style={{ fontSize: 13, color: 'var(--muted)' }}>{p.tech}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)' }}>
        <div data-pad style={{ maxWidth: 820, margin: '0 auto', padding: '64px 24px' }}>
          <h2 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 34, textAlign: 'center', margin: '0 0 38px' }}>Questions, answered</h2>
          <FaqAccordion />
        </div>
      </section>

      {/* CTA */}
      <section data-pad style={{ maxWidth: 1200, margin: '0 auto', padding: '72px 24px' }}>
        <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 24, background: 'var(--ink)', padding: '60px 40px', textAlign: 'center' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'var(--grad)', opacity: .16 }} />
          <div style={{ position: 'relative' }}>
            <h2 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 40, color: '#fff', margin: '0 0 14px', letterSpacing: '-.01em' }}>Ready to grow your business?</h2>
            <p style={{ fontSize: 18, color: 'rgba(255,255,255,.75)', margin: '0 auto 30px', maxWidth: 520 }}>Book a free 30-minute consultation. We&apos;ll review your current setup and give you a clear, no-pressure plan.</p>
            <div data-row style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <Link href="/contact" className="hover-lift" style={{ display: 'inline-block', padding: '15px 28px', borderRadius: 12, border: 0, background: '#fff', color: 'var(--ink)', fontWeight: 700, fontSize: 16, textDecoration: 'none' }}>Book free consultation</Link>
              <Link href="/pricing" style={{ display: 'inline-block', padding: '15px 28px', borderRadius: 12, border: '1px solid rgba(255,255,255,.25)', background: 'transparent', color: '#fff', fontWeight: 600, fontSize: 16, textDecoration: 'none' }}>See pricing</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
