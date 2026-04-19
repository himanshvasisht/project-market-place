'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Truck, ShieldCheck, RotateCcw, Star } from 'lucide-react';
import { Product, PRODUCTS, formatINR } from '@/lib/data';
import { useCartStore, useWishlistStore } from '@/lib/store';
import ProductCard from '@/components/ProductCard';
import Footer from '@/components/Footer';

export default function ProductDetailClient({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const { has, toggle } = useWishlistStore();

  const [size, setSize] = useState(product.sizes[0] || 'M');
  const [color, setColor] = useState(product.colors[0] || 'Black');
  const [qty, setQty] = useState(1);
  const [imageIndex, setImageIndex] = useState(0);

  const wishlisted = has(product.id);
  const gallery = [product.img1, product.img2];

  const related = useMemo(
    () => PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4),
    [product.category, product.id],
  );

  const onAddToCart = () => {
    for (let i = 0; i < qty; i += 1) {
      addItem(product, size, color);
    }
  };

  return (
    <>
      <section className="section-pad-tight">
        <div className="section-shell">
          <div className="mb-6 text-[11px] tracking-[0.1em] uppercase text-[var(--color-text-muted)]">
            <Link href="/" className="hover:text-[var(--color-text-primary)]">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/shop" className="hover:text-[var(--color-text-primary)]">Shop</Link>
            <span className="mx-2">/</span>
            <span className="text-[var(--color-text-primary)]">{product.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-12">
            <div>
              <div className="relative aspect-[4/5] rounded-[10px] overflow-hidden bg-[#e9e4db] mb-3">
                <Image src={gallery[imageIndex]} alt={product.name} fill priority className="object-cover" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {gallery.map((img, i) => (
                  <button
                    key={img}
                    title={`View image ${i + 1}`}
                    aria-label={`View image ${i + 1}`}
                    onClick={() => setImageIndex(i)}
                    className={`relative aspect-[4/5] rounded-[10px] overflow-hidden border-2 transition-all ${imageIndex === i ? 'border-[#191816]' : 'border-transparent hover:border-[#dad4c9]'}`}
                  >
                    <Image src={img} alt={`${product.name} view ${i + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[var(--color-text-muted)] mb-2">{product.category}</p>
              <h1 className="text-[clamp(2rem,4vw,3.3rem)] leading-[1.02] mb-4">{product.name}</h1>
              <div className="flex items-center gap-3 mb-5">
                <p className="text-[26px] font-semibold text-[var(--color-text-primary)]">{formatINR(product.price)}</p>
                <p className="text-[16px] text-[var(--color-text-muted)] line-through">{formatINR(product.oldPrice)}</p>
                <span className="text-[11px] uppercase tracking-[0.1em] font-semibold bg-[#191816] text-white rounded-full px-3 py-1">-{product.discount}%</span>
              </div>

              <div className="flex items-center gap-1 mb-6 text-[#ba7517]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" className={i < Math.round(product.rating) ? '' : 'opacity-25'} />
                ))}
                <span className="ml-2 text-[13px] text-[var(--color-text-secondary)]">{product.rating.toFixed(1)} ({product.reviews} reviews)</span>
              </div>

              <p className="text-[15px] leading-relaxed text-[var(--color-text-secondary)] mb-7">{product.description}</p>

              <div className="mb-6">
                <p className="text-[11px] uppercase tracking-[0.1em] font-semibold text-[var(--color-text-muted)] mb-2">Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`px-4 py-2 text-[12px] font-semibold rounded-full border transition-all ${size === s ? 'bg-[#191816] text-white border-[#191816]' : 'border-[#dad4c9] text-[var(--color-text-secondary)] hover:border-[#191816] hover:text-[var(--color-text-primary)]'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-7">
                <p className="text-[11px] uppercase tracking-[0.1em] font-semibold text-[var(--color-text-muted)] mb-2">Color</p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setColor(c)}
                      className={`px-4 py-2 text-[12px] font-semibold rounded-full border transition-all ${color === c ? 'bg-[#191816] text-white border-[#191816]' : 'border-[#dad4c9] text-[var(--color-text-secondary)] hover:border-[#191816] hover:text-[var(--color-text-primary)]'}`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 mb-6">
                <div className="inline-flex items-center border border-[#dad4c9] rounded-[6px] overflow-hidden">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-10 h-10 text-[18px] text-[var(--color-text-secondary)] hover:bg-[#ebe7df]">-</button>
                  <span className="w-10 text-center text-[14px] font-semibold">{qty}</span>
                  <button onClick={() => setQty((q) => q + 1)} className="w-10 h-10 text-[18px] text-[var(--color-text-secondary)] hover:bg-[#ebe7df]">+</button>
                </div>

                <button
                  onClick={onAddToCart}
                  className="flex-1 bg-[#191816] text-white py-3.5 px-5 text-[12px] font-semibold tracking-[0.1em] uppercase rounded-[6px] hover:bg-[#34312c]"
                >
                  Add To Cart
                </button>

                <button
                  title="Toggle wishlist"
                  aria-label="Toggle wishlist"
                  onClick={() => toggle(product.id)}
                  className={`w-11 h-11 rounded-[6px] border flex items-center justify-center transition-all ${wishlisted ? 'border-[#c04848] text-[#c04848] bg-[#fcebeb]' : 'border-[#dad4c9] text-[var(--color-text-secondary)] hover:border-[#191816] hover:text-[#191816]'}`}
                >
                  <Heart size={18} fill={wishlisted ? 'currentColor' : 'none'} />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 text-[12px]">
                <div className="border border-[#dad4c9] rounded-[8px] p-3.5 flex items-start gap-2 text-[var(--color-text-secondary)]"><Truck size={14} className="mt-0.5" /><span>Fast shipping on all prepaid orders</span></div>
                <div className="border border-[#dad4c9] rounded-[8px] p-3.5 flex items-start gap-2 text-[var(--color-text-secondary)]"><RotateCcw size={14} className="mt-0.5" /><span>Easy 7-day returns and exchanges</span></div>
                <div className="border border-[#dad4c9] rounded-[8px] p-3.5 flex items-start gap-2 text-[var(--color-text-secondary)]"><ShieldCheck size={14} className="mt-0.5" /><span>Secure checkout and verified quality</span></div>
              </div>

              <div className="text-[13px] text-[var(--color-text-secondary)] space-y-1.5">
                <p><span className="font-semibold text-[var(--color-text-primary)]">Material:</span> {product.material}</p>
                <p><span className="font-semibold text-[var(--color-text-primary)]">SKU:</span> {product.sku}</p>
                <p><span className="font-semibold text-[var(--color-text-primary)]">Availability:</span> {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-pad-tight bg-[#e9e4db]">
          <div className="section-shell">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.1em] font-semibold text-[var(--color-text-muted)] mb-2">You May Also Like</p>
                <h2 className="text-[clamp(1.8rem,3.6vw,3rem)]">Related pieces from {product.category}</h2>
              </div>
              <Link href="/shop" className="hidden md:block text-[11px] uppercase tracking-[0.1em] font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">View all products</Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-9">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </>
  );
}
