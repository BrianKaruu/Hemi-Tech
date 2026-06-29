'use client';
import { useState } from 'react';
import Link from 'next/link';
import { UiIcon, PLUS, TRASH } from '@/components/Icon';
import { POSTS, PORTFOLIO } from '@/lib/data';

type Tab = 'enquiries' | 'blog' | 'portfolio' | 'analytics';

const INIT_ENQUIRIES = [
  { id: 1, name: 'Sophie Lang', business: 'Lang Bakery', email: 'sophie@langbakery.de', phone: '+49 170 111 2233', service: 'Website Development', message: 'We need a new website with online ordering for our two bakeries.', date: 'Jun 27, 2026', status: 'new' },
  { id: 2, name: 'Mehmet Yıldız', business: 'Yıldız Auto', email: 'info@yildizauto.de', phone: '+49 152 998 7766', service: 'Google Business Profile', message: 'Want to show up better on Google Maps for car repairs in Neukölln.', date: 'Jun 26, 2026', status: 'new' },
  { id: 3, name: 'Clara Fischer', business: 'Fischer Physio', email: 'clara@fischerphysio.de', phone: '+49 176 445 1122', service: 'SEO', message: 'Looking to rank higher for physiotherapy in Charlottenburg.', date: 'Jun 24, 2026', status: 'contacted' },
  { id: 4, name: 'David Okoye', business: 'Okoye Logistics', email: 'david@okoyelog.com', phone: '+49 160 332 8899', service: 'Business Automation', message: 'Need to automate our invoicing and customer follow-ups.', date: 'Jun 21, 2026', status: 'contacted' },
];

const WEEKLY = [58, 72, 65, 90, 84, 110, 96];
const DAYS = ['M','T','W','T','F','S','S'];
const TOP_SVCS = [{ n: 'Website Development', p: 38 }, { n: 'SEO', p: 24 }, { n: 'Google Profile', p: 18 }, { n: 'E-commerce', p: 12 }, { n: 'Other', p: 8 }];

export default function AdminPage() {
  const [pw, setPw] = useState('');
  const [authed, setAuthed] = useState(false);
  const [tab, setTab] = useState<Tab>('enquiries');
  const [enquiries, setEnquiries] = useState(INIT_ENQUIRIES);
  const [toast, setToast] = useState('');

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3200); };

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    if (pw === 'hemi2026') { setAuthed(true); showToast('Welcome back — signed in.'); }
    else showToast('Wrong password. Hint: hemi2026 (demo).');
  };

  const toggleStatus = (id: number) => setEnquiries(e => e.map(x => x.id === id ? { ...x, status: x.status === 'new' ? 'contacted' : 'new' } : x));
  const deleteEnq = (id: number) => { setEnquiries(e => e.filter(x => x.id !== id)); showToast('Enquiry deleted.'); };

  const counts = { total: enquiries.length, new: enquiries.filter(x => x.status === 'new').length, contacted: enquiries.filter(x => x.status === 'contacted').length };
  const maxBar = Math.max(...WEEKLY);

  if (!authed) return (
    <main data-pad style={{ maxWidth: 420, margin: '0 auto', padding: '90px 24px 120px' }}>
      {toast && <div style={{ position: 'fixed', top: 18, right: 18, zIndex: 80, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: '14px 16px', fontSize: 14, animation: 'toastIn .25s both', boxShadow: 'var(--shadow)' }}>{toast}</div>}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: 36, boxShadow: 'var(--shadow)' }}>
        <h1 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 24, margin: '0 0 6px' }}>Admin sign in</h1>
        <p style={{ fontSize: 14, color: 'var(--muted)', margin: '0 0 24px' }}>Secure area — authorised staff only.</p>
        <form onSubmit={login} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div><label style={{ display: 'block', fontSize: 13.5, fontWeight: 600, marginBottom: 7 }}>Password</label><input value={pw} onChange={e => setPw(e.target.value)} type="password" placeholder="••••••••" style={{ width: '100%', padding: '12px 14px', borderRadius: 11, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--ink)', fontSize: 15, fontFamily: 'inherit', outline: 'none' }} /></div>
          <button type="submit" style={{ width: '100%', padding: 13, borderRadius: 11, border: 0, background: 'var(--ink)', color: 'var(--bg)', fontWeight: 600, fontSize: 15, cursor: 'pointer' }}>Sign in</button>
        </form>
        <div style={{ marginTop: 18, padding: '12px 14px', borderRadius: 11, background: 'var(--bg2)', border: '1px solid var(--border)', fontSize: 13, color: 'var(--soft)' }}>Demo password: <strong style={{ color: 'var(--ink)' }}>hemi2026</strong></div>
      </div>
    </main>
  );

  const TABS: { key: Tab; label: string }[] = [{ key: 'enquiries', label: 'Enquiries' }, { key: 'blog', label: 'Blog posts' }, { key: 'portfolio', label: 'Portfolio' }, { key: 'analytics', label: 'Analytics' }];

  return (
    <main style={{ background: 'var(--bg2)', minHeight: 'calc(100vh - 65px)' }}>
      {toast && <div style={{ position: 'fixed', top: 18, right: 18, zIndex: 80, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: '14px 16px', fontSize: 14, animation: 'toastIn .25s both', boxShadow: 'var(--shadow)' }}>{toast}</div>}
      <div data-pad style={{ maxWidth: 1200, margin: '0 auto', padding: '34px 24px 70px' }}>
        <div data-row style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginBottom: 26, flexWrap: 'wrap' }}>
          <div>
            <h1 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 28, margin: 0 }}>Admin Dashboard</h1>
            <div style={{ fontSize: 14, color: 'var(--muted)', marginTop: 3 }}>Welcome back — here&apos;s what&apos;s happening at Hemi.</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Link href="/" style={{ display: 'inline-block', padding: '10px 16px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)', fontWeight: 600, fontSize: 14, textDecoration: 'none' }}>View site</Link>
            <button onClick={() => setAuthed(false)} style={{ padding: '10px 16px', borderRadius: 10, border: 0, background: 'var(--ink)', color: 'var(--bg)', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>Sign out</button>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 26, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 6, width: 'fit-content' }}>
          {TABS.map(t => <button key={t.key} onClick={() => setTab(t.key)} style={{ padding: '10px 18px', borderRadius: 9, border: 0, background: tab === t.key ? 'var(--ink)' : 'transparent', color: tab === t.key ? 'var(--bg)' : 'var(--soft)', fontWeight: 600, fontSize: 14, cursor: 'pointer', transition: '.15s' }}>{t.label}</button>)}
        </div>

        {/* ENQUIRIES */}
        {tab === 'enquiries' && (
          <div>
            <div data-stack-2 style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 22 }}>
              {[['Total enquiries', counts.total, 'var(--ink)'],['New / unread', counts.new, 'var(--accent)'],['Contacted', counts.contacted, '#16a34a']].map(([k,v,c]) => (
                <div key={String(k)} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 22 }}>
                  <div style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 600 }}>{k}</div>
                  <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 34, marginTop: 6, color: String(c) }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {enquiries.map(e => (
                <div key={e.id} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 22 }}>
                  <div data-row style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: 240 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6, flexWrap: 'wrap' }}>
                        <span style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 17 }}>{e.name}</span>
                        <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.03em', color: e.status === 'new' ? 'var(--accent)' : '#16a34a', background: e.status === 'new' ? 'rgba(37,99,235,.12)' : 'rgba(22,163,74,.12)', padding: '3px 10px', borderRadius: 100 }}>{e.status}</span>
                      </div>
                      <div style={{ fontSize: 13.5, color: 'var(--muted)', marginBottom: 10 }}>{e.business} · {e.email} · {e.phone}</div>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 600, color: 'var(--accent)', background: 'var(--bg2)', border: '1px solid var(--border)', padding: '4px 11px', borderRadius: 100, marginBottom: 10 }}>{e.service}</div>
                      <div style={{ fontSize: 14.5, color: 'var(--soft)', lineHeight: 1.55 }}>{e.message}</div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
                      <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>{e.date}</div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button onClick={() => toggleStatus(e.id)} style={{ padding: '8px 14px', borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)', fontWeight: 600, fontSize: 13, cursor: 'pointer', whiteSpace: 'nowrap' }}>{e.status === 'new' ? 'Mark contacted' : 'Mark as new'}</button>
                        <button onClick={() => deleteEnq(e.id)} aria-label="Delete" style={{ padding: '8px 10px', borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface)', color: '#ef4444', cursor: 'pointer' }}><UiIcon d={TRASH} size={16} sw={1.9} /></button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BLOG */}
        {tab === 'blog' && (
          <div>
            <div data-row style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18, gap: 12 }}>
              <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 18 }}>Blog posts ({POSTS.length})</div>
              <button onClick={() => showToast('Editor opening (demo).')} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '10px 16px', borderRadius: 10, border: 0, background: 'var(--ink)', color: 'var(--bg)', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}><UiIcon d={PLUS} size={16} sw={2.2} />New post</button>
            </div>
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, overflow: 'hidden' }}>
              {POSTS.map(p => (
                <div key={p.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ flex: 1 }}><div style={{ fontWeight: 600, fontSize: 15 }}>{p.title}</div><div style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 3 }}>{p.cat} · {p.date} · {p.read} min read</div></div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button onClick={() => showToast('Post saved (demo).')} style={{ padding: '8px 14px', borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>Edit</button>
                    <button onClick={() => showToast('Post deleted (demo).')} aria-label="Delete" style={{ padding: '8px 10px', borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface)', color: '#ef4444', cursor: 'pointer' }}><UiIcon d={TRASH} size={15} sw={1.9} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PORTFOLIO */}
        {tab === 'portfolio' && (
          <div>
            <div data-row style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18, gap: 12 }}>
              <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 18 }}>Portfolio projects</div>
              <button onClick={() => showToast('Project editor opening (demo).')} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '10px 16px', borderRadius: 10, border: 0, background: 'var(--ink)', color: 'var(--bg)', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}><UiIcon d={PLUS} size={16} sw={2.2} />Add project</button>
            </div>
            <div data-stack-2 style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 14 }}>
              {PORTFOLIO.map(p => (
                <div key={p.id} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 16, display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span style={{ width: 54, height: 54, borderRadius: 11, background: p.art, flexShrink: 0, display: 'inline-block' }} />
                  <div style={{ flex: 1 }}><div style={{ fontWeight: 600, fontSize: 15 }}>{p.name}</div><div style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 2 }}>{p.cat} · {p.tech}</div></div>
                  <div style={{ display: 'flex', gap: 7 }}>
                    <button onClick={() => showToast('Project saved (demo).')} style={{ padding: '7px 12px', borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>Edit</button>
                    <button onClick={() => showToast('Project removed (demo).')} aria-label="Delete" style={{ padding: '7px 9px', borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface)', color: '#ef4444', cursor: 'pointer' }}><UiIcon d={TRASH} size={15} sw={1.9} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ANALYTICS */}
        {tab === 'analytics' && (
          <div>
            <div data-stack-2 style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 22 }}>
              {[['Page views (30d)','18,420','+12%'],['Leads (30d)',String(enquiries.length+22),'+8%'],['Conv. rate','4.7%','+0.6%'],['Avg. session','2m 41s','+9s']].map(([k,v,d]) => (
                <div key={String(k)} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 22 }}>
                  <div style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 600 }}>{k}</div>
                  <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 30, marginTop: 6 }}>{v}</div>
                  <div style={{ fontSize: 13, color: '#16a34a', fontWeight: 600, marginTop: 4 }}>{d} vs last month</div>
                </div>
              ))}
            </div>
            <div data-stack style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>
              <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 24 }}>
                <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 16, marginBottom: 22 }}>Visitors this week</div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, height: 170 }}>
                  {WEEKLY.map((v, i) => (
                    <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, height: '100%', justifyContent: 'flex-end' }}>
                      <div style={{ width: '100%', height: `${(v / maxBar) * 100}%`, background: 'var(--grad)', borderRadius: '7px 7px 0 0', minHeight: 6 }} />
                      <span style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600 }}>{DAYS[i]}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 24 }}>
                <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 16, marginBottom: 20 }}>Top services by enquiry</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {TOP_SVCS.map(s => (
                    <div key={s.n}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, marginBottom: 6 }}><span style={{ fontWeight: 600 }}>{s.n}</span><span style={{ color: 'var(--muted)' }}>{s.p}%</span></div>
                      <div style={{ height: 8, borderRadius: 6, background: 'var(--bg2)', overflow: 'hidden' }}><div style={{ height: '100%', width: `${s.p}%`, background: 'var(--accent)', borderRadius: 6 }} /></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
