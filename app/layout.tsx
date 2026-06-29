import type { Metadata } from 'next';
import { Space_Grotesk, Plus_Jakarta_Sans } from 'next/font/google';
import { ThemeProvider } from '@/context/theme';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import './globals.css';

const grotesk = Space_Grotesk({ subsets: ['latin'], weight: ['400','500','600','700'], variable: '--font-grotesk', display: 'swap' });
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400','500','600','700','800'], variable: '--font-jakarta', display: 'swap' });

export const metadata: Metadata = {
  title: 'Hemi Technologies — Digital Partner for Local Business',
  description: 'We build websites, handle your Google presence, and automate the busywork — so local shops, restaurants and growing SMBs can focus on customers, not code.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${grotesk.variable} ${jakarta.variable}`}>
      <body>
        <ThemeProvider>
          <Nav />
          {children}
          <Footer />
          <FloatingButtons />
        </ThemeProvider>
      </body>
    </html>
  );
}
