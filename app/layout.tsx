import type {Metadata} from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { I18nProvider } from '@/lib/i18n';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'NexusAI Workflow Dashboard',
  description: 'AI Content Generation Workflow',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} antialiased dark`}>
      <body suppressHydrationWarning className="font-sans text-zinc-100 bg-zinc-950 selection:bg-zinc-800 selection:text-zinc-100 relative">
        <I18nProvider>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
