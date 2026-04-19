'use client';
import Image from 'next/image';
import { PRODUCTS, ORDERS, formatINR, relativeTime } from '@/lib/data';
import { TrendingUp, ShoppingBag, AlertCircle, Package } from 'lucide-react';

const STATUS_COLORS: Record<string, string> = {
  'Pending': 'bg-[#FAEEDA] text-[#854F0B]',
  'Confirmed': 'bg-[#E6F1FB] text-[#185FA5]',
  'Shipped': 'bg-[#E6F1FB] text-[#185FA5]',
  'Delivered': 'bg-[#EAF3DE] text-[#3B6D11]',
  'Cancelled': 'bg-[#FCEBEB] text-[#A32D2D]',
};

// Generate mock chart data
const chartData = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  revenue: Math.floor(Math.random() * 50000 + 10000),
}));

const maxRevenue = Math.max(...chartData.map((d) => d.revenue));

export default function AdminDashboard() {
  const lowStock = PRODUCTS.filter((p) => p.stock < 10).length;

  const metrics = [
    { label: "Today's Orders", value: '24', icon: ShoppingBag, color: 'bg-[#F0F0F0] text-[#0A0A0A]', change: '+12%', up: true },
    { label: "Today's Revenue", value: '₹48,320', icon: TrendingUp, color: 'bg-[#E8F5F0] text-[#1D9E75]', change: '+8%', up: true },
    { label: 'Pending Orders', value: '7', icon: AlertCircle, color: 'bg-[#FEF3E2] text-[#BA7517]', change: '-2', up: false },
    { label: 'Low Stock Items', value: String(lowStock), icon: Package, color: 'bg-[#FDECEC] text-[#C04848]', change: 'Need attention', up: false },
  ];

  const topProducts = PRODUCTS.sort((a, b) => b.reviews - a.reviews).slice(0, 5);

  return (
    <>
      {/* Topbar */}
      <div className="sticky top-0 z-30 bg-white border-b border-[#E8E6E1] px-8 h-16 flex items-center justify-between">
        <h1 className="text-[18px] font-semibold text-[#0A0A0A]">Dashboard</h1>
        <p className="text-[13px] text-[#6B6B6B]">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
      </div>

      <div className="p-8">
        {/* Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-8">
          {metrics.map(({ label, value, icon: Icon, color, change, up }) => (
            <div key={label} className="bg-white border border-[#E8E6E1] rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${color}`}>
                <Icon size={18} />
              </div>
              <p className="text-[32px] font-semibold text-[#0A0A0A] leading-none mb-2">{value}</p>
              <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B6B6B] mb-2">{label}</p>
              <p className={`text-[12px] ${up ? 'text-[#1D9E75]' : 'text-[#C04848]'}`}>{change} vs yesterday</p>
            </div>
          ))}
        </div>

        {/* Sales Chart */}
        <div className="bg-white border border-[#E8E6E1] rounded-lg p-6 mb-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-[15px] font-semibold">Revenue — Last 30 Days</h2>
            <p className="text-[13px] text-[#6B6B6B]">Total: {formatINR(chartData.reduce((s, d) => s + d.revenue, 0))}</p>
          </div>
          {/* SVG Bar Chart */}
          <div className="relative h-[240px] w-full">
            <svg viewBox="0 0 900 200" className="w-full h-full" preserveAspectRatio="none">
              {/* Grid lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((ratio) => (
                <line key={ratio} x1="0" y1={200 - ratio * 200} x2="900" y2={200 - ratio * 200} stroke="#E8E6E1" strokeWidth="1" />
              ))}
              {/* Area fill */}
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0A0A0A" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#0A0A0A" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d={`M ${chartData.map((d, i) => `${(i / (chartData.length - 1)) * 900},${200 - (d.revenue / maxRevenue) * 190}`).join(' L ')} L 900 200 L 0 200 Z`}
                fill="url(#areaGrad)"
              />
              {/* Line */}
              <polyline
                points={chartData.map((d, i) => `${(i / (chartData.length - 1)) * 900},${200 - (d.revenue / maxRevenue) * 190}`).join(' ')}
                fill="none" stroke="#0A0A0A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              />
              {/* Dots */}
              {chartData.map((d, i) => (
                <circle key={i} cx={(i / (chartData.length - 1)) * 900} cy={200 - (d.revenue / maxRevenue) * 190}
                  r="3" fill="#0A0A0A" opacity={i % 5 === 0 ? 1 : 0} />
              ))}
            </svg>
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-[10px] text-[#B0ADA6] pr-2">
              {['₹60K', '₹45K', '₹30K', '₹15K', '₹0'].map((l) => <span key={l}>{l}</span>)}
            </div>
          </div>
        </div>

        {/* Two-col: Top products + Recent Orders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Top Products */}
          <div className="bg-white border border-[#E8E6E1] rounded-lg p-6">
            <h2 className="text-[14px] font-semibold mb-5">Top Selling Products</h2>
            <div className="flex flex-col">
              {topProducts.map((p, i) => (
                <div key={p.id} className="flex items-center gap-4 py-3 border-b border-[#E8E6E1] last:border-0">
                  <span className="text-[12px] font-semibold text-[#B0ADA6] w-5 text-center">{i + 1}</span>
                  <div className="w-10 h-12 relative flex-shrink-0">
                    <Image src={p.img1} alt={p.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium truncate">{p.name}</p>
                    <p className="text-[11px] text-[#B0ADA6]">{p.reviews} sales · {p.category}</p>
                  </div>
                  <p className="text-[13px] font-semibold flex-shrink-0">{formatINR(p.price * p.reviews)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Orders */}
          <div className="bg-white border border-[#E8E6E1] rounded-lg p-6">
            <h2 className="text-[14px] font-semibold mb-5">Recent Orders</h2>
            <div className="flex flex-col">
              {ORDERS.map((order) => (
                <div key={order.id} className="flex items-center gap-3 py-3 border-b border-[#E8E6E1] last:border-0">
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-mono font-medium text-[#0A0A0A] truncate">#{order.id.slice(-8)}</p>
                    <p className="text-[11px] text-[#B0ADA6]">{order.customer.name}</p>
                  </div>
                  <p className="text-[13px] font-semibold flex-shrink-0">{formatINR(order.total)}</p>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${STATUS_COLORS[order.status] || 'bg-[#F8F7F5] text-[#6B6B6B]'}`}>{order.status}</span>
                  <p className="text-[11px] text-[#B0ADA6] flex-shrink-0">{relativeTime(order.date)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
