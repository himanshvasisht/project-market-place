import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ARKE — Premium Wear for Modern Living',
  description: 'Discover our curated collection of premium clothing for men, women and kids.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="text-[var(--color-text-primary)] bg-[var(--color-bg)]">
        {children}
        <div id="toast-container" className="fixed bottom-6 right-6 z-[500] flex flex-col gap-2 pointer-events-none" />
      </body>
    </html>
  );
}
