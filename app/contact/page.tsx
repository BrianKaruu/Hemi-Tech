'use client';
import { useState } from 'react';
import { UiIcon, EMAIL, PHONE, PIN, CLOCK } from '@/components/Icon';
import { SERVICES } from '@/lib/data';

interface FormData { name: string; business: string; email: string; phone: string; service: string; message: string; }
interface FormErr { name?: string; email?: string; service?: string; message?: string; }

export default function ContactPage() {
  const [form, setForm] = useState<FormData>({ name: '', business: '', email: '', phone: '', service: '', message: '' });
  const [err, setErr] = useState<FormErr>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const e2: FormErr = {};
    if (!form.name.trim()) e2.name = 'Please enter your name';
    if (!form.email.trim()) e2.email = 'Please enter your email';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e2.email = 'Please enter a valid email';
    if (!form.service) e2.service = 'Please choose a service';
    if (form.message.trim().length < 10) e2.message = 'Please tell us a little more (10+ characters)';
    if (Object.keys(e2).length) { setErr(e2); return; }
    setSent(true);
    setErr({});
    setForm({ name: '', business: '', email: '', phone: '', service: '', message: '' });
  };

  const inputStyle = { width: '100%', padding: '12px 14px', borderRadius: 11, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--ink)', fontSize: 15, fontFamily: 'inherit', outline: 'none' };
  const labelStyle = { display: 'block', fontSize: 13.5, fontWeight: 600, color: 'var(--ink)', marginBottom: 7 } as const;
  const errStyle = { color: '#ef4444', fontSize: 13, marginTop: 6 };

  const INFO = [
    { icon: EMAIL, label: 'Email us', val: 'hello@hemi.tech' },
    { icon: PHONE, label: 'Call us', val: '+49 30 1234 5678' },
    { icon: PIN, label: 'Visit us', val: 'Torstraße 12, 10119 Berlin' },
    { icon: CLOCK, label: 'Hours', val: 'Mon–Fri, 9:00–18:00' },
  ];

  return (
    <main>
      <section data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '66px 24px 12px' }}>
        <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '.04em', color: 'var(--accent)', marginBottom: 14 }}>CONTACT</div>
        <h1 data-h1 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 46, lineHeight: 1.08, letterSpacing: '-.02em', margin: '0 0 16px', maxWidth: 680 }}>Let&apos;s talk about your business.</h1>
        <p style={{ fontSize: 18, color: 'var(--soft)', lineHeight: 1.6, maxWidth: 580, margin: 0 }}>Tell us a little about what you need. We&apos;ll get back within a few hours with honest, no-pressure advice.</p>
      </section>

      <section data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '38px 24px 70px' }}>
        <div data-stack style={{ display: 'grid', gridTemplateColumns: '1.25fr .75fr', gap: 30, alignItems: 'start' }}>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: 32, boxShadow: 'var(--shadow)' }}>
            {sent && (
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', background: 'rgba(22,163,74,.1)', border: '1px solid rgba(22,163,74,.3)', borderRadius: 13, padding: 16, marginBottom: 24 }}>
                <div><div style={{ fontWeight: 600, fontSize: 15, color: 'var(--ink)' }}>Thanks — your message is on its way!</div><div style={{ fontSize: 14, color: 'var(--soft)', marginTop: 3 }}>We&apos;ll be in touch within a few hours.</div></div>
              </div>
            )}
            <form onSubmit={submit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div data-stack-2 style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
                <div><label style={labelStyle}>Name *</label><input value={form.name} onChange={set('name')} placeholder="Jane Doe" style={inputStyle} />{err.name && <div style={errStyle}>{err.name}</div>}</div>
                <div><label style={labelStyle}>Business name</label><input value={form.business} onChange={set('business')} placeholder="Doe & Co." style={inputStyle} /></div>
              </div>
              <div data-stack-2 style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
                <div><label style={labelStyle}>Email *</label><input value={form.email} onChange={set('email')} type="email" placeholder="jane@business.de" style={inputStyle} />{err.email && <div style={errStyle}>{err.email}</div>}</div>
                <div><label style={labelStyle}>Phone</label><input value={form.phone} onChange={set('phone')} placeholder="+49 …" style={inputStyle} /></div>
              </div>
              <div>
                <label style={labelStyle}>Service interested in *</label>
                <select value={form.service} onChange={set('service')} style={{ ...inputStyle, cursor: 'pointer' }}>
                  <option value="">Choose a service…</option>
                  {SERVICES.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                </select>
                {err.service && <div style={errStyle}>{err.service}</div>}
              </div>
              <div>
                <label style={labelStyle}>Message *</label>
                <textarea value={form.message} onChange={set('message')} rows={5} placeholder="Tell us about your business and what you'd like to achieve…" style={{ ...inputStyle, resize: 'vertical' }} />
                {err.message && <div style={errStyle}>{err.message}</div>}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 12.5, color: 'var(--muted)' }}>Protected against spam · We never share your details.</span>
                <button type="submit" style={{ padding: '14px 28px', borderRadius: 11, border: 0, background: 'var(--ink)', color: 'var(--bg)', fontWeight: 600, fontSize: 15, cursor: 'pointer' }}>Send message</button>
              </div>
            </form>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 18, padding: 26, display: 'flex', flexDirection: 'column', gap: 18 }}>
              {INFO.map(({ icon, label, val }) => (
                <div key={label} style={{ display: 'flex', gap: 13, alignItems: 'flex-start' }}>
                  <span style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--bg2)', border: '1px solid var(--border)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', flexShrink: 0 }}><UiIcon d={icon} size={19} sw={1.8} /></span>
                  <div><div style={{ fontSize: 12.5, color: 'var(--muted)' }}>{label}</div><div style={{ fontWeight: 600, fontSize: 15 }}>{val}</div></div>
                </div>
              ))}
            </div>
            <div style={{ borderRadius: 18, overflow: 'hidden', border: '1px solid var(--border)', height: 220, background: 'var(--bg2)' }}>
              <iframe title="Hemi Technologies location" src="https://maps.google.com/maps?q=Torstra%C3%9Fe+12%2C+10119+Berlin&t=&z=14&ie=UTF8&iwloc=&output=embed" style={{ width: '100%', height: '100%', border: 0, filter: 'grayscale(0.2)' }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
