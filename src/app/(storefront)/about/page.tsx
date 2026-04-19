import Footer from '@/components/Footer';

export default function AboutPage() {
  return (
    <>
      <section className="section-pad-tight">
        <div className="section-shell max-w-[980px]">
          <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[var(--color-text-muted)] mb-3">About</p>
          <h1 className="text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.02] mb-5">A modern label built for everyday confidence</h1>
          <p className="text-[15px] text-[var(--color-text-secondary)] max-w-[62ch] leading-relaxed mb-10">
            Wearix creates premium pieces that blend clean silhouettes, comfort-first construction, and long-term wearability.
            We focus on timeless cuts and practical detail so your wardrobe stays relevant season after season.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: 'Design First', text: 'Every piece is prototyped for movement, comfort, and proportion.' },
              { title: 'Better Materials', text: 'We prioritize soft, resilient fabrics that hold shape over time.' },
              { title: 'Built To Last', text: 'From stitching to finishing, each product is made for repeat wear.' },
            ].map((item) => (
              <article key={item.title} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[10px] p-5">
                <h2 className="text-[22px] mb-2">{item.title}</h2>
                <p className="text-[14px] text-[var(--color-text-secondary)] leading-relaxed">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
