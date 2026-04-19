import { redirect } from 'next/navigation';

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function AdminProductAliasPage({ params }: Props) {
  const { slug } = await params;
  redirect(`/admin/products/${slug}`);
}
