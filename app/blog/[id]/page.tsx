import { notFound } from 'next/navigation';
import Link from 'next/link';
import { UiIcon, BACK, ARROW_SM } from '@/components/Icon';
import { POSTS } from '@/lib/data';

export function generateStaticParams() {
  return POSTS.map(p => ({ id: p.id }));
}

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = POSTS.find(p => p.id === id);
  if (!post) notFound();
  const related = POSTS.filter(p => p.id !== id && p.cat === post.cat).slice(0, 2);
  const fallback = POSTS.filter(p => p.id !== id).slice(0, 2);
  const relatedPosts = related.length ? related : fallback;

  return (
    <main>
      <article data-pad style={{ maxWidth: 740, margin: '0 auto', padding: '44px 24px 20px' }}>
        <Link href="/blog" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, color: 'var(--muted)', fontSize: 14, fontWeight: 600, textDecoration: 'none', marginBottom: 26 }}>
          <UiIcon d={BACK} size={16} sw={2} /> All articles
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: 11, fontSize: 13.5, color: 'var(--muted)', marginBottom: 16 }}>
          <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{post.cat}</span><span>·</span><span>{post.date}</span><span>·</span><span>{post.read} min read</span>
        </div>
        <h1 data-h1 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 40, lineHeight: 1.1, letterSpacing: '-.02em', margin: '0 0 24px' }}>{post.title}</h1>
        <div style={{ height: 1, background: 'var(--border)', marginBottom: 28 }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {post.body.map((para, i) => <p key={i} style={{ fontSize: 17.5, lineHeight: 1.75, color: 'var(--soft)', margin: 0 }}>{para}</p>)}
        </div>
        <div style={{ marginTop: 34, padding: 24, borderRadius: 16, background: 'var(--bg2)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 17 }}>Want help putting this into practice?</div>
            <div style={{ fontSize: 14, color: 'var(--soft)', marginTop: 4 }}>Book a free consultation with our Berlin team.</div>
          </div>
          <Link href="/contact" style={{ display: 'inline-block', padding: '12px 20px', borderRadius: 11, border: 0, background: 'var(--ink)', color: 'var(--bg)', fontWeight: 600, fontSize: 14.5, textDecoration: 'none', whiteSpace: 'nowrap' }}>Get in touch</Link>
        </div>
      </article>

      <section style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)', marginTop: 40 }}>
        <div data-pad style={{ maxWidth: 1100, margin: '0 auto', padding: '54px 24px' }}>
          <h2 style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 700, fontSize: 24, margin: '0 0 24px' }}>Related articles</h2>
          <div data-stack style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
            {relatedPosts.map(p => (
              <Link key={p.id} href={`/blog/${p.id}`} className="hover-lift" style={{ display: 'flex', flexDirection: 'column', gap: 10, textAlign: 'left', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 24, textDecoration: 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: 12.5, color: 'var(--muted)' }}>
                  <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{p.cat}</span><span>·</span><span>{p.read} min</span>
                </div>
                <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 18, lineHeight: 1.25 }}>{p.title}</div>
                <div style={{ fontSize: 14, color: 'var(--soft)', lineHeight: 1.55 }}>{p.excerpt}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
