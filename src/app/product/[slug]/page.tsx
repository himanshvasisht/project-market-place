'use server';
import { PRODUCTS } from '@/lib/data';
import { notFound } from 'next/navigation';
import ProductDetailClient from './client';

interface Props { params: { slug: string } }

export default async function ProductPage({ params }: Props) {
  const product = PRODUCTS.find((p) => p.slug === params.slug);
  if (!product) notFound();
  return <ProductDetailClient product={product!} />;
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}
