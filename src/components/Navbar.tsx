'use client';
import Link from 'next/link';
import { ShoppingBag, Heart, Search, User, Menu, X } from 'lucide-react';
import { useCartStore } from '@/lib/store';
import { useState } from 'react';
import CartDrawer from './CartDrawer';

export default function Navbar() {
  const totals = useCartStore((s) => s.totals());
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop' },
    { label: 'Men', href: '/shop?category=Men' },
    { label: 'Women', href: '/shop?category=Women' },
    { label: 'Kids', href: '/shop?category=Kids' },
  ];

  return (
    <>
      {/* Announcement Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-[#171513] text-[#f3efe9] overflow-hidden border-b border-[#2d2a25] h-[36px]">
        <div className="flex items-center h-full overflow-hidden">
          <div className="marquee-track flex whitespace-nowrap text-[10px] font-medium tracking-[0.15em] uppercase">
            {[...Array(4)].map((_, i) => (
              <span key={i} className="px-8">
                Worldwide shipping available &nbsp;•&nbsp; New arrivals this week &nbsp;•&nbsp; Use code FIRST15 for extra savings &nbsp;•&nbsp;
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Navbar */}
      <nav className="fixed top-9 left-0 right-0 z-40 glass-strip border-b border-[#d8d2c8] h-[74px]">
        <div className="section-shell h-full flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-[28px] leading-none tracking-[-0.03em] text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
            Wearix
          </Link>

          {/* Nav Links — desktop */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href}
                className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors relative group">
                {l.label}
                <span className="absolute -bottom-1.5 left-0 right-0 h-px bg-[var(--color-text-primary)] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-2.5">
            <button title="Search" aria-label="Search" className="w-9 h-9 flex items-center justify-center text-[var(--color-text-primary)] hover:text-[var(--color-text-secondary)] transition-colors">
              <Search size={20} strokeWidth={1.5} />
            </button>
            <Link href="/account?tab=wishlist" className="w-9 h-9 flex items-center justify-center text-[var(--color-text-primary)] hover:text-[var(--color-text-secondary)] transition-colors">
              <Heart size={20} strokeWidth={1.5} />
            </Link>
            <button id="cart-icon-btn" title="Open cart" aria-label="Open cart" onClick={() => setCartOpen(true)}
              className="w-9 h-9 flex items-center justify-center text-[var(--color-text-primary)] hover:text-[var(--color-text-secondary)] transition-colors relative">
              <ShoppingBag size={20} strokeWidth={1.5} />
              {totals.count > 0 && (
                <span className="cart-count absolute top-0.5 right-0.5 w-[17px] h-[17px] bg-[var(--color-text-primary)] text-white text-[10px] font-semibold rounded-full flex items-center justify-center">
                  {totals.count}
                </span>
              )}
            </button>
            <Link href="/auth" className="hidden md:flex w-9 h-9 items-center justify-center text-[var(--color-text-primary)] hover:text-[var(--color-text-secondary)] transition-colors">
              <User size={20} strokeWidth={1.5} />
            </Link>
            <button title="Toggle menu" aria-label="Toggle menu" className="md:hidden w-9 h-9 flex items-center justify-center text-[var(--color-text-primary)]" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden bg-[#f9f7f3] border-t border-[var(--color-border)] px-6 py-5 flex flex-col gap-4">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
                className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[var(--color-text-primary)] py-2 border-b border-[#ece7dd]">
                {l.label}
              </Link>
            ))}
            <Link href="/auth" onClick={() => setMobileOpen(false)} className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[var(--color-text-primary)]">Account</Link>
          </div>
        )}
      </nav>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
