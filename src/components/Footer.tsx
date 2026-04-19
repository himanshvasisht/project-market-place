import Link from 'next/link';

const SOCIAL = [
  { label: 'IN', name: 'Instagram', href: '/blog' },
  { label: 'TW', name: 'Twitter', href: '/blog' },
  { label: 'YT', name: 'YouTube', href: '/blog' },
  { label: 'FB', name: 'Facebook', href: '/blog' },
];


export default function Footer() {
  return (
    <footer className="bg-[#161412] text-[#f4eee5] pt-16 pb-8 mt-0">
      <div className="section-shell">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <p className="text-[34px] leading-none tracking-[-0.03em] mb-4 [font-family:var(--font-display)]">Wearix</p>
            <p className="text-[14px] text-[#c7bdae] leading-relaxed mb-5">A sophisticated store made for modern, minimalist wardrobes and refined everyday wear.</p>
            <div className="flex gap-2 mb-5">
              <input placeholder="Your email" className="flex-1 h-10 border border-[#4b463f] px-3 text-[13px] bg-transparent text-[#f4eee5] placeholder:text-[#998f83] focus:border-[#f4eee5] outline-none rounded-[4px]" />
              <button className="px-4 h-10 bg-[#f4eee5] text-[#161412] text-[11px] uppercase tracking-[0.1em] font-semibold hover:bg-white transition-colors rounded-[4px]">Join</button>
            </div>
            <p className="text-[11px] text-[#998f83] tracking-[0.08em] uppercase">Subscribe for 10% off your first order.</p>
          </div>

          {/* Shop */}
          <div>
            <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[#b7aca0] mb-5">Quick Links</p>
            <div className="flex flex-col gap-3">
              <Link href="/" className="text-[14px] text-[#f4eee5] hover:text-white transition-colors">Home</Link>
              <Link href="/shop" className="text-[14px] text-[#f4eee5] hover:text-white transition-colors">Shop</Link>
              <Link href="/about" className="text-[14px] text-[#f4eee5] hover:text-white transition-colors">About</Link>
              <Link href="/blog" className="text-[14px] text-[#f4eee5] hover:text-white transition-colors">Blog</Link>
              <Link href="/contact" className="text-[14px] text-[#f4eee5] hover:text-white transition-colors">Contact</Link>
            </div>
          </div>

          {/* Support */}
          <div>
            <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[#b7aca0] mb-5">Support</p>
            <div className="flex flex-col gap-3">
              <Link href="/track" className="text-[14px] text-[#f4eee5] hover:text-white transition-colors">Track Order</Link>
              <Link href="/returns" className="text-[14px] text-[#f4eee5] hover:text-white transition-colors">Returns & Refunds</Link>
              <Link href="/size-guide" className="text-[14px] text-[#f4eee5] hover:text-white transition-colors">Size Guide</Link>
              <Link href="/faq" className="text-[14px] text-[#f4eee5] hover:text-white transition-colors">FAQ</Link>
              <Link href="/contact" className="text-[14px] text-[#f4eee5] hover:text-white transition-colors">Contact Us</Link>
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[#b7aca0] mb-5">Follow Us</p>
            <div className="flex gap-3 mb-4">
              {SOCIAL.map((s) => (
                <a key={s.label} href={s.href} title={s.name}
                  className="w-9 h-9 border border-[#4b463f] flex items-center justify-center text-[10px] font-bold text-[#c7bdae] hover:text-white hover:border-[#c7bdae] transition-colors rounded-[4px] tracking-[0.04em]">
                  {s.label}
                </a>
              ))}
            </div>
            <p className="text-[13px] text-[#c7bdae]">@wearix.studio</p>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 border-t border-[#342f2a] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[12px] text-[#998f83]">© 2026 Wearix. All rights reserved.</p>
          <div className="flex items-center gap-3 text-[#998f83]">
            {['VISA', 'MC', 'UPI', 'RuPay', 'COD'].map((p) => (
              <span key={p} className="text-[10px] font-semibold tracking-wider border border-[#4b463f] px-2 py-1 rounded-[4px]">{p}</span>
            ))}
            <span className="text-[11px]">SSL Secured</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
