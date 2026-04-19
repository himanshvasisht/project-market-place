import Footer from '@/components/Footer';

export default function SizeGuidePage() {
  return (
    <>
      <section className="section-pad-tight">
        <div className="section-shell max-w-[980px]">
          <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[var(--color-text-muted)] mb-3">Support</p>
          <h1 className="text-[clamp(2.2rem,5vw,4rem)] leading-[1.02] mb-5">Size guide</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[14px]">
            {[
              { size: 'S', chest: '36-38 in', waist: '30-32 in' },
              { size: 'M', chest: '38-40 in', waist: '32-34 in' },
              { size: 'L', chest: '40-42 in', waist: '34-36 in' },
            ].map((item) => (
              <div key={item.size} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[10px] p-5">
                <p className="text-[20px] mb-2">{item.size}</p>
                <p className="text-[var(--color-text-secondary)]">Chest: {item.chest}</p>
                <p className="text-[var(--color-text-secondary)]">Waist: {item.waist}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[14px] text-[var(--color-text-secondary)]">If you are between two sizes, we recommend choosing the larger size for a relaxed fit.</p>
        </div>
      </section>
      <Footer />
    </>
  );
}
