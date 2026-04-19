'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import Footer from '@/components/Footer';

const COLLECTIONS = [
  {
    label: 'Men',
    title: 'Premium modern collection for men',
    body: 'Upgrade your daily look with crafted pieces made from fine fabrics for lasting comfort and timeless style.',
    price: '$45.00 - $180.00',
    img: 'https://framerusercontent.com/images/FFAlreqmltBbtn7iNy9lIQTMI.png?width=968&height=1024',
    href: '/shop?category=Men',
  },
  {
    label: 'Women',
    title: 'Modern daily wear for women',
    body: 'Elevate your style with signature soft pieces designed to make every day feel fresh and effortlessly special.',
    price: '$35.00 - $150.00',
    img: 'https://framerusercontent.com/images/VW4VJmmdCt9WP6FoBGWnqDq6VS8.png?width=950&height=1024',
    href: '/shop?category=Women',
  },
  {
    label: 'Kids',
    title: 'Modern easy styles for children',
    body: 'Give children soft touch gear designed for play, movement, and long-lasting wear through busy days.',
    price: '$25.00 - $90.00',
    img: 'https://framerusercontent.com/images/MLJe7H4csZkBunu5nEk84enCjM.png?width=965&height=1024',
    href: '/shop?category=Kids',
  },
];

const STYLE_FEATURES = [
  {
    title: 'Everyday Comfort',
    desc: 'Designed to feel natural on the body through long and active days.',
    tags: ['All-day wear', 'Comfort', 'Relaxed fit'],
    image: 'https://framerusercontent.com/images/a7qNl1CXTOrgB91iOnO8iwyMrI.jpeg?scale-down-to=1024&width=1200&height=1200',
  },
  {
    title: 'Modern Silhouettes',
    desc: 'Contemporary shapes balance structure and ease for confident styling.',
    tags: ['Balanced fit', 'Modern', 'Structured'],
    image: 'https://framerusercontent.com/images/JBfpcQ5zwrSJimngcpAyoOiP1Hk.png?scale-down-to=1024&width=840&height=1200',
  },
  {
    title: 'Wearable Design',
    desc: 'Design decisions focused on comfort, fit, and real-life wearability.',
    tags: ['Practical', 'Functional', 'Adaptable'],
    image: 'https://framerusercontent.com/images/PHhxud3IFjLeAUBKSfIjoU.jpg?scale-down-to=1024&width=1536&height=2304',
  },
];

const BLOG_POSTS = [
  {
    tag: 'Style Guide',
    title: 'How to master the art of minimal street style',
    meta: '8 min read  Jan 29, 2026',
    image: 'https://framerusercontent.com/images/Or4CSjqekPU2Ug6V0zSDTbgtg.jpg?scale-down-to=1024&width=1734&height=1564',
  },
  {
    tag: 'Fashion Tips',
    title: 'Elevate everyday outfits using modern minimalist styling',
    meta: '8 min read  Dec 30, 2025',
    image: 'https://framerusercontent.com/images/YI6OX1Ix0QFPJHufS272fscYaI.jpg?scale-down-to=1024&width=1060&height=1074',
  },
  {
    tag: 'Style Guide',
    title: 'Build a capsule wardrobe that works year round',
    meta: '5 min read  Nov 22, 2025',
    image: 'https://framerusercontent.com/images/h5mjcigkuGzHUrDKNZj4VOiAg.jpeg?scale-down-to=1024&width=686&height=1200',
  },
];

const COMMUNITY_IMAGES = [
  'https://framerusercontent.com/images/3BJsJKp6d3GMb73lMFLvun3bVxE.png?scale-down-to=1024&width=1082&height=1200',
  'https://framerusercontent.com/images/Q2qaxWvHcpcMDMRF6r6oA7jcK9Q.jpg?scale-down-to=1024&width=920&height=878',
  'https://framerusercontent.com/images/jz6J8tN19rBotBJ08ib9LED2s8.png?scale-down-to=1024&width=900&height=1200',
  'https://framerusercontent.com/images/U7CtuDK0AXUNTwGdENumrlmdyk.png?width=965&height=1024',
  'https://framerusercontent.com/images/PhQ0ou5z6Mj6gzpcsLLi5rS6E0.png?width=619&height=777',
  'https://framerusercontent.com/images/ftObEL64RY81LvY92K11dTejqZ4.png?width=675&height=938',
  'https://framerusercontent.com/images/IEB9QLOzy0qlnSdGfn5jQsBFFVo.png?scale-down-to=1024&width=1200&height=1200',
  'https://framerusercontent.com/images/4zsYQkMwe0g61iw8T3MZGzvhak.png?width=961&height=1024',
];

export default function HomePage() {
  const newArrivals = PRODUCTS.filter((p) => p.badge === 'New').slice(0, 8);
  const bestSellers = PRODUCTS.filter((p) => p.badge === 'Best Seller').slice(0, 8);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: '0px 0px -8% 0px' },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="section-shell min-h-[calc(100vh-110px)] grid grid-cols-1 lg:grid-cols-[1.06fr_0.94fr] items-center gap-7 py-[clamp(3.2rem,8vw,6rem)]">
          <div>
            <p data-reveal className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--color-text-muted)] mb-5">Spring / Summer 2026</p>
            <h1 data-reveal className="delay-1 text-[clamp(2.9rem,8.6vw,6.5rem)] leading-[0.93] max-w-[10ch] mb-6">Premium wear for modern living</h1>
            <p data-reveal className="delay-2 text-[15px] text-[var(--color-text-secondary)] leading-relaxed max-w-[44ch] mb-9">
              Discover our new range of soft clothes made for your daily look and your best days with the finest fabrics.
            </p>
            <div data-reveal className="delay-3 flex flex-wrap items-center gap-3 mb-8">
              <Link href="/shop" className="bg-[var(--color-accent)] text-white px-7 py-3.5 text-[11px] font-semibold tracking-[0.12em] uppercase rounded-[4px] hover:bg-[var(--color-accent-hover)] hover:-translate-y-0.5">
                See All Collections
              </Link>
              <Link href="/contact" className="border border-[var(--color-accent)] text-[var(--color-accent)] px-7 py-3.5 text-[11px] font-semibold tracking-[0.12em] uppercase rounded-[4px] hover:bg-[var(--color-accent)] hover:text-white">
                Contact Us
              </Link>
            </div>
            <div data-reveal className="delay-4 flex flex-wrap gap-x-5 gap-y-2 text-[10px] tracking-[0.14em] uppercase font-semibold text-[var(--color-text-muted)]">
              <span>Urban</span>
              <span>Latest</span>
              <span>Premium</span>
              <span>Arctic</span>
              <span>Casual</span>
              <span>Iconic</span>
            </div>
          </div>

          <div data-reveal="scale" className="delay-2 relative h-[clamp(420px,70vh,760px)] rounded-[10px] overflow-hidden float-drift">
            <Image
              src="https://framerusercontent.com/images/Or4CSjqekPU2Ug6V0zSDTbgtg.jpg?scale-down-to=1024&width=1734&height=1564"
              alt="Hero fashion image"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
            <div className="absolute top-5 left-5 bg-white/90 px-3 py-2 rounded-full text-[10px] uppercase font-semibold tracking-[0.11em]">New Season</div>
            <div className="absolute bottom-5 right-5 rounded-[6px] bg-[#141210]/80 px-4 py-3 text-[#f8f2e9]">
              <p className="text-[10px] uppercase tracking-[0.12em] mb-1">Warm Winter Layers</p>
              <p className="text-[13px]">Soft / Clean / Tailored</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad-tight">
        <div className="section-shell">
          <div data-reveal className="mb-10 md:mb-12 flex items-end justify-between gap-6">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--color-text-muted)] mb-2">New Arrivals</p>
              <h2 className="text-[clamp(2rem,4.2vw,3.35rem)] leading-[1.02]">Fresh fits in our latest drop</h2>
            </div>
            <Link href="/shop?badge=New" className="hidden md:flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">
              See All Collections <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 md:gap-x-5 gap-y-8 md:gap-y-10">
            {newArrivals.map((p, i) => (
              <div key={p.id} data-reveal className={`delay-${(i % 5) + 1}`}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#e9e4db]">
        <div className="section-shell grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <p data-reveal className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--color-text-muted)] mb-3">Since 2014</p>
            <h2 data-reveal className="delay-1 text-[clamp(2.1rem,4.8vw,3.8rem)] leading-[1.01] mb-5">Defining modern style</h2>
            <p data-reveal className="delay-2 text-[15px] leading-relaxed text-[var(--color-text-secondary)] max-w-[48ch] mb-7">
              A decade ago, we set out to redefine the modern silhouette. Today, we merge urban utility with high-end aesthetics in a resilient and beautiful collection.
            </p>
            <div data-reveal className="delay-3 flex gap-3 flex-wrap">
              <Link href="/about" className="bg-[var(--color-accent)] text-white px-6 py-3 text-[11px] font-semibold tracking-[0.1em] uppercase rounded-[4px] hover:bg-[var(--color-accent-hover)]">More About Us</Link>
              <Link href="/contact" className="border border-[var(--color-accent)] text-[var(--color-accent)] px-6 py-3 text-[11px] font-semibold tracking-[0.1em] uppercase rounded-[4px] hover:bg-[var(--color-accent)] hover:text-white">Contact Us</Link>
            </div>
          </div>
          <div data-reveal="scale" className="delay-2 relative h-[clamp(360px,56vw,560px)] rounded-[10px] overflow-hidden">
            <Image src="https://framerusercontent.com/images/6nknFZTNUtU9BA1FnqLy7dPrtmE.png?width=1024&height=1024" alt="Defining modern style section" fill className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section-pad-tight">
        <div className="section-shell">
          <div data-reveal className="mb-10 md:mb-12 flex items-end justify-between gap-6">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--color-text-muted)] mb-2">Best Sellers</p>
              <h2 className="text-[clamp(2rem,4.2vw,3.35rem)] leading-[1.02]">Our signature best selling pieces</h2>
            </div>
            <Link href="/shop" className="hidden md:flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">
              See All Collections <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 md:gap-x-5 gap-y-8 md:gap-y-10">
            {bestSellers.map((p, i) => (
              <div key={p.id} data-reveal className={`delay-${(i % 5) + 1}`}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad-tight">
        <div className="section-shell">
          <div data-reveal className="mb-10">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--color-text-muted)] mb-2">Our Collections</p>
            <h2 className="text-[clamp(2rem,4.2vw,3.35rem)] leading-[1.02] max-w-[18ch]">Modern collections defined by simplicity</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {COLLECTIONS.map((item, i) => (
              <article key={item.label} data-reveal className={`delay-${i + 1} bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[10px] overflow-hidden`}>
                <div className="relative h-[320px]">
                  <Image src={item.img} alt={item.label} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--color-text-muted)] mb-2">{item.label}&apos;s wear</p>
                  <h3 className="text-[25px] leading-[1.12] mb-3">{item.title}</h3>
                  <p className="text-[14px] text-[var(--color-text-secondary)] leading-relaxed mb-4">{item.body}</p>
                  <p className="text-[13px] text-[var(--color-text-secondary)] mb-5">Pricing starts from {item.price}</p>
                  <Link href={item.href} className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--color-text-primary)] border-b border-[var(--color-text-primary)] pb-1 hover:text-[var(--color-text-secondary)] hover:border-[var(--color-text-secondary)]">
                    All Collections
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#191816] text-[#f6f0e7]">
        <div className="section-shell">
          <div data-reveal className="text-center mb-10 md:mb-14">
            <p className="text-[11px] uppercase font-semibold tracking-[0.14em] text-[#c5b9a7] mb-3">What Defines Our Wear</p>
            <h2 className="text-[clamp(2.1rem,4.8vw,4.2rem)] leading-[1.02] max-w-[14ch] mx-auto mb-4">Where style meets ease</h2>
            <p className="text-[15px] text-[#d4cabb] max-w-[62ch] mx-auto leading-relaxed">
              Thoughtful design blending modern style, comfort, and versatility for everyday living across lifestyles.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {STYLE_FEATURES.map((item, i) => (
              <article key={item.title} data-reveal className={`delay-${i + 1} border border-[#3a342d] rounded-[10px] overflow-hidden bg-[#201d1a]`}>
                <div className="relative h-[300px]">
                  <Image src={item.image} alt={item.title} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-[26px] leading-[1.08] mb-2">{item.title}</h3>
                  <p className="text-[14px] text-[#d1c6b7] leading-relaxed mb-4">{item.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 border border-[#4b443b] rounded-full text-[#cabfb1]">{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad-tight">
        <div className="section-shell">
          <div data-reveal className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[10px] p-7 md:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 items-center">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--color-text-muted)] mb-3">Customer Reviews</p>
              <h2 className="text-[clamp(2.1rem,4.5vw,3.6rem)] leading-[1.02] mb-5">The voice of quality</h2>
              <p className="text-[16px] leading-relaxed text-[var(--color-text-secondary)] max-w-[56ch] mb-5">
                Experience the difference through the words of customers who value premium fabrics and timeless design. The tailored fit is perfect for daily work and off-duty styling.
              </p>
              <p className="text-[14px] font-semibold text-[var(--color-text-primary)]">James Carter</p>
              <p className="text-[12px] uppercase tracking-[0.1em] text-[var(--color-text-muted)] mt-1">Creative Director  ·  4.9/5 from 1k+ reviews</p>
            </div>
            <div data-reveal="scale" className="delay-2 relative h-[330px] rounded-[10px] overflow-hidden">
              <Image src="https://framerusercontent.com/images/UDfLjRvzk0xpuvTb0EisZ50R4B8.png?width=512&height=512" alt="Customer portrait" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad-tight">
        <div className="section-shell">
          <div data-reveal className="mb-9 flex items-end justify-between gap-6">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--color-text-muted)] mb-2">Wearix Voice</p>
              <h2 className="text-[clamp(2rem,4.2vw,3.35rem)] leading-[1.02] max-w-[16ch]">Elevating your daily style journey</h2>
            </div>
            <Link href="/blog" className="hidden md:flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">
              Read All Blogs <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {BLOG_POSTS.map((post, i) => (
              <article key={post.title} data-reveal className={`delay-${i + 1} bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[10px] overflow-hidden`}>
                <div className="relative h-[220px]">
                  <Image src={post.image} alt={post.title} fill className="object-cover" />
                </div>
                <div className="p-5">
                  <p className="text-[10px] uppercase tracking-[0.12em] font-semibold text-[var(--color-text-muted)] mb-2">{post.tag}</p>
                  <h3 className="text-[23px] leading-[1.13] mb-3">{post.title}</h3>
                  <p className="text-[12px] uppercase tracking-[0.09em] text-[var(--color-text-secondary)]">{post.meta}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#e9e4db]">
        <div className="section-shell">
          <div data-reveal className="mb-9 md:mb-10">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--color-text-muted)] mb-2">Stay Connected</p>
            <h2 className="text-[clamp(2rem,4.2vw,3.35rem)] leading-[1.02] max-w-[18ch]">See our community in modern silhouettes</h2>
            <p className="text-[14px] mt-4 max-w-[56ch] text-[var(--color-text-secondary)]">
              Connect with us on social media for a daily dose of fresh style, featuring exclusive looks from our community.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {COMMUNITY_IMAGES.map((image, i) => (
              <div key={image} data-reveal="scale" className={`delay-${(i % 5) + 1} relative aspect-[4/5] rounded-[10px] overflow-hidden`}>
                <Image src={image} alt={`Community look ${i + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>
          <div data-reveal className="delay-2 mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="bg-[var(--color-accent)] text-white px-6 py-3 text-[11px] font-semibold tracking-[0.12em] uppercase rounded-[4px] hover:bg-[var(--color-accent-hover)]">
              See Collections
            </Link>
            <Link href="/contact" className="border border-[var(--color-accent)] text-[var(--color-accent)] px-6 py-3 text-[11px] font-semibold tracking-[0.12em] uppercase rounded-[4px] hover:bg-[var(--color-accent)] hover:text-white">
              Subscribe
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
