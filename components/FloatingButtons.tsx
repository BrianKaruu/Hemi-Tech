'use client';
import { useState } from 'react';
import Link from 'next/link';
import { UiIcon, CHAT, CLOSE, SEND } from './Icon';

export default function FloatingButtons() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      {chatOpen && (
        <div style={{ position: 'fixed', bottom: 96, right: 24, zIndex: 60, width: 320, maxWidth: 'calc(100vw - 32px)', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 18, boxShadow: 'var(--shadow)', overflow: 'hidden', animation: 'fadeUp .25s both' }}>
          <div style={{ background: 'var(--grad)', padding: '18px 20px', color: '#fff' }}>
            <div style={{ fontFamily: 'var(--font-grotesk)', fontWeight: 600, fontSize: 16 }}>Chat with Hemi</div>
            <div style={{ fontSize: 12.5, opacity: .85, marginTop: 2, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ade80', display: 'inline-block' }} />
              Typically replies in a few minutes
            </div>
          </div>
          <div style={{ padding: '18px 20px' }}>
            <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 12, padding: '13px 15px', fontSize: 14, color: 'var(--soft)', lineHeight: 1.5 }}>
              👋 Hi! How can we help your business today? Leave a message and we&apos;ll get right back to you.
            </div>
          </div>
          <div style={{ padding: '0 16px 16px', display: 'flex', gap: 8 }}>
            <input placeholder="Type a message…" aria-label="Message" style={{ flex: 1, padding: '11px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--ink)', fontSize: 14, fontFamily: 'inherit', outline: 'none' }} />
            <Link href="/contact" style={{ padding: '11px 14px', borderRadius: 10, border: 0, background: 'var(--ink)', color: 'var(--bg)', cursor: 'pointer', fontWeight: 600, display: 'inline-flex', alignItems: 'center' }}>
              <UiIcon d={SEND} size={18} sw={2} />
            </Link>
          </div>
        </div>
      )}

      <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 60, display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-end' }}>
        <button onClick={() => setChatOpen(!chatOpen)} aria-label="Live chat" style={{ width: 54, height: 54, borderRadius: '50%', border: '1px solid var(--border)', background: 'var(--card)', color: 'var(--ink)', boxShadow: 'var(--shadow)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', transition: 'transform .15s' }}>
          <UiIcon d={chatOpen ? CLOSE : CHAT} size={24} sw={2} />
        </button>
        <a href="https://wa.me/491700000000" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" style={{ width: 54, height: 54, borderRadius: '50%', background: '#25D366', color: '#fff', boxShadow: '0 8px 24px -8px rgba(37,211,102,.6)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', transition: 'transform .15s' }}>
          <svg viewBox="0 0 24 24" width={28} height={28} fill="currentColor">
            <path d="M12 2a9.9 9.9 0 00-8.5 15l-1.4 5 5.1-1.3A10 10 0 1012 2zm5.8 14.1c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.8-.6-3.1-1.3-5.1-4.5-5.3-4.7-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.4.7-.4h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.5-.3.3c-.1.1-.3.3-.1.6.1.3.7 1.1 1.4 1.8.9.8 1.7 1 2 1.2.2.1.4.1.5-.1l.7-.9c.2-.2.4-.2.6-.1l1.9.9c.2.1.4.2.4.3.1.1.1.6-.1 1z"/>
          </svg>
        </a>
      </div>
    </>
  );
}
