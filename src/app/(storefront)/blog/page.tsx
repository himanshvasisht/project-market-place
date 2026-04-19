import Footer from '@/components/Footer';

const posts = [
  {
    title: 'How to master the art of minimal street style',
    meta: 'Style Guide · 8 min read',
  },
  {
    title: 'Elevate everyday outfits using modern minimalist styling',
    meta: 'Fashion Tips · 8 min read',
  },
  {
    title: 'Build a capsule wardrobe that works year round',
    meta: 'Style Guide · 5 min read',
  },
];

export default function BlogPage() {
  return (
    <>
      <section className="section-pad-tight">
        <div className="section-shell max-w-[980px]">
          <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[var(--color-text-muted)] mb-3">Blog</p>
          <h1 className="text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.02] mb-5">Style stories and practical wardrobe advice</h1>
          <p className="text-[15px] text-[var(--color-text-secondary)] max-w-[60ch] leading-relaxed mb-10">
            Learn how to build modern looks with fewer, better pieces that feel effortless from weekday to weekend.
          </p>

          <div className="space-y-4">
            {posts.map((post) => (
              <article key={post.title} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[10px] p-6">
                <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--color-text-muted)] mb-2">{post.meta}</p>
                <h2 className="text-[26px] leading-[1.08]">{post.title}</h2>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
