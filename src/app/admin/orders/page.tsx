'use client';
import { useState } from 'react';
import Image from 'next/image';
import { ORDERS, formatINR, relativeTime } from '@/lib/data';
import { Search, X, Eye } from 'lucide-react';

const STATUS_BADGE: Record<string, string> = {
  'Pending': 'bg-[#FAEEDA] text-[#854F0B]',
  'Confirmed': 'bg-[#E6F1FB] text-[#185FA5]',
  'Packed': 'bg-[#EDE9F8] text-[#5930A8]',
  'Shipped': 'bg-[#E6F1FB] text-[#185FA5]',
  'Delivered': 'bg-[#EAF3DE] text-[#3B6D11]',
  'Cancelled': 'bg-[#FCEBEB] text-[#A32D2D]',
};

const STATUS_TABS = ['All', 'Pending', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled'];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState(ORDERS.map((o) => ({ ...o })));
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<typeof ORDERS[0] | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [newStatus, setNewStatus] = useState('');

  const filtered = orders.filter((o) => {
    const matchTab = activeTab === 'All' || o.status === activeTab;
    const matchSearch = o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.name.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  const tabCount = (tab: string) => tab === 'All' ? orders.length : orders.filter((o) => o.status === tab).length;

  const openOrder = (order: typeof ORDERS[0]) => {
    setSelectedOrder(order);
    setNewStatus(order.status);
    setPanelOpen(true);
  };

  const updateStatus = () => {
    if (!selectedOrder || !newStatus) return;
    setOrders((prev) => prev.map((o) => o.id === selectedOrder.id ? { ...o, status: newStatus } : o));
    setSelectedOrder((prev) => prev ? { ...prev, status: newStatus } : null);
  };

  return (
    <>
      {/* Topbar */}
      <div className="sticky top-0 z-30 bg-white border-b border-[#E8E6E1] px-8 h-16 flex items-center justify-between">
        <h1 className="text-[18px] font-semibold">Orders</h1>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#B0ADA6]" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search order or customer..."
              className="h-9 pl-9 pr-4 border border-[#E8E6E1] text-[13px] w-56 focus:border-[#0A0A0A] outline-none" />
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="bg-white border border-[#E8E6E1] rounded-lg overflow-hidden">
          {/* Status Tabs */}
          <div className="flex border-b border-[#E8E6E1] overflow-x-auto scrollbar-hide">
            {STATUS_TABS.map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-5 py-4 text-[13px] font-medium whitespace-nowrap border-b-2 -mb-px transition-colors flex items-center gap-2 ${activeTab === tab ? 'border-[#0A0A0A] text-[#0A0A0A]' : 'border-transparent text-[#6B6B6B] hover:text-[#0A0A0A]'}`}>
                {tab}
                <span className={`text-[11px] px-2 py-0.5 rounded-full ${activeTab === tab ? 'bg-[#0A0A0A] text-white' : 'bg-[#F8F7F5] text-[#6B6B6B]'}`}>{tabCount(tab)}</span>
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-[14px] min-w-[900px]">
              <thead>
                <tr className="bg-[#F8F7F5]">
                  {['Order ID', 'Customer', 'Items', 'Amount', 'Payment', 'Date', 'Status', 'Actions'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-[11px] font-medium uppercase tracking-[0.06em] text-[#B0ADA6] border-b border-[#E8E6E1] whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((order) => (
                  <tr key={order.id} className="hover:bg-[#F8F7F5] transition-colors cursor-pointer" onClick={() => openOrder(order)}>
                    <td className="px-4 py-4 font-mono text-[12px] font-medium text-[#0A0A0A]">#{order.id.slice(-8)}</td>
                    <td className="px-4 py-4">
                      <p className="font-medium text-[13px]">{order.customer.name}</p>
                      <p className="text-[11px] text-[#B0ADA6]">{order.customer.email}</p>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1">
                        {order.items.slice(0, 2).map((item, i) => (
                          <div key={i} className="w-8 h-10 relative"><Image src={item.img} alt="" fill className="object-cover" /></div>
                        ))}
                        {order.items.length > 2 && <span className="text-[11px] text-[#B0ADA6] ml-1">+{order.items.length - 2}</span>}
                      </div>
                    </td>
                    <td className="px-4 py-4 font-medium">{formatINR(order.total)}</td>
                    <td className="px-4 py-4">
                      <p className="text-[13px] font-medium">{order.payment.method}</p>
                      <p className={`text-[11px] font-medium ${order.payment.status === 'Paid' ? 'text-[#1D9E75]' : 'text-[#BA7517]'}`}>{order.payment.status}</p>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-[12px] text-[#6B6B6B]">{relativeTime(order.date)}</p>
                      <p className="text-[11px] text-[#B0ADA6]">{new Date(order.date).toLocaleDateString('en-IN')}</p>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${STATUS_BADGE[order.status] || 'bg-[#F8F7F5] text-[#6B6B6B]'}`}>{order.status}</span>
                    </td>
                    <td className="px-4 py-4">
                      <button onClick={(e) => { e.stopPropagation(); openOrder(order); }}
                        className="flex items-center gap-1.5 border border-[#E8E6E1] px-3 py-1.5 text-[12px] font-medium hover:border-[#0A0A0A] transition-colors">
                        <Eye size={12} /> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {panelOpen && <div className="fixed inset-0 bg-black/40 z-40" onClick={() => setPanelOpen(false)} />}

      {/* Order Detail Slide-over */}
      {selectedOrder && (
        <div className={`fixed top-0 right-0 h-full w-[620px] max-w-full bg-white z-50 flex flex-col shadow-2xl transition-transform duration-300 ${panelOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="px-7 py-5 border-b border-[#E8E6E1] flex items-center justify-between flex-shrink-0">
            <div>
              <h2 className="text-[15px] font-semibold font-mono">#{selectedOrder.id}</h2>
              <p className="text-[12px] text-[#6B6B6B]">{new Date(selectedOrder.date).toLocaleString('en-IN')}</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="text-[12px] text-[#0A0A0A] border-b border-[#0A0A0A]">Download Invoice</button>
              <button onClick={() => setPanelOpen(false)} className="w-8 h-8 flex items-center justify-center hover:bg-[#F8F7F5] rounded"><X size={18} /></button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-7 py-6 space-y-5">
            {/* Customer Info */}
            <div className="bg-[#F8F7F5] border border-[#E8E6E1] rounded p-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#B0ADA6] mb-3">Customer</p>
              <p className="text-[14px] font-medium mb-1">{selectedOrder.customer.name}</p>
              <p className="text-[13px] text-[#6B6B6B]">{selectedOrder.customer.email}</p>
              <p className="text-[13px] text-[#6B6B6B]">{selectedOrder.customer.phone}</p>
              <div className="border-t border-[#E8E6E1] mt-3 pt-3">
                <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#B0ADA6] mb-1">Delivery Address</p>
                <p className="text-[13px] text-[#6B6B6B]">{selectedOrder.address}</p>
              </div>
            </div>

            {/* Items */}
            <div className="border border-[#E8E6E1] rounded overflow-hidden">
              <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#B0ADA6] p-4 bg-[#F8F7F5] border-b border-[#E8E6E1]">Items Ordered</p>
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="border-b border-[#E8E6E1]">
                    {['', 'Product', 'Size', 'Qty', 'Price', 'Total'].map((h) => <th key={h} className="px-4 py-2.5 text-left text-[11px] text-[#B0ADA6] font-medium">{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {selectedOrder.items.map((item, i) => (
                    <tr key={i} className="border-b border-[#E8E6E1] last:border-0">
                      <td className="px-4 py-3"><div className="w-10 h-12 relative"><Image src={item.img} alt="" fill className="object-cover" /></div></td>
                      <td className="px-4 py-3 font-medium">{item.name}</td>
                      <td className="px-4 py-3 text-[#6B6B6B]">{item.size}</td>
                      <td className="px-4 py-3">{item.qty}</td>
                      <td className="px-4 py-3">{formatINR(item.price)}</td>
                      <td className="px-4 py-3 font-medium">{formatINR(item.price * item.qty)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Payment */}
            <div className="bg-[#F8F7F5] border border-[#E8E6E1] rounded p-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#B0ADA6] mb-3">Payment</p>
              <div className="space-y-2 text-[13px]">
                <div className="flex justify-between"><span className="text-[#6B6B6B]">Method</span><span className="font-medium">{selectedOrder.payment.method}</span></div>
                <div className="flex justify-between"><span className="text-[#6B6B6B]">Status</span>
                  <span className={`font-medium ${selectedOrder.payment.status === 'Paid' ? 'text-[#1D9E75]' : 'text-[#BA7517]'}`}>{selectedOrder.payment.status}</span>
                </div>
                {selectedOrder.payment.txnId && <div className="flex justify-between"><span className="text-[#6B6B6B]">Txn ID</span><span className="font-mono text-[12px]">{selectedOrder.payment.txnId}</span></div>}
                <div className="border-t border-[#E8E6E1] pt-2 mt-2 space-y-1">
                  <div className="flex justify-between"><span className="text-[#6B6B6B]">Subtotal</span><span>{formatINR(selectedOrder.subtotal)}</span></div>
                  {selectedOrder.discount > 0 && <div className="flex justify-between text-[#1D9E75]"><span>Discount</span><span>-{formatINR(selectedOrder.discount)}</span></div>}
                  <div className="flex justify-between"><span className="text-[#6B6B6B]">Shipping</span><span>{selectedOrder.shipping === 0 ? 'FREE' : formatINR(selectedOrder.shipping)}</span></div>
                  <div className="flex justify-between font-semibold text-[14px]"><span>Total</span><span>{formatINR(selectedOrder.total)}</span></div>
                </div>
              </div>
            </div>

            {/* Status Updater */}
            <div className="border border-[#E8E6E1] rounded p-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#B0ADA6] mb-3">Update Status</p>
              <div className="flex items-center gap-3">
                <span className={`text-[12px] font-medium px-3 py-1 rounded-full ${STATUS_BADGE[selectedOrder.status] || ''}`}>{selectedOrder.status}</span>
                <span className="text-[#B0ADA6]">→</span>
                <select value={newStatus} onChange={(e) => setNewStatus(e.target.value)}
                  className="flex-1 h-10 border border-[#E8E6E1] px-3 text-[13px] focus:border-[#0A0A0A] outline-none bg-white">
                  {Object.keys(STATUS_BADGE).map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              {newStatus === 'Shipped' && (
                <input className="mt-3 w-full h-10 border border-[#E8E6E1] px-3 text-[13px] focus:border-[#0A0A0A] outline-none" placeholder="Enter tracking number..." />
              )}
            </div>

            {/* Timeline */}
            <div className="border border-[#E8E6E1] rounded p-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#B0ADA6] mb-4">Status History</p>
              {selectedOrder.timeline.filter((t) => t.time).map((step, i) => (
                <div key={i} className="flex gap-3 mb-3">
                  <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${step.done ? 'bg-[#0A0A0A]' : 'bg-[#E8E6E1]'}`} />
                  <div><p className="text-[13px] font-medium">{step.label}</p><p className="text-[11px] text-[#B0ADA6]">{step.time}</p></div>
                </div>
              ))}
            </div>
          </div>

          <div className="px-7 py-5 border-t border-[#E8E6E1] flex-shrink-0">
            <button onClick={updateStatus}
              className="w-full bg-[#0A0A0A] text-white py-4 text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#2C2C2C] transition-colors">
              Update Status
            </button>
          </div>
        </div>
      )}
    </>
  );
}
