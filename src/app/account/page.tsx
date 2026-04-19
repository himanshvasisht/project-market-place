'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Package, Heart, MapPin, User, Eye } from 'lucide-react';
import { ORDERS, PRODUCTS, formatINR } from '@/lib/data';
import { useWishlistStore } from '@/lib/store';
import ProductCard from '@/components/ProductCard';
import Footer from '@/components/Footer';

const STATUS_COLORS: Record<string, string> = {
  'Pending': 'bg-[#FAEEDA] text-[#854F0B]',
  'Confirmed': 'bg-[#E6F1FB] text-[#185FA5]',
  'Shipped': 'bg-[#E6F1FB] text-[#185FA5]',
  'Delivered': 'bg-[#EAF3DE] text-[#3B6D11]',
  'Cancelled': 'bg-[#FCEBEB] text-[#A32D2D]',
};

const TABS = [
  { id: 'orders', label: 'My Orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
  { id: 'profile', label: 'Profile Settings', icon: User },
];

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState('orders');
  const [orderFilter, setOrderFilter] = useState('All');
  const { ids } = useWishlistStore();
  const wishlistProducts = PRODUCTS.filter((p) => ids.includes(p.id));

  const filteredOrders = orderFilter === 'All' ? ORDERS
    : orderFilter === 'Active' ? ORDERS.filter((o) => ['Pending', 'Confirmed', 'Packed', 'Shipped'].includes(o.status))
    : ORDERS.filter((o) => o.status === orderFilter);

  return (
    <>
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-10">
          {/* Sidebar */}
          <div>
            <div className="flex flex-col items-center text-center p-6 border border-[#E8E6E1] rounded-sm mb-4">
              <div className="w-14 h-14 rounded-full bg-[#0A0A0A] text-white flex items-center justify-center text-xl font-medium mb-3">P</div>
              <p className="font-medium text-[15px]">Priya Sharma</p>
              <p className="text-[12px] text-[#6B6B6B]">priya@email.com</p>
            </div>
            <nav className="flex flex-col gap-1">
              {TABS.map(({ id, label, icon: Icon }) => (
                <button key={id} onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-sm text-[14px] font-medium text-left transition-all ${activeTab === id ? 'bg-[#0A0A0A] text-white' : 'text-[#6B6B6B] hover:bg-[#F8F7F5] hover:text-[#0A0A0A]'}`}>
                  <Icon size={16} /> {label}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div>
            {/* Orders */}
            {activeTab === 'orders' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-[22px] font-[400] tracking-[-0.02em]">My Orders</h2>
                </div>
                {/* Filter tabs */}
                <div className="flex border-b border-[#E8E6E1] mb-6 overflow-x-auto">
                  {['All', 'Active', 'Delivered', 'Cancelled'].map((f) => (
                    <button key={f} onClick={() => setOrderFilter(f)}
                      className={`px-5 py-3 text-[13px] font-medium whitespace-nowrap border-b-2 -mb-px transition-colors ${orderFilter === f ? 'border-[#0A0A0A] text-[#0A0A0A]' : 'border-transparent text-[#6B6B6B] hover:text-[#0A0A0A]'}`}>
                      {f}
                    </button>
                  ))}
                </div>
                {filteredOrders.length === 0 ? (
                  <div className="text-center py-16 text-[#B0ADA6]"><Package size={40} className="mx-auto mb-4" /><p>No orders found</p></div>
                ) : (
                  <div className="flex flex-col gap-4">
                    {filteredOrders.map((order) => (
                      <div key={order.id} className="border border-[#E8E6E1] p-6 hover:shadow-sm transition-shadow">
                        <div className="flex items-start justify-between mb-4 flex-wrap gap-3">
                          <div>
                            <p className="font-mono text-[13px] font-medium text-[#0A0A0A]">#{order.id}</p>
                            <p className="text-[12px] text-[#6B6B6B] mt-0.5">{new Date(order.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                          </div>
                          <span className={`text-[11px] font-medium px-3 py-1 rounded-full ${STATUS_COLORS[order.status] || 'bg-[#F8F7F5] text-[#6B6B6B]'}`}>{order.status}</span>
                        </div>
                        <div className="flex items-center gap-3 mb-4">
                          {order.items.slice(0, 3).map((item, i) => (
                            <div key={i} className="w-12 h-14 relative flex-shrink-0 bg-[#F8F7F5]">
                              <Image src={item.img} alt={item.name} fill className="object-cover" />
                            </div>
                          ))}
                          {order.items.length > 3 && <span className="text-[12px] text-[#6B6B6B]">+{order.items.length - 3} more</span>}
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-[12px] text-[#6B6B6B]">{order.items.length} item{order.items.length > 1 ? 's' : ''}</p>
                            <p className="text-[15px] font-semibold">{formatINR(order.total)}</p>
                          </div>
                          <Link href="/track" className="flex items-center gap-2 border border-[#E8E6E1] px-4 py-2 text-[12px] font-medium hover:border-[#0A0A0A] transition-colors">
                            <Eye size={13} /> View Details
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Wishlist */}
            {activeTab === 'wishlist' && (
              <div>
                <h2 className="text-[22px] font-[400] tracking-[-0.02em] mb-6">Wishlist ({wishlistProducts.length})</h2>
                {wishlistProducts.length === 0 ? (
                  <div className="text-center py-16 text-[#B0ADA6]"><Heart size={40} className="mx-auto mb-4" /><p>Your wishlist is empty</p><Link href="/shop" className="mt-4 inline-block text-[13px] text-[#0A0A0A] border-b border-[#0A0A0A]">Start Shopping</Link></div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10">
                    {wishlistProducts.map((p) => <ProductCard key={p.id} product={p} />)}
                  </div>
                )}
              </div>
            )}

            {/* Addresses */}
            {activeTab === 'addresses' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-[22px] font-[400] tracking-[-0.02em]">Saved Addresses</h2>
                  <button className="bg-[#0A0A0A] text-white px-5 py-2.5 text-[12px] uppercase tracking-[0.06em] font-medium hover:bg-[#2C2C2C] transition-colors">+ Add New</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {ORDERS.slice(0, 2).map((o, i) => (
                    <div key={i} className="border border-[#E8E6E1] p-5">
                      <p className="text-[14px] font-medium mb-1">{o.customer.name}</p>
                      <p className="text-[13px] text-[#6B6B6B] mb-1">{o.address}</p>
                      <p className="text-[13px] text-[#6B6B6B] mb-4">{o.customer.phone}</p>
                      <div className="flex gap-3">
                        <button className="text-[12px] text-[#0A0A0A] border-b border-[#0A0A0A] hover:text-[#6B6B6B]">Edit</button>
                        <button className="text-[12px] text-[#C04848] border-b border-[#C04848] hover:text-[#a33]">Delete</button>
                      </div>
                    </div>
                  ))}
                  {/* Add new card */}
                  <div className="border-2 border-dashed border-[#E8E6E1] p-5 flex items-center justify-center cursor-pointer hover:border-[#0A0A0A] transition-colors min-h-[140px]">
                    <div className="text-center">
                      <p className="text-2xl text-[#B0ADA6] mb-2">+</p>
                      <p className="text-[13px] text-[#B0ADA6]">Add New Address</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Profile */}
            {activeTab === 'profile' && (
              <div>
                <h2 className="text-[22px] font-[400] tracking-[-0.02em] mb-6">Profile Settings</h2>
                <div className="max-w-lg space-y-5">
                  {[{ label: 'Full Name', placeholder: 'Priya Sharma', type: 'text' }, { label: 'Email', placeholder: 'priya@email.com', type: 'email' }, { label: 'Phone', placeholder: '+91 98765 43210', type: 'tel' }].map(({ label, placeholder, type }) => (
                    <div key={label} className="flex flex-col gap-1.5">
                      <label className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B6B6B]">{label}</label>
                      <input type={type} defaultValue={placeholder} className="h-12 border border-[#E8E6E1] px-4 text-[15px] focus:border-[#0A0A0A] outline-none transition-colors" />
                    </div>
                  ))}
                  <button className="bg-[#0A0A0A] text-white px-8 py-3.5 text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#2C2C2C] transition-colors mt-2">Save Changes</button>

                  <div className="border-t border-[#E8E6E1] pt-8 mt-8">
                    <h3 className="text-[15px] font-medium mb-4">Change Password</h3>
                    {['Current Password', 'New Password', 'Confirm Password'].map((l) => (
                      <div key={l} className="flex flex-col gap-1.5 mb-4">
                        <label className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B6B6B]">{l}</label>
                        <input type="password" className="h-12 border border-[#E8E6E1] px-4 text-[15px] focus:border-[#0A0A0A] outline-none transition-colors" />
                      </div>
                    ))}
                    <button className="bg-[#0A0A0A] text-white px-8 py-3.5 text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#2C2C2C] transition-colors">Update Password</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
