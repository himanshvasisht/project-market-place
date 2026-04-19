'use client';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/lib/store';
import { formatINR } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const VALID_COUPONS: Record<string, number> = {
  FIRST15: 0.15,
  ARKE10: 0.10,
  SAVE20: 0.20,
};

interface Props { open: boolean; onClose: () => void; }

export default function CartDrawer({ open, onClose }: Props) {
  const { items, removeItem, updateQty, totals } = useCartStore();
  const t = totals();
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');

  const applyCoupon = () => {
    const rate = VALID_COUPONS[coupon.toUpperCase()];
    if (rate) {
      setDiscount(Math.round(t.subtotal * rate));
      setCouponMsg(`✓ ${Math.round(rate * 100)}% discount applied!`);
    } else {
      setCouponMsg('Invalid coupon code');
      setDiscount(0);
    }
  };

  const freeShippingAt = 999;
  const progress = Math.min((t.subtotal / freeShippingAt) * 100, 100);

  return (
    <>
      {/* Overlay */}
      <div className={`fixed inset-0 bg-black/40 z-50 transition-opacity duration-300 ${open ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        onClick={onClose} />

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-[420px] max-w-full bg-white z-50 flex flex-col shadow-2xl transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E8E6E1] flex items-center justify-between">
          <span className="text-[13px] font-medium tracking-[0.06em] uppercase">Your Cart ({t.count})</span>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center hover:bg-[#F8F7F5] rounded transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-[#B0ADA6]">
              <ShoppingBag size={48} strokeWidth={1} />
              <p className="text-sm">Your cart is empty</p>
              <button onClick={onClose} className="text-[13px] uppercase tracking-[0.06em] font-medium text-[#0A0A0A] border-b border-[#0A0A0A]">
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.key} className="flex gap-4 py-5 border-b border-[#E8E6E1]">
                <div className="w-[80px] h-[100px] relative flex-shrink-0 bg-[#F8F7F5]">
                  <Image src={item.img} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] font-medium text-[#0A0A0A] mb-1 truncate">{item.name}</p>
                  <p className="text-[12px] text-[#B0ADA6] mb-3">{item.size} · {item.color}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-[#E8E6E1] rounded-sm overflow-hidden">
                      <button onClick={() => updateQty(item.key, -1)} className="w-8 h-8 flex items-center justify-center hover:bg-[#F8F7F5] transition-colors">
                        <Minus size={12} />
                      </button>
                      <span className="w-9 h-8 flex items-center justify-center text-[14px] font-medium border-x border-[#E8E6E1]">{item.qty}</span>
                      <button onClick={() => updateQty(item.key, 1)} className="w-8 h-8 flex items-center justify-center hover:bg-[#F8F7F5] transition-colors">
                        <Plus size={12} />
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[14px] font-semibold">{formatINR(item.price * item.qty)}</span>
                      <button onClick={() => removeItem(item.key)} className="text-[#B0ADA6] hover:text-[#C04848] transition-colors">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E8E6E1] bg-white">
            {/* Free shipping bar */}
            <div className="mb-4">
              <p className="text-[12px] text-[#6B6B6B] mb-2">
                {t.subtotal >= freeShippingAt ? '🎉 You get FREE shipping!' : `Add ${formatINR(freeShippingAt - t.subtotal)} more for FREE shipping`}
              </p>
              <div className="h-1 bg-[#E8E6E1] rounded-full overflow-hidden">
                <div className="h-full bg-[#0A0A0A] rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
            </div>

            {/* Coupon */}
            <div className="flex gap-2 mb-4">
              <input value={coupon} onChange={(e) => setCoupon(e.target.value)}
                placeholder="Coupon code"
                className="flex-1 h-10 border border-[#E8E6E1] rounded-sm px-3 text-[13px] focus:border-[#0A0A0A] outline-none" />
              <button onClick={applyCoupon}
                className="px-4 h-10 bg-[#0A0A0A] text-white text-[12px] font-medium tracking-[0.04em] uppercase rounded-sm hover:bg-[#2C2C2C] transition-colors">
                Apply
              </button>
            </div>
            {couponMsg && <p className={`text-[12px] mb-3 ${discount > 0 ? 'text-[#1D9E75]' : 'text-[#C04848]'}`}>{couponMsg}</p>}

            {/* Totals */}
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-[14px] text-[#6B6B6B]">
                <span>Subtotal</span><span>{formatINR(t.subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[14px] text-[#1D9E75]">
                  <span>Discount</span><span>-{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[14px] text-[#6B6B6B]">
                <span>Shipping</span><span>{t.shipping === 0 ? 'FREE' : formatINR(t.shipping)}</span>
              </div>
              <div className="flex justify-between text-[16px] font-semibold pt-3 border-t border-[#E8E6E1]">
                <span>Total</span><span>{formatINR(t.total - discount)}</span>
              </div>
            </div>

            <Link href="/checkout" onClick={onClose}
              className="block w-full text-center bg-[#0A0A0A] text-white py-4 text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#2C2C2C] transition-colors mb-3">
              Proceed to Checkout
            </Link>
            <button onClick={onClose} className="block w-full text-center text-[13px] text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors">
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
