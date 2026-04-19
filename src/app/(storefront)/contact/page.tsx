import Footer from '@/components/Footer';

export default function ContactPage() {
  return (
    <>
      <section className="section-pad-tight">
        <div className="section-shell max-w-[980px]">
          <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[var(--color-text-muted)] mb-3">Contact</p>
          <h1 className="text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.02] mb-4">Let&apos;s talk style and support</h1>
          <p className="text-[15px] text-[var(--color-text-secondary)] max-w-[58ch] leading-relaxed mb-10">
            Reach out for order support, collaboration inquiries, or product guidance. Our team usually replies within 24 hours.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[10px] p-6">
              <h2 className="text-[22px] mb-4">Send us a message</h2>
              <form className="space-y-3">
                <input placeholder="Your name" className="w-full h-12 border border-[var(--color-border)] px-4 text-[14px] outline-none focus:border-[var(--color-accent)]" />
                <input placeholder="Email address" type="email" className="w-full h-12 border border-[var(--color-border)] px-4 text-[14px] outline-none focus:border-[var(--color-accent)]" />
                <textarea placeholder="How can we help?" rows={5} className="w-full border border-[var(--color-border)] px-4 py-3 text-[14px] outline-none focus:border-[var(--color-accent)] resize-none" />
                <button type="button" className="bg-[var(--color-accent)] text-white px-7 py-3 text-[11px] uppercase tracking-[0.12em] font-semibold rounded-[4px] hover:bg-[var(--color-accent-hover)]">Send Message</button>
              </form>
            </div>

            <div className="bg-[#e9e4db] border border-[var(--color-border)] rounded-[10px] p-6">
              <h2 className="text-[22px] mb-4">Studio info</h2>
              <div className="space-y-3 text-[14px] text-[var(--color-text-secondary)]">
                <p><span className="font-semibold text-[var(--color-text-primary)]">Email:</span> hello@wearix.studio</p>
                <p><span className="font-semibold text-[var(--color-text-primary)]">Phone:</span> +91 98765 00000</p>
                <p><span className="font-semibold text-[var(--color-text-primary)]">Address:</span> 42 Fashion Street, Bengaluru</p>
                <p><span className="font-semibold text-[var(--color-text-primary)]">Hours:</span> Mon - Sat, 10:00 AM - 7:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
