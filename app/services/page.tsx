import Link from 'next/link';
import { Icon, UiIcon, ARROW_SM } from '@/components/Icon';
import { SERVICES, PROCESS } from '@/lib/data';

export default function ServicesPage() {
  return (
    <main>
      <section data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '66px 24px 12px' }}>
        <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '.04em', color: 'var(--accent)', marginBottom: 14 }}>SERVICES</div>
        <h1 data-h1 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 48, lineHeight: 1.08, letterSpacing: '-.02em', margin: '0 0 18px', maxWidth: 760 }}>Everything your business needs to thrive online.</h1>
        <p style={{ fontSize: 18, color: 'var(--soft)', lineHeight: 1.6, maxWidth: 620, margin: 0 }}>Pick one service or let us handle it all. Every engagement starts with a free consultation and a clear, fixed quote.</p>
      </section>

      <section data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px 20px' }}>
        <div data-stack-2 style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
          {SERVICES.map(s => (
            <Link key={s.id} href={`/services/${s.id}`} className="hover-lift" style={{ display: 'flex', flexDirection: 'column', gap: 14, textAlign: 'left', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 26, textDecoration: 'none' }}>
              <span style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--bg2)', border: '1px solid var(--border)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}><Icon path={s.iconPath} size={24} /></span>
              <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 19, color: 'var(--ink)' }}>{s.title}</div>
              <div style={{ fontSize: 14.5, color: 'var(--soft)', lineHeight: 1.55, flex: 1 }}>{s.tagline}</div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
                <span style={{ fontSize: 13.5, color: 'var(--muted)' }}>from <strong style={{ color: 'var(--ink)', fontFamily: 'var(--font-grotesk)' }}>€{s.price}</strong></span>
                <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>Details <UiIcon d={ARROW_SM} size={15} sw={2} /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', marginTop: 30 }}>
        <div data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '60px 24px' }}>
          <h2 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 30, textAlign: 'center', margin: '0 0 40px' }}>How we work</h2>
          <div data-stack-2 style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 18 }}>
            {PROCESS.map(p => (
              <div key={p.n} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 24 }}>
                <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 15, color: 'var(--accent)', marginBottom: 14 }}>{p.n}</div>
                <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 18, marginBottom: 8 }}>{p.t}</div>
                <div style={{ fontSize: 14, color: 'var(--soft)', lineHeight: 1.5 }}>{p.d}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/contact" style={{ display: 'inline-block', padding: '14px 26px', borderRadius: 12, border: 0, background: 'var(--ink)', color: 'var(--bg)', fontWeight: 600, fontSize: 16, textDecoration: 'none' }}>Start with a free consultation</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
