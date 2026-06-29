'use client';
import { useState } from 'react';
import Link from 'next/link';
import { UiIcon, ARROW_SM } from '@/components/Icon';
import { POSTS } from '@/lib/data';

const CATS = ['All', 'Websites', 'SEO', 'Automation', 'Branding', 'E-commerce'];

export default function BlogPage() {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');

  const featured = POSTS[0];
  const rest = POSTS.slice(1).filter(p =>
    (cat === 'All' || p.cat === cat) &&
    (!q || p.title.toLowerCase().includes(q.toLowerCase()) || p.excerpt.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <main>
      <section data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '66px 24px 12px' }}>
        <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '.04em', color: 'var(--accent)', marginBottom: 14 }}>BLOG</div>
        <h1 data-h1 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 48, lineHeight: 1.08, letterSpacing: '-.02em', margin: '0 0 18px', maxWidth: 720 }}>Plain-English guides to growing your business online.</h1>
        <p style={{ fontSize: 18, color: 'var(--soft)', lineHeight: 1.6, maxWidth: 600, margin: 0 }}>Practical tips on websites, SEO, automation and more — written for busy business owners, not developers.</p>
      </section>

      <section data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '30px 24px 10px' }}>
        <div data-row style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', marginBottom: 8 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {CATS.map(c => (
              <button key={c} onClick={() => setCat(c)} style={{ padding: '8px 16px', borderRadius: 100, border: `1px solid ${c === cat ? 'var(--ink)' : 'var(--border)'}`, background: c === cat ? 'var(--ink)' : 'var(--surface)', color: c === cat ? 'var(--bg)' : 'var(--soft)', fontWeight: 600, fontSize: 13.5, cursor: 'pointer', transition: '.15s' }}>{c}</button>
            ))}
          </div>
          <div style={{ position: 'relative', flex: 1, maxWidth: 280, minWidth: 200 }}>
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search articles…" aria-label="Search articles" style={{ width: '100%', padding: '11px 14px 11px 38px', borderRadius: 11, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)', fontSize: 14, fontFamily: 'inherit', outline: 'none' }} />
          </div>
        </div>
      </section>

      <section data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '18px 24px 12px' }}>
        <Link href={`/blog/${featured.id}`} data-stack className="hover-lift" style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, overflow: 'hidden', textDecoration: 'none' }}>
          <div style={{ background: 'linear-gradient(135deg,#2563EB,#06B6D4)', minHeight: 240, display: 'flex', alignItems: 'flex-end', padding: 22 }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.05em', textTransform: 'uppercase', color: '#fff', background: 'rgba(0,0,0,.28)', padding: '5px 11px', borderRadius: 100 }}>Featured</span>
          </div>
          <div style={{ padding: 34, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: 'var(--muted)', marginBottom: 12 }}>
              <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{featured.cat}</span><span>·</span><span>{featured.read} min read</span>
            </div>
            <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 26, lineHeight: 1.2, marginBottom: 12 }}>{featured.title}</div>
            <div style={{ fontSize: 15.5, color: 'var(--soft)', lineHeight: 1.6, marginBottom: 16 }}>{featured.excerpt}</div>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: 7 }}>Read article <UiIcon d={ARROW_SM} size={15} sw={2} /></span>
          </div>
        </Link>
      </section>

      <section data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '18px 24px 60px' }}>
        <div data-stack style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 18 }}>
          {rest.map(p => (
            <Link key={p.id} href={`/blog/${p.id}`} className="hover-lift" style={{ display: 'flex', flexDirection: 'column', textAlign: 'left', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, overflow: 'hidden', textDecoration: 'none' }}>
              <div style={{ height: 130, background: 'var(--bg2)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)' }}>
                <svg viewBox="0 0 24 24" width={34} height={34} fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round"><path d="M4 5h16v14H4zM4 9h16M8 13h8M8 16h5"/></svg>
              </div>
              <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: 12.5, color: 'var(--muted)' }}>
                  <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{p.cat}</span><span>·</span><span>{p.read} min</span>
                </div>
                <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 17.5, lineHeight: 1.25 }}>{p.title}</div>
                <div style={{ fontSize: 14, color: 'var(--soft)', lineHeight: 1.55, flex: 1 }}>{p.excerpt}</div>
                <div style={{ fontSize: 12.5, color: 'var(--muted)', paddingTop: 8 }}>{p.date}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
