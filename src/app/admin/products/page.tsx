'use client';
import { useState } from 'react';
import Image from 'next/image';
import { PRODUCTS, formatINR } from '@/lib/data';
import { Plus, Pencil, Trash2, Search, X } from 'lucide-react';

const STATUS_BADGE: Record<string, string> = {
  'Published': 'bg-[#EAF3DE] text-[#3B6D11]',
  'Draft': 'bg-[#F8F7F5] text-[#6B6B6B] border border-[#E8E6E1]',
  'Out of Stock': 'bg-[#FCEBEB] text-[#A32D2D]',
  'Archived': 'bg-[#F1EFE8] text-[#5F5E5A]',
};

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const defaultStockForSize = (size: string) => (SIZES.indexOf(size) + 1) * 5;

export default function AdminProductsPage() {
  const [products, setProducts] = useState([...PRODUCTS]);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [panelOpen, setPanelOpen] = useState(false);
  const [editing, setEditing] = useState<typeof PRODUCTS[0] | null>(null);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [productStatus, setProductStatus] = useState<string>('Published');

  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase());
    const matchCat = !catFilter || p.category === catFilter;
    const matchStatus = !statusFilter || p.status === statusFilter;
    return matchSearch && matchCat && matchStatus;
  });

  const openEdit = (p: typeof PRODUCTS[0]) => {
    setEditing(p);
    setSelectedSizes([...p.sizes]);
    setProductStatus(p.status);
    setPanelOpen(true);
  };

  const openAdd = () => {
    setEditing(null);
    setSelectedSizes([]);
    setProductStatus('Draft');
    setPanelOpen(true);
  };

  const toggleSize = (s: string) => setSelectedSizes((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);

  const handleDelete = (id: number) => {
    if (confirm('Delete this product?')) setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <>
      {/* Topbar */}
      <div className="sticky top-0 z-30 bg-white border-b border-[#E8E6E1] px-8 h-16 flex items-center justify-between">
        <h1 className="text-[18px] font-semibold">Products</h1>
        <button onClick={openAdd}
          className="flex items-center gap-2 bg-[#0A0A0A] text-white px-5 py-2.5 text-[13px] font-medium tracking-[0.04em] uppercase hover:bg-[#2C2C2C] transition-colors">
          <Plus size={15} /> Add New Product
        </button>
      </div>

      <div className="p-8">
        <div className="bg-white border border-[#E8E6E1] rounded-lg overflow-hidden">
          {/* Filters */}
          <div className="p-5 border-b border-[#E8E6E1] flex items-center gap-3 flex-wrap">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#B0ADA6]" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or SKU..."
                className="w-full h-10 pl-9 pr-4 border border-[#E8E6E1] text-[13px] focus:border-[#0A0A0A] outline-none" />
            </div>
            <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)}
              className="h-10 border border-[#E8E6E1] px-3 text-[13px] text-[#6B6B6B] focus:border-[#0A0A0A] outline-none bg-white">
              <option value="">All Categories</option>
              {['Men', 'Women', 'Kids'].map((c) => <option key={c}>{c}</option>)}
            </select>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
              className="h-10 border border-[#E8E6E1] px-3 text-[13px] text-[#6B6B6B] focus:border-[#0A0A0A] outline-none bg-white">
              <option value="">All Status</option>
              {['Published', 'Draft', 'Out of Stock', 'Archived'].map((s) => <option key={s}>{s}</option>)}
            </select>
            <button className="text-[12px] text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors ml-auto">Export CSV</button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-[14px]">
              <thead>
                <tr className="bg-[#F8F7F5]">
                  {['Image', 'Product', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-[11px] font-medium uppercase tracking-[0.08em] text-[#B0ADA6] border-b border-[#E8E6E1] whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-[#F8F7F5] transition-colors">
                    <td className="px-4" style={{ height: '64px' }}>
                      <div className="w-12 h-12 relative">
                        <Image src={p.img1} alt={p.name} fill className="object-cover" />
                      </div>
                    </td>
                    <td className="px-4">
                      <p className="font-medium text-[14px] text-[#0A0A0A]">{p.name}</p>
                      <p className="text-[11px] text-[#B0ADA6] font-mono">{p.sku}</p>
                    </td>
                    <td className="px-4 text-[#6B6B6B]">{p.category}</td>
                    <td className="px-4">
                      <p className="font-medium">{formatINR(p.price)}</p>
                      <p className="text-[11px] text-[#B0ADA6] line-through">{formatINR(p.oldPrice)}</p>
                    </td>
                    <td className={`px-4 font-medium ${p.stock < 5 ? 'text-[#C04848]' : 'text-[#0A0A0A]'}`}>{p.stock}</td>
                    <td className="px-4">
                      <span className={`text-[11px] font-medium px-3 py-1 rounded-full ${STATUS_BADGE[p.status] || ''}`}>{p.status}</span>
                    </td>
                    <td className="px-4">
                      <div className="flex items-center gap-2">
                        <button onClick={() => openEdit(p)}
                          className="w-8 h-8 flex items-center justify-center rounded hover:bg-[#F8F7F5] text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors">
                          <Pencil size={14} />
                        </button>
                        <button onClick={() => handleDelete(p.id)}
                          className="w-8 h-8 flex items-center justify-center rounded hover:bg-[#FCEBEB] text-[#6B6B6B] hover:text-[#C04848] transition-colors">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-[#E8E6E1] flex items-center justify-between text-[13px] text-[#6B6B6B]">
            <span>Showing {filtered.length} of {products.length} products</span>
            <div className="flex gap-1">
              {['← Prev', '1', '2', 'Next →'].map((p) => (
                <button key={p} className={`px-3 py-1.5 border rounded text-[12px] transition-colors ${p === '1' ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]' : 'border-[#E8E6E1] hover:border-[#0A0A0A]'}`}>{p}</button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {panelOpen && <div className="fixed inset-0 bg-black/40 z-40" onClick={() => setPanelOpen(false)} />}

      {/* Slide-over Panel */}
      <div className={`fixed top-0 right-0 h-full w-[560px] max-w-full bg-white z-50 flex flex-col shadow-2xl transition-transform duration-300 ${panelOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="px-7 py-5 border-b border-[#E8E6E1] flex items-center justify-between flex-shrink-0">
          <h2 className="text-[16px] font-semibold">{editing ? 'Edit Product' : 'Add New Product'}</h2>
          <button onClick={() => setPanelOpen(false)} className="w-8 h-8 flex items-center justify-center hover:bg-[#F8F7F5] rounded transition-colors"><X size={18} /></button>
        </div>

        <div className="flex-1 overflow-y-auto px-7 py-6 space-y-6">
          {/* Basic Info */}
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B6B6B] pb-2 border-b border-[#E8E6E1] mb-4">Basic Info</p>
            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B6B6B] mb-1.5">Product Name *</label>
                <input defaultValue={editing?.name} className="w-full h-12 border border-[#E8E6E1] px-4 text-[15px] focus:border-[#0A0A0A] outline-none" placeholder="e.g. Relaxed Linen Shirt" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B6B6B] mb-1.5">SKU</label>
                  <input defaultValue={editing?.sku} className="w-full h-12 border border-[#E8E6E1] px-4 text-[14px] font-mono focus:border-[#0A0A0A] outline-none" placeholder="AUTO-GENERATED" />
                </div>
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B6B6B] mb-1.5">Category *</label>
                  <select defaultValue={editing?.category} className="w-full h-12 border border-[#E8E6E1] px-4 text-[15px] focus:border-[#0A0A0A] outline-none bg-white">
                    {['Men', 'Women', 'Kids', 'Accessories'].map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B6B6B] mb-1.5">Description</label>
                <textarea defaultValue={editing?.description} rows={4}
                  className="w-full border border-[#E8E6E1] px-4 py-3 text-[14px] focus:border-[#0A0A0A] outline-none resize-none font-[var(--font-family)]"
                  placeholder="Product description..." />
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B6B6B] pb-2 border-b border-[#E8E6E1] mb-4">Pricing</p>
            <div className="grid grid-cols-3 gap-4">
              {[{ label: 'Price *', val: editing?.price }, { label: 'Old Price', val: editing?.oldPrice }, { label: 'Discount %', val: editing?.discount }].map(({ label, val }) => (
                <div key={label}>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B6B6B] mb-1.5">{label}</label>
                  <input type="number" defaultValue={val}
                    className="w-full h-12 border border-[#E8E6E1] px-4 text-[15px] focus:border-[#0A0A0A] outline-none" placeholder="0" />
                </div>
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B6B6B] pb-2 border-b border-[#E8E6E1] mb-4">Sizes & Stock</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {SIZES.map((s) => (
                <button key={s} type="button" onClick={() => toggleSize(s)}
                  className={`px-4 py-2 text-[13px] font-medium border rounded-full transition-all ${selectedSizes.includes(s) ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]' : 'border-[#E8E6E1] text-[#6B6B6B] hover:border-[#0A0A0A]'}`}>
                  {s}
                </button>
              ))}
            </div>
            {selectedSizes.length > 0 && (
              <table className="w-full text-[13px] border border-[#E8E6E1]">
                <thead><tr className="bg-[#F8F7F5]"><th className="px-3 py-2 text-left font-medium text-[#B0ADA6]">Size</th><th className="px-3 py-2 text-left font-medium text-[#B0ADA6]">Stock</th></tr></thead>
                <tbody>
                  {selectedSizes.map((s) => (
                    <tr key={s} className="border-t border-[#E8E6E1]">
                      <td className="px-3 py-2 font-medium">{s}</td>
                      <td className="px-3 py-2"><input type="number" defaultValue={defaultStockForSize(s)} className="w-20 h-8 border border-[#E8E6E1] px-2 text-[13px] text-center focus:border-[#0A0A0A] outline-none" /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Images */}
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B6B6B] pb-2 border-b border-[#E8E6E1] mb-4">Images</p>
            <div className="border-2 border-dashed border-[#E8E6E1] rounded-lg p-10 text-center hover:border-[#0A0A0A] hover:bg-[#F8F7F5] transition-all cursor-pointer">
              <span className="text-3xl mb-3 block">📁</span>
              <p className="text-[14px] text-[#6B6B6B]">Drop images here or click to browse</p>
              <p className="text-[12px] text-[#B0ADA6] mt-1">PNG, JPG up to 10MB each</p>
            </div>
            {editing && (
              <div className="flex gap-2 mt-3">
                {[editing.img1, editing.img2].map((img, i) => (
                  <div key={i} className="relative w-20 h-20 bg-[#F8F7F5] group">
                    <Image src={img} alt="" fill className="object-cover" />
                    <button className="absolute top-1 right-1 w-5 h-5 bg-[#C04848] text-white rounded-full text-[10px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">✕</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Status */}
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B6B6B] pb-2 border-b border-[#E8E6E1] mb-4">Status</p>
            <div className="flex gap-3">
              {['Published', 'Draft', 'Archived'].map((s) => (
                <label key={s} className={`flex items-center gap-2 px-4 py-2.5 border rounded-sm cursor-pointer transition-all ${productStatus === s ? 'border-[#0A0A0A] bg-[#F8F7F5]' : 'border-[#E8E6E1]'}`}>
                  <input type="radio" name="status" value={s} checked={productStatus === s} onChange={() => setProductStatus(s)} className="accent-[#0A0A0A]" />
                  <span className="text-[13px] font-medium">{s}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-7 py-5 border-t border-[#E8E6E1] flex gap-3 flex-shrink-0">
          <button className="flex-1 bg-[#0A0A0A] text-white py-3.5 text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#2C2C2C] transition-colors">
            {editing ? 'Save Changes' : 'Add Product'}
          </button>
          <button onClick={() => setPanelOpen(false)} className="flex-1 border border-[#E8E6E1] text-[#6B6B6B] py-3.5 text-[13px] font-medium tracking-[0.06em] uppercase hover:border-[#0A0A0A] hover:text-[#0A0A0A] transition-colors">
            Cancel
          </button>
        </div>
      </div>
    </>
  );
}
