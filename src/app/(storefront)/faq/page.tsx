import Footer from '@/components/Footer';

const faqs = [
  {
    q: 'How long does shipping take?',
    a: 'Standard delivery takes 5 to 7 business days and express delivery takes 2 business days.',
  },
  {
    q: 'Can I change my order after placing it?',
    a: 'Yes, you can request changes within 2 hours of placing your order.',
  },
  {
    q: 'Do you offer cash on delivery?',
    a: 'Yes, COD is available for selected pin codes with a small handling fee.',
  },
];

export default function FaqPage() {
  return (
    <>
      <section className="section-pad-tight">
        <div className="section-shell max-w-[980px]">
          <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[var(--color-text-muted)] mb-3">Support</p>
          <h1 className="text-[clamp(2.2rem,5vw,4rem)] leading-[1.02] mb-6">Frequently asked questions</h1>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <article key={faq.q} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[10px] p-5">
                <h2 className="text-[22px] mb-2">{faq.q}</h2>
                <p className="text-[14px] text-[var(--color-text-secondary)] leading-relaxed">{faq.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
