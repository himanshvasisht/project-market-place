import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'ARKE — Premium Wear for Modern Living',
  description: 'Discover premium clothing for men, women and kids at ARKE.',
};

export default function StorefrontLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="pt-[110px]">{children}</main>
    </>
  );
}
