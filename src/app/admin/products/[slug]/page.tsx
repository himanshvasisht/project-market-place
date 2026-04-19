import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PRODUCTS, formatINR } from '@/lib/data';

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function AdminProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const bySlug = PRODUCTS.find((p) => p.slug === slug);
  const byId = PRODUCTS.find((p) => String(p.id) === slug);
  const product = bySlug || byId;

  if (!product) notFound();

  return (
    <div className="p-8">
      <div className="max-w-[900px] bg-white border border-[#E8E6E1] rounded-lg p-7">
        <p className="text-[11px] uppercase tracking-[0.08em] text-[#B0ADA6] mb-2">Admin Product Preview</p>
        <h1 className="text-[28px] font-[500] mb-3">{product.name}</h1>
        <p className="text-[14px] text-[#6B6B6B] mb-4">SKU: {product.sku}</p>

        <div className="grid grid-cols-2 gap-4 mb-6 text-[14px]">
          <p><span className="text-[#6B6B6B]">Category:</span> {product.category}</p>
          <p><span className="text-[#6B6B6B]">Price:</span> {formatINR(product.price)}</p>
          <p><span className="text-[#6B6B6B]">Stock:</span> {product.stock}</p>
          <p><span className="text-[#6B6B6B]">Status:</span> {product.status}</p>
        </div>

        <p className="text-[14px] text-[#6B6B6B] mb-6">{product.description}</p>

        <div className="flex gap-3 flex-wrap">
          <Link href="/admin/products" className="border border-[#E8E6E1] px-5 py-2.5 text-[12px] uppercase tracking-[0.06em] font-medium hover:border-[#0A0A0A] transition-colors">
            Back To Products
          </Link>
          <Link href={`/product/${product.slug}`} className="bg-[#0A0A0A] text-white px-5 py-2.5 text-[12px] uppercase tracking-[0.06em] font-medium hover:bg-[#2C2C2C] transition-colors">
            Open Storefront Page
          </Link>
        </div>
      </div>
    </div>
  );
}
