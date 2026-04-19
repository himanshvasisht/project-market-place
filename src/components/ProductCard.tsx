'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Product, formatINR } from '@/lib/data';
import { useCartStore, useWishlistStore } from '@/lib/store';

interface Props { product: Product; }

export default function ProductCard({ product }: Props) {
  const addItem = useCartStore((s) => s.addItem);
  const { toggle, has } = useWishlistStore();
  const wishlisted = has(product.id);

  return (
    <div className="product-card group cursor-pointer">
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#e9e4db] rounded-[6px]">
        {/* Primary image */}
        <Image src={product.img1} alt={product.name} fill
          className="card-img-primary object-cover transition-opacity duration-300" />
        {/* Secondary image (hover) */}
        <Image src={product.img2} alt={product.name} fill
          className="card-img-secondary object-cover absolute inset-0 transition-opacity duration-300" />

        {/* Badge */}
        {product.badge && (
          <span className={`absolute top-3 left-3 text-[9px] font-semibold tracking-[0.12em] uppercase px-2.5 py-1 rounded-full ${product.badge === 'Sale' ? 'bg-[#b8613f] text-white' : 'bg-[#191816] text-white'}`}>
            {product.badge}
          </span>
        )}

        {/* Wishlist */}
        <button title="Toggle wishlist" aria-label="Toggle wishlist" onClick={(e) => { e.preventDefault(); toggle(product.id); }}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full bg-white/85 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 ${wishlisted ? 'text-[#C04848]' : 'text-[#191816]'}`}>
          <Heart size={15} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>

        {/* Quick Add (hover) */}
        <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200">
          <button onClick={(e) => { e.preventDefault(); addItem(product, product.sizes[0], product.colors[0]); }}
            className="w-full bg-[#191816] text-white text-[11px] font-semibold tracking-[0.1em] uppercase py-3 hover:bg-[#34312c] transition-colors rounded-[4px]">
            Quick Add
          </button>
        </div>
      </div>

      {/* Info */}
      <Link href={`/product/${product.slug}`} className="block">
        <div className="pt-4 flex justify-between items-start gap-2">
          <p className="text-[14px] font-medium text-[#1c1a17] leading-tight flex-1">{product.name}</p>
          <div className="text-right flex-shrink-0">
            <p className="text-[14px] font-semibold text-[#1c1a17]">{formatINR(product.price)}</p>
            {product.oldPrice && (
              <p className="text-[11px] text-[#8f877c] line-through">{formatINR(product.oldPrice)}</p>
            )}
          </div>
        </div>
        <p className="text-[11px] tracking-[0.04em] uppercase text-[#8f877c] mt-1.5">{product.colors.slice(0, 3).join(' · ')}</p>
      </Link>
    </div>
  );
}
