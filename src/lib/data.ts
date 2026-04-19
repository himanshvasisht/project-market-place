// ============================================
// MOCK DATA — Replace with API calls later
// ============================================

export interface Product {
  id: number;
  slug: string;
  name: string;
  category: string;
  price: number;
  oldPrice: number;
  discount: number;
  sizes: string[];
  colors: string[];
  stock: number;
  rating: number;
  reviews: number;
  badge: string | null;
  img1: string;
  img2: string;
  description: string;
  material: string;
  sku: string;
  status: 'Published' | 'Draft' | 'Out of Stock' | 'Archived';
}

export interface OrderItem {
  productId: number;
  name: string;
  size: string;
  color: string;
  qty: number;
  price: number;
  img: string;
}

export interface Order {
  id: string;
  customer: { name: string; email: string; phone: string };
  address: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  payment: { method: string; status: string; txnId: string | null };
  status: string;
  date: string;
  delivery: string;
  timeline: { label: string; time: string; done: boolean; active?: boolean }[];
}

export const PRODUCTS: Product[] = [
  { id: 1, slug: 'relaxed-linen-shirt', name: 'Relaxed Linen Shirt', category: 'Men', price: 2499, oldPrice: 3299, discount: 24, sizes: ['S','M','L','XL'], colors: ['White','Olive','Navy'], stock: 18, rating: 4.8, reviews: 124, badge: 'New', img1: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&q=80', img2: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80', description: 'A breathable, premium linen shirt crafted for modern comfort.', material: '100% Belgian Linen', sku: 'LIN-001-M', status: 'Published' },
  { id: 2, slug: 'structured-blazer', name: 'Structured Blazer', category: 'Women', price: 5999, oldPrice: 7999, discount: 25, sizes: ['XS','S','M','L'], colors: ['Black','Camel','Cream'], stock: 9, rating: 4.9, reviews: 87, badge: 'Best Seller', img1: 'https://images.unsplash.com/photo-1594938374182-a57ed3b3ce78?w=600&q=80', img2: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', description: 'A timeless structured blazer that transitions from boardroom to weekend.', material: '80% Wool, 20% Polyester', sku: 'BLZ-002-W', status: 'Published' },
  { id: 3, slug: 'wide-leg-trousers', name: 'Wide Leg Trousers', category: 'Women', price: 3299, oldPrice: 4499, discount: 27, sizes: ['XS','S','M','L','XL'], colors: ['Stone','Black','Olive'], stock: 22, rating: 4.7, reviews: 63, badge: 'New', img1: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80', img2: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80', description: 'Flowing wide-leg silhouette in premium fabric. Elevated everyday wear.', material: '95% Viscose, 5% Elastane', sku: 'TRS-003-W', status: 'Published' },
  { id: 4, slug: 'classic-crew-tee', name: 'Classic Crew Tee', category: 'Men', price: 999, oldPrice: 1499, discount: 33, sizes: ['S','M','L','XL','XXL'], colors: ['White','Black','Grey','Navy'], stock: 45, rating: 4.6, reviews: 210, badge: null, img1: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80', img2: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600&q=80', description: 'The perfect everyday tee. Soft supima cotton, relaxed fit.', material: '100% Supima Cotton', sku: 'TEE-004-M', status: 'Published' },
  { id: 5, slug: 'kids-hoodie-set', name: 'Kids Hoodie Set', category: 'Kids', price: 1799, oldPrice: 2499, discount: 28, sizes: ['2-3Y','4-5Y','6-7Y','8-9Y'], colors: ['Pink','Blue','Yellow'], stock: 31, rating: 4.8, reviews: 55, badge: 'New', img1: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=600&q=80', img2: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80', description: 'Cozy hoodie and jogger set for the little ones. Soft fleece interior.', material: '100% Cotton Fleece', sku: 'KID-005-K', status: 'Published' },
  { id: 6, slug: 'pleated-midi-skirt', name: 'Pleated Midi Skirt', category: 'Women', price: 2799, oldPrice: 3799, discount: 26, sizes: ['XS','S','M','L'], colors: ['Dusty Rose','Black','Sage'], stock: 14, rating: 4.7, reviews: 91, badge: 'Best Seller', img1: 'https://images.unsplash.com/photo-1583496661160-fb5218b5f1e0?w=600&q=80', img2: 'https://images.unsplash.com/photo-1566206091558-7f218b696731?w=600&q=80', description: 'Effortlessly elegant pleated midi skirt.', material: '100% Polyester Satin', sku: 'SKT-006-W', status: 'Published' },
  { id: 7, slug: 'slim-chino-pant', name: 'Slim Chino Pant', category: 'Men', price: 2199, oldPrice: 2999, discount: 27, sizes: ['S','M','L','XL'], colors: ['Khaki','Navy','Olive','Black'], stock: 28, rating: 4.5, reviews: 148, badge: null, img1: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80', img2: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80', description: 'Versatile slim-fit chino. Smart casual staple.', material: '98% Cotton, 2% Elastane', sku: 'CHN-007-M', status: 'Published' },
  { id: 8, slug: 'oversized-hoodie', name: 'Oversized Hoodie', category: 'Women', price: 2999, oldPrice: 3999, discount: 25, sizes: ['S','M','L','XL'], colors: ['Cream','Charcoal','Mauve'], stock: 5, rating: 4.9, reviews: 176, badge: 'Best Seller', img1: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80', img2: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&q=80', description: 'Cloud-soft oversized hoodie. Ultimate comfort meets effortless style.', material: '80% Cotton, 20% Polyester', sku: 'HOD-008-W', status: 'Published' },
  { id: 9, slug: 'denim-jacket', name: 'Classic Denim Jacket', category: 'Men', price: 3499, oldPrice: 4999, discount: 30, sizes: ['S','M','L','XL'], colors: ['Light Wash','Dark Wash'], stock: 20, rating: 4.6, reviews: 102, badge: 'Sale', img1: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&q=80', img2: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=80', description: 'A wardrobe essential. Premium denim with a broken-in feel.', material: '100% Cotton Denim', sku: 'DNM-009-M', status: 'Published' },
  { id: 10, slug: 'floral-summer-dress', name: 'Floral Summer Dress', category: 'Women', price: 2499, oldPrice: 3499, discount: 29, sizes: ['XS','S','M','L'], colors: ['Floral Blue','Floral Pink'], stock: 16, rating: 4.8, reviews: 134, badge: 'New', img1: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80', img2: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80', description: 'Lightweight floral dress perfect for sunny days.', material: '100% Viscose', sku: 'DRS-010-W', status: 'Published' },
  { id: 11, slug: 'merino-wool-sweater', name: 'Merino Wool Sweater', category: 'Men', price: 4299, oldPrice: 5999, discount: 28, sizes: ['S','M','L','XL'], colors: ['Camel','Navy','Forest'], stock: 12, rating: 4.7, reviews: 89, badge: null, img1: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80', img2: 'https://images.unsplash.com/photo-1614975059251-992f11792b9f?w=600&q=80', description: 'Ultra-soft merino wool sweater for colder seasons.', material: '100% Merino Wool', sku: 'SWT-011-M', status: 'Published' },
  { id: 12, slug: 'cargo-joggers', name: 'Cargo Joggers', category: 'Men', price: 1999, oldPrice: 2799, discount: 29, sizes: ['S','M','L','XL','XXL'], colors: ['Olive','Black','Grey'], stock: 33, rating: 4.5, reviews: 77, badge: 'Sale', img1: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&q=80', img2: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80', description: 'Functional cargo joggers with deep pockets.', material: '100% Cotton Twill', sku: 'JOG-012-M', status: 'Published' },
];

export const ORDERS: Order[] = [
  {
    id: 'ORD-20260419-7821',
    customer: { name: 'Priya Sharma', email: 'priya@email.com', phone: '+91 98765 43210' },
    address: '42 MG Road, Koramangala, Bengaluru, Karnataka 560034',
    items: [
      { productId: 1, name: 'Relaxed Linen Shirt', size: 'M', color: 'Olive', qty: 1, price: 2499, img: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=100&q=80' },
      { productId: 6, name: 'Pleated Midi Skirt', size: 'S', color: 'Black', qty: 2, price: 2799, img: 'https://images.unsplash.com/photo-1583496661160-fb5218b5f1e0?w=100&q=80' },
    ],
    subtotal: 8097, shipping: 0, discount: 810, total: 7287,
    payment: { method: 'UPI', status: 'Paid', txnId: 'UPI20260419782' },
    status: 'Shipped', date: '2026-04-19T08:30:00', delivery: 'Standard',
    timeline: [
      { label: 'Order Placed', time: 'Apr 19, 8:30 AM', done: true },
      { label: 'Order Confirmed', time: 'Apr 19, 9:10 AM', done: true },
      { label: 'Packed & Ready', time: 'Apr 19, 2:00 PM', done: true },
      { label: 'Shipped', time: 'Apr 20, 9:15 AM', done: true, active: true },
      { label: 'Out for Delivery', time: '', done: false },
      { label: 'Delivered', time: '', done: false },
    ],
  },
  {
    id: 'ORD-20260418-4532',
    customer: { name: 'Arjun Mehta', email: 'arjun@email.com', phone: '+91 87654 32109' },
    address: '15 Linking Road, Bandra West, Mumbai, Maharashtra 400050',
    items: [{ productId: 2, name: 'Structured Blazer', size: 'L', color: 'Black', qty: 1, price: 5999, img: 'https://images.unsplash.com/photo-1594938374182-a57ed3b3ce78?w=100&q=80' }],
    subtotal: 5999, shipping: 0, discount: 0, total: 5999,
    payment: { method: 'Card', status: 'Paid', txnId: 'CARD20260418456' },
    status: 'Delivered', date: '2026-04-18T14:22:00', delivery: 'Express',
    timeline: [
      { label: 'Order Placed', time: 'Apr 18, 2:22 PM', done: true },
      { label: 'Order Confirmed', time: 'Apr 18, 2:45 PM', done: true },
      { label: 'Packed & Ready', time: 'Apr 18, 6:00 PM', done: true },
      { label: 'Shipped', time: 'Apr 19, 8:00 AM', done: true },
      { label: 'Out for Delivery', time: 'Apr 19, 11:30 AM', done: true },
      { label: 'Delivered', time: 'Apr 19, 3:45 PM', done: true },
    ],
  },
  {
    id: 'ORD-20260419-1203',
    customer: { name: 'Sneha Iyer', email: 'sneha@email.com', phone: '+91 76543 21098' },
    address: '8 Anna Salai, T Nagar, Chennai, Tamil Nadu 600017',
    items: [
      { productId: 4, name: 'Classic Crew Tee', size: 'M', color: 'White', qty: 3, price: 999, img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&q=80' },
      { productId: 7, name: 'Slim Chino Pant', size: 'M', color: 'Navy', qty: 1, price: 2199, img: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=100&q=80' },
    ],
    subtotal: 5196, shipping: 99, discount: 0, total: 5295,
    payment: { method: 'COD', status: 'Pending', txnId: null },
    status: 'Pending', date: '2026-04-19T11:05:00', delivery: 'Standard',
    timeline: [
      { label: 'Order Placed', time: 'Apr 19, 11:05 AM', done: true, active: true },
      { label: 'Order Confirmed', time: '', done: false },
      { label: 'Packed & Ready', time: '', done: false },
      { label: 'Shipped', time: '', done: false },
      { label: 'Out for Delivery', time: '', done: false },
      { label: 'Delivered', time: '', done: false },
    ],
  },
  {
    id: 'ORD-20260417-9088',
    customer: { name: 'Rahul Gupta', email: 'rahul@email.com', phone: '+91 65432 10987' },
    address: '22 Connaught Place, New Delhi, Delhi 110001',
    items: [{ productId: 9, name: 'Classic Denim Jacket', size: 'L', color: 'Dark Wash', qty: 1, price: 3499, img: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=100&q=80' }],
    subtotal: 3499, shipping: 0, discount: 350, total: 3149,
    payment: { method: 'UPI', status: 'Paid', txnId: 'UPI20260417908' },
    status: 'Confirmed', date: '2026-04-17T16:40:00', delivery: 'Standard',
    timeline: [
      { label: 'Order Placed', time: 'Apr 17, 4:40 PM', done: true },
      { label: 'Order Confirmed', time: 'Apr 17, 5:00 PM', done: true, active: true },
      { label: 'Packed & Ready', time: '', done: false },
      { label: 'Shipped', time: '', done: false },
      { label: 'Out for Delivery', time: '', done: false },
      { label: 'Delivered', time: '', done: false },
    ],
  },
];

export const ADMIN_CREDENTIALS = { email: 'admin@arke.in', password: 'admin123' };

export const formatINR = (amount: number) =>
  '₹' + amount.toLocaleString('en-IN');

export const relativeTime = (dateStr: string) => {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
};
