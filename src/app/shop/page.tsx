'use client';
import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ChevronDown, ChevronUp, SlidersHorizontal } from 'lucide-react';
import { PRODUCTS } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import Footer from '@/components/Footer';

const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

function FilterGroup({
  label,
  isExpanded,
  onToggle,
  children,
}: {
  label: string;
  isExpanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-[#E8E6E1] pb-5 mb-5">
      <button className="w-full flex justify-between items-center mb-4" onClick={onToggle}>
        <span className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#0A0A0A]">{label}</span>
        {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>
      {isExpanded && children}
    </div>
  );
}

function Sidebar({
  categories,
  setCategories,
  sizes,
  setSizes,
  maxPrice,
  setMaxPrice,
  inStock,
  setInStock,
  expanded,
  setExpanded,
  onApply,
}: {
  categories: string[];
  setCategories: React.Dispatch<React.SetStateAction<string[]>>;
  sizes: string[];
  setSizes: React.Dispatch<React.SetStateAction<string[]>>;
  maxPrice: number;
  setMaxPrice: React.Dispatch<React.SetStateAction<number>>;
  inStock: boolean;
  setInStock: React.Dispatch<React.SetStateAction<boolean>>;
  expanded: string[];
  setExpanded: React.Dispatch<React.SetStateAction<string[]>>;
  onApply?: () => void;
}) {
  const toggle = (arr: string[], val: string, set: (v: string[]) => void) =>
    set(arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val]);

  const clearAll = () => {
    setCategories([]);
    setSizes([]);
    setMaxPrice(10000);
    setInStock(false);
  };

  return (
    <div className="w-[240px] flex-shrink-0">
      <div className="flex items-center justify-between mb-6">
        <span className="text-[11px] font-medium tracking-[0.08em] uppercase">Filter</span>
        <button onClick={clearAll}
          className="text-[12px] text-[#B0ADA6] hover:text-[#0A0A0A] transition-colors">Clear all</button>
      </div>

      <FilterGroup
        label="Category"
        isExpanded={expanded.includes('Category')}
        onToggle={() => setExpanded((e) => e.includes('Category') ? e.filter((v) => v !== 'Category') : [...e, 'Category'])}
      >
        {['Men', 'Women', 'Kids'].map((c) => (
          <label key={c} className="flex items-center gap-3 mb-3 cursor-pointer group">
            <input type="checkbox" checked={categories.includes(c)} onChange={() => toggle(categories, c, setCategories)}
              className="w-4 h-4 accent-[#0A0A0A]" />
            <span className="text-[14px] text-[#6B6B6B] group-hover:text-[#0A0A0A] transition-colors">{c}</span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup
        label="Size"
        isExpanded={expanded.includes('Size')}
        onToggle={() => setExpanded((e) => e.includes('Size') ? e.filter((v) => v !== 'Size') : [...e, 'Size'])}
      >
        <div className="flex flex-wrap gap-2">
          {ALL_SIZES.map((s) => (
            <button key={s} onClick={() => toggle(sizes, s, setSizes)}
              className={`px-3 py-1.5 text-[12px] font-medium border rounded-full transition-all ${sizes.includes(s) ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]' : 'border-[#E8E6E1] text-[#6B6B6B] hover:border-[#0A0A0A]'}`}>
              {s}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup
        label="Price"
        isExpanded={expanded.includes('Price')}
        onToggle={() => setExpanded((e) => e.includes('Price') ? e.filter((v) => v !== 'Price') : [...e, 'Price'])}
      >
        <div className="px-1">
          <input type="range" min={0} max={10000} step={100} value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-[#0A0A0A] mb-3" />
          <div className="flex justify-between text-[12px] text-[#6B6B6B]">
            <span>₹0</span><span>₹{maxPrice.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </FilterGroup>

      <FilterGroup
        label="Availability"
        isExpanded={expanded.includes('Availability')}
        onToggle={() => setExpanded((e) => e.includes('Availability') ? e.filter((v) => v !== 'Availability') : [...e, 'Availability'])}
      >
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} className="w-4 h-4 accent-[#0A0A0A]" />
          <span className="text-[14px] text-[#6B6B6B]">In Stock Only</span>
        </label>
      </FilterGroup>

      <button type="button" onClick={onApply} className="w-full bg-[#0A0A0A] text-white py-3.5 text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#2C2C2C] transition-colors mt-2">
        Apply Filters
      </button>
    </div>
  );
}

function ShopContent() {
  const params = useSearchParams();
  const initCategory = params.get('category') || '';
  const initBadge = params.get('badge') || '';

  const [categories, setCategories] = useState<string[]>(initCategory ? [initCategory] : []);
  const [sizes, setSizes] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [inStock, setInStock] = useState(false);
  const [sort, setSort] = useState('newest');
  const [expanded, setExpanded] = useState<string[]>(['Category', 'Size', 'Price']);
  const [mobileFilter, setMobileFilter] = useState(false);
  const [page, setPage] = useState(8);

  const filtered = useMemo(() => {
    let list = PRODUCTS;
    if (categories.length) list = list.filter((p) => categories.includes(p.category));
    if (initBadge) list = list.filter((p) => p.badge === initBadge);
    if (sizes.length) list = list.filter((p) => sizes.some((s) => p.sizes.includes(s)));
    if (inStock) list = list.filter((p) => p.stock > 0);
    list = list.filter((p) => p.price <= maxPrice);
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [categories, sizes, maxPrice, inStock, sort, initBadge]);

  return (
    <>
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-12">
        {/* Breadcrumb + Title */}
        <div className="mb-8">
          <p className="text-[11px] text-[#B0ADA6] tracking-[0.06em] uppercase mb-2">Shop</p>
          <h1 className="text-[clamp(28px,3vw,40px)] font-[400] tracking-[-0.02em]">All Products</h1>
        </div>

        {/* Top bar */}
        <div className="flex items-center justify-between mb-8 gap-4">
          <p className="text-[13px] text-[#6B6B6B]">Showing {filtered.slice(0, page).length} of {filtered.length} products</p>
          <div className="flex items-center gap-3">
            <button className="md:hidden flex items-center gap-2 border border-[#E8E6E1] px-4 py-2 text-[13px]"
              onClick={() => setMobileFilter(true)}>
              <SlidersHorizontal size={14} /> Filters
            </button>
            <select value={sort} onChange={(e) => setSort(e.target.value)}
              className="border border-[#E8E6E1] px-4 py-2 text-[13px] text-[#6B6B6B] focus:border-[#0A0A0A] outline-none bg-white appearance-none cursor-pointer pr-8">
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Best Sellers</option>
            </select>
          </div>
        </div>

        <div className="flex gap-12">
          {/* Sidebar — desktop */}
          <div className="hidden md:block">
            <Sidebar
              categories={categories}
              setCategories={setCategories}
              sizes={sizes}
              setSizes={setSizes}
              maxPrice={maxPrice}
              setMaxPrice={setMaxPrice}
              inStock={inStock}
              setInStock={setInStock}
              expanded={expanded}
              setExpanded={setExpanded}
            />
          </div>

          {/* Grid */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="text-center py-24 text-[#B0ADA6]">
                <p className="text-2xl mb-3">No products found</p>
                <p className="text-sm">Try adjusting your filters</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10">
                  {filtered.slice(0, page).map((p) => <ProductCard key={p.id} product={p} />)}
                </div>
                {page < filtered.length && (
                  <div className="text-center mt-12">
                    <button onClick={() => setPage((p) => p + 8)}
                      className="border border-[#0A0A0A] text-[#0A0A0A] px-10 py-4 text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#0A0A0A] hover:text-white transition-all duration-200">
                      Load More
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {mobileFilter && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileFilter(false)} />
          <div className="relative bg-white w-80 h-full overflow-y-auto p-6 ml-0">
            <div className="flex justify-between items-center mb-6">
              <span className="font-medium">Filters</span>
              <button onClick={() => setMobileFilter(false)} className="text-[#6B6B6B]">✕</button>
            </div>
            <Sidebar
              categories={categories}
              setCategories={setCategories}
              sizes={sizes}
              setSizes={setSizes}
              maxPrice={maxPrice}
              setMaxPrice={setMaxPrice}
              inStock={inStock}
              setInStock={setInStock}
              expanded={expanded}
              setExpanded={setExpanded}
              onApply={() => setMobileFilter(false)}
            />
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

export default function ShopPage() {
  return <Suspense><ShopContent /></Suspense>;
}
