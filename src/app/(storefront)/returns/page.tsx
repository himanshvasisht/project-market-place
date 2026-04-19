import Footer from '@/components/Footer';

export default function ReturnsPage() {
  return (
    <>
      <section className="section-pad-tight">
        <div className="section-shell max-w-[980px]">
          <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[var(--color-text-muted)] mb-3">Support</p>
          <h1 className="text-[clamp(2.2rem,5vw,4rem)] leading-[1.02] mb-5">Returns and refunds policy</h1>
          <div className="space-y-4 text-[15px] text-[var(--color-text-secondary)] leading-relaxed">
            <p>Returns are accepted within 7 days of delivery for unworn items with original tags.</p>
            <p>Refunds are processed to the original payment method within 5 to 7 business days after quality check.</p>
            <p>To initiate a return, contact our team via the contact page with your order ID.</p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
