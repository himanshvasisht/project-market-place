'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ORDERS } from '@/lib/data';
import { formatINR } from '@/lib/utils';
import Footer from '@/components/Footer';

const STATUS_COLORS: Record<string, string> = {
  'Pending': 'bg-[#FAEEDA] text-[#854F0B]',
  'Confirmed': 'bg-[#E6F1FB] text-[#185FA5]',
  'Packed': 'bg-[#EDE9F8] text-[#5930A8]',
  'Shipped': 'bg-[#E6F1FB] text-[#185FA5]',
  'Delivered': 'bg-[#EAF3DE] text-[#3B6D11]',
  'Cancelled': 'bg-[#FCEBEB] text-[#A32D2D]',
};

export default function TrackPage() {
  const order = ORDERS[0]; // Default to first order; connect to dynamic route later
  const [estimatedDelivery] = useState(() => {
    const eta = new Date();
    eta.setDate(eta.getDate() + 2);
    return eta.toDateString();
  });

  return (
    <>
      <div className="max-w-[900px] mx-auto px-6 md:px-12 py-12">
        {/* Header */}
        <div className="flex items-start justify-between mb-10 flex-wrap gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#B0ADA6] mb-2">Order Tracking</p>
            <h1 className="text-[26px] font-[400] tracking-[-0.02em] text-[#0A0A0A]">#{order.id}</h1>
            <p className="text-[13px] text-[#6B6B6B] mt-1">Placed on {new Date(order.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className={`text-[12px] font-medium px-3 py-1.5 rounded-full ${STATUS_COLORS[order.status] || 'bg-[#F8F7F5] text-[#6B6B6B]'}`}>{order.status}</span>
            <button className="border border-[#E8E6E1] px-4 py-2 text-[12px] uppercase tracking-[0.04em] font-medium hover:border-[#0A0A0A] transition-colors">Download Invoice</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_300px] gap-8">
          <div>
            {/* Timeline */}
            <div className="bg-white border border-[#E8E6E1] rounded-sm p-8 mb-6">
              <h2 className="text-[14px] font-medium uppercase tracking-[0.06em] mb-8">Delivery Progress</h2>
              <div className="relative">
                {order.timeline.map((step, i) => (
                  <div key={i} className="flex gap-5 relative">
                    {/* Connector */}
                    {i < order.timeline.length - 1 && (
                      <div className={`absolute left-[11px] top-6 w-0.5 h-full ${step.done && !step.active ? 'bg-[#0A0A0A]' : 'bg-[#E8E6E1]'} ${!step.done ? 'border-l-2 border-dashed border-[#E8E6E1] bg-transparent' : ''}`} />
                    )}
                    {/* Dot */}
                    <div className={`relative z-10 w-6 h-6 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition-all ${step.done && !step.active ? 'bg-[#0A0A0A] border-[#0A0A0A]' : step.active ? 'border-[#0A0A0A] pulse-dot bg-white' : 'border-[#E8E6E1] bg-white'}`}>
                      {step.done && !step.active && <div className="w-2 h-2 rounded-full bg-white" />}
                      {step.active && <div className="w-2 h-2 rounded-full bg-[#0A0A0A]" />}
                    </div>
                    {/* Content */}
                    <div className="pb-8 flex-1">
                      <p className={`text-[14px] font-medium ${!step.done ? 'text-[#B0ADA6]' : 'text-[#0A0A0A]'}`}>{step.label}</p>
                      {step.time && <p className="text-[12px] text-[#B0ADA6] mt-0.5">{step.time}</p>}
                      {step.active && <p className="text-[12px] text-[#1D9E75] mt-1 font-medium">Current Status</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipment info */}
            <div className="bg-[#F8F7F5] border border-[#E8E6E1] rounded-sm p-6 mb-6">
              <h3 className="text-[13px] font-medium uppercase tracking-[0.06em] mb-4">Shipment Details</h3>
              <div className="grid grid-cols-2 gap-4 text-[13px]">
                <div><p className="text-[#B0ADA6] mb-1">Courier Partner</p><p className="font-medium">BlueDart Express</p></div>
                <div><p className="text-[#B0ADA6] mb-1">Tracking Number</p><p className="font-mono font-medium">BD20260419781</p></div>
                <div><p className="text-[#B0ADA6] mb-1">Estimated Delivery</p><p className="font-medium">{estimatedDelivery}</p></div>
                <div><p className="text-[#B0ADA6] mb-1">Delivery Method</p><p className="font-medium capitalize">{order.delivery} Shipping</p></div>
              </div>
              <button className="mt-4 text-[12px] font-medium text-[#0A0A0A] border-b border-[#0A0A0A] hover:text-[#6B6B6B] hover:border-[#6B6B6B] transition-colors uppercase tracking-[0.04em]">
                Track on Courier Site →
              </button>
            </div>
          </div>

          {/* Right — Items */}
          <div>
            <div className="border border-[#E8E6E1] rounded-sm p-6">
              <h3 className="text-[13px] font-medium uppercase tracking-[0.06em] mb-5">Items in this Order</h3>
              <div className="flex flex-col gap-4">
                {order.items.map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-14 h-18 relative flex-shrink-0 bg-[#F8F7F5]">
                      <Image src={item.img} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-medium leading-tight">{item.name}</p>
                      <p className="text-[11px] text-[#B0ADA6] mt-1">{item.size} · {item.color}</p>
                      <p className="text-[11px] text-[#B0ADA6]">Qty: {item.qty}</p>
                      <p className="text-[13px] font-medium mt-1">{formatINR(item.price * item.qty)}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-[#E8E6E1] mt-5 pt-5 space-y-2 text-[13px]">
                <div className="flex justify-between text-[#6B6B6B]"><span>Subtotal</span><span>{formatINR(order.subtotal)}</span></div>
                {order.discount > 0 && <div className="flex justify-between text-[#1D9E75]"><span>Discount</span><span>-{formatINR(order.discount)}</span></div>}
                <div className="flex justify-between text-[#6B6B6B]"><span>Shipping</span><span>{order.shipping === 0 ? 'FREE' : formatINR(order.shipping)}</span></div>
                <div className="flex justify-between font-semibold text-[14px] pt-2 border-t border-[#E8E6E1]"><span>Total</span><span>{formatINR(order.total)}</span></div>
              </div>
            </div>

            <div className="flex flex-col gap-2 mt-4">
              <Link href="/" className="block text-center bg-[#0A0A0A] text-white py-3.5 text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#2C2C2C] transition-colors">Continue Shopping</Link>
              <Link href="/account" className="block text-center border border-[#E8E6E1] text-[#6B6B6B] py-3.5 text-[13px] font-medium tracking-[0.06em] uppercase hover:border-[#0A0A0A] hover:text-[#0A0A0A] transition-colors">My Orders</Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
