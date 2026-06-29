import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Icon, UiIcon, BACK, CHECK, ARROW_SM } from '@/components/Icon';
import { SERVICES } from '@/lib/data';

export function generateStaticParams() {
  return SERVICES.map(s => ({ id: s.id }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const svc = SERVICES.find(s => s.id === id);
  if (!svc) notFound();
  const related = SERVICES.filter(s => s.id !== svc.id).slice(0, 3);

  return (
    <main>
      <section data-pad style={{ maxWidth: 1000, margin: '0 auto', padding: '40px 24px 0' }}>
        <Link href="/services" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, color: 'var(--muted)', fontSize: 14, fontWeight: 600, textDecoration: 'none' }}>
          <UiIcon d={BACK} size={16} sw={2} /> All services
        </Link>
      </section>

      <section data-pad style={{ maxWidth: 1000, margin: '0 auto', padding: '28px 24px 10px' }}>
        <div data-stack style={{ display: 'grid', gridTemplateColumns: '1.3fr .7fr', gap: 40, alignItems: 'start' }}>
          <div>
            <span style={{ width: 56, height: 56, borderRadius: 14, background: 'var(--bg2)', border: '1px solid var(--border)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', marginBottom: 20 }}><Icon path={svc.iconPath} size={28} /></span>
            <h1 data-h1 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 42, lineHeight: 1.08, letterSpacing: '-.02em', margin: '0 0 12px' }}>{svc.title}</h1>
            <p style={{ fontSize: 19, color: 'var(--ink)', fontWeight: 500, lineHeight: 1.45, margin: '0 0 18px' }}>{svc.tagline}</p>
            <p style={{ fontSize: 16, color: 'var(--soft)', lineHeight: 1.7, margin: 0 }}>{svc.blurb}</p>
          </div>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 18, padding: 28, boxShadow: 'var(--shadow)' }}>
            <div style={{ fontSize: 13.5, color: 'var(--muted)', marginBottom: 4 }}>Starting from</div>
            <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 38, marginBottom: 18 }}>€{svc.price}</div>
            <Link href="/contact" style={{ display: 'block', width: '100%', padding: 14, borderRadius: 11, border: 0, background: 'var(--ink)', color: 'var(--bg)', fontWeight: 600, fontSize: 15, textDecoration: 'none', textAlign: 'center', marginBottom: 10 }}>Get a free quote</Link>
            <Link href="/pricing" style={{ display: 'block', width: '100%', padding: 14, borderRadius: 11, border: '1px solid var(--border)', background: 'transparent', color: 'var(--ink)', fontWeight: 600, fontSize: 15, textDecoration: 'none', textAlign: 'center' }}>View packages</Link>
          </div>
        </div>
      </section>

      <section data-pad style={{ maxWidth: 1000, margin: '0 auto', padding: '44px 24px' }}>
        <div data-stack style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 24, margin: '0 0 20px' }}>What&apos;s included</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
              {svc.features.map(f => (
                <div key={f} style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 1 }}><UiIcon d={CHECK} size={19} sw={2.4} /></span>
                  <span style={{ fontSize: 15.5, color: 'var(--soft)' }}>{f}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 24, margin: '0 0 20px' }}>What you&apos;ll get out of it</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {svc.outcomes.map(o => (
                <div key={o} style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 13, padding: 18, fontSize: 15.5, fontWeight: 500, color: 'var(--ink)', lineHeight: 1.45 }}>{o}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)' }}>
        <div data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '56px 24px' }}>
          <h2 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 24, margin: '0 0 26px' }}>Explore related services</h2>
          <div data-stack style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
            {related.map(s => (
              <Link key={s.id} href={`/services/${s.id}`} className="hover-lift" style={{ display: 'flex', flexDirection: 'column', gap: 12, textAlign: 'left', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 22, textDecoration: 'none' }}>
                <span style={{ width: 42, height: 42, borderRadius: 11, background: 'var(--bg2)', border: '1px solid var(--border)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}><Icon path={s.iconPath} size={20} /></span>
                <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 17 }}>{s.title}</div>
                <div style={{ fontSize: 14, color: 'var(--soft)', lineHeight: 1.5 }}>{s.tagline}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
