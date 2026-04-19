'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check, CreditCard, Smartphone, Banknote, Wifi } from 'lucide-react';
import { useCartStore } from '@/lib/store';
import { formatINR, simulatePayment, formatCardNumber, detectCardType } from '@/lib/utils';
import Footer from '@/components/Footer';

const STEPS = ['Address', 'Delivery', 'Payment', 'Review'];

interface Address { name: string; phone: string; line1: string; line2: string; city: string; state: string; pin: string; }

function Input({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B6B6B]">{label}</label>
      <input {...props} className="h-12 border border-[#E8E6E1] px-4 text-[15px] focus:border-[#0A0A0A] outline-none rounded-sm transition-colors" />
    </div>
  );
}

export default function CheckoutPage() {
  const { items, totals, clearCart } = useCartStore();
  const t = totals();
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState<Address>({ name: '', phone: '', line1: '', line2: '', city: '', state: '', pin: '' });
  const [delivery, setDelivery] = useState('standard');
  const [payMethod, setPayMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [cardNum, setCardNum] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cvvFocus, setCvvFocus] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<{ success: boolean; orderId: string } | null>(null);
  const [arrivalDate, setArrivalDate] = useState('');

  const deliveryOptions = [
    { id: 'standard', label: 'Standard Delivery', desc: '5–7 business days', price: t.subtotal >= 999 ? 0 : 99 },
    { id: 'express', label: 'Express Delivery', desc: '2 business days', price: 199 },
    { id: 'sameday', label: 'Same Day Delivery', desc: 'Order before 12 PM', price: 399 },
  ];

  const deliveryFee = deliveryOptions.find((d) => d.id === delivery)?.price || 0;
  const total = t.subtotal + deliveryFee;

  const handlePlaceOrder = async () => {
    setProcessing(true);
    const res = await simulatePayment();
    setResult(res);
    if (res.success) {
      const eta = new Date();
      eta.setDate(eta.getDate() + 5);
      setArrivalDate(eta.toDateString());
    }
    setProcessing(false);
    if (res.success) clearCart();
  };

  if (processing) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6">
      <div className="w-16 h-16 border-2 border-[#E8E6E1] border-t-[#0A0A0A] rounded-full spinner" />
      <h2 className="text-[18px] font-medium">Processing your payment...</h2>
      <p className="text-[14px] text-[#6B6B6B]">Do not close or refresh this page</p>
    </div>
  );

  if (result) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 text-center px-4">
      {result.success ? (
        <>
          <div className="w-20 h-20 rounded-full bg-[#1D9E75] flex items-center justify-center">
            <Check size={36} className="text-white" strokeWidth={2.5} />
          </div>
          <h2 className="text-[28px] font-[500]">Payment Successful!</h2>
          <p className="text-[14px] text-[#6B6B6B]">Order ID: <span className="font-mono font-medium text-[#0A0A0A]">#{result.orderId.slice(-12)}</span></p>
          <p className="text-[14px] text-[#6B6B6B]">Your order will arrive by {arrivalDate || 'in 5 business days'}</p>
          <div className="flex gap-3 mt-4 flex-wrap justify-center">
            <Link href="/track" className="bg-[#0A0A0A] text-white px-8 py-3.5 text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#2C2C2C] transition-colors">Track Order</Link>
            <Link href="/" className="border border-[#0A0A0A] text-[#0A0A0A] px-8 py-3.5 text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#0A0A0A] hover:text-white transition-all">Continue Shopping</Link>
          </div>
          <button className="text-[13px] text-[#6B6B6B] underline hover:text-[#0A0A0A] mt-2">Download Invoice</button>
        </>
      ) : (
        <>
          <div className="w-20 h-20 rounded-full bg-[#C04848] flex items-center justify-center text-white text-4xl font-light">✕</div>
          <h2 className="text-[28px] font-[500]">Payment Failed</h2>
          <p className="text-[14px] text-[#6B6B6B]">Something went wrong. Please try again.</p>
          <div className="flex gap-3 mt-4">
            <button onClick={() => { setResult(null); setStep(3); }} className="bg-[#0A0A0A] text-white px-8 py-3.5 text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#2C2C2C]">Retry Payment</button>
            <button onClick={() => { setResult(null); setStep(3); setPayMethod('upi'); }} className="border border-[#0A0A0A] text-[#0A0A0A] px-8 py-3.5 text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#0A0A0A] hover:text-white transition-all">Change Method</button>
          </div>
        </>
      )}
    </div>
  );

  return (
    <>
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-12">
        <h1 className="text-[28px] font-[400] tracking-[-0.02em] mb-10">Checkout</h1>

        {/* Stepper */}
        <div className="flex items-center mb-12">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center flex-1 last:flex-none">
              <div className={`flex items-center gap-2.5 cursor-pointer ${i + 1 <= step ? 'text-[#0A0A0A]' : 'text-[#B0ADA6]'}`}
                onClick={() => i + 1 < step && setStep(i + 1)}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-medium border-2 transition-all ${i + 1 < step ? 'bg-[#0A0A0A] border-[#0A0A0A] text-white' : i + 1 === step ? 'border-[#0A0A0A] text-[#0A0A0A]' : 'border-[#E8E6E1] text-[#B0ADA6]'}`}>
                  {i + 1 < step ? <Check size={12} strokeWidth={3} /> : i + 1}
                </div>
                <span className="text-[13px] font-medium hidden sm:block">{s}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`flex-1 h-px mx-3 ${i + 1 < step ? 'bg-[#0A0A0A]' : 'bg-[#E8E6E1]'}`} />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_380px] gap-12">
          {/* Left — Step content */}
          <div>
            {/* Step 1: Address */}
            {step === 1 && (
              <div>
                <h2 className="text-[18px] font-[500] mb-6">Delivery Address</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <Input label="Full Name" value={address.name} onChange={(e) => setAddress({ ...address, name: e.target.value })} placeholder="Your full name" />
                  <Input label="Phone Number" value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} placeholder="+91 98765 43210" />
                  <div className="sm:col-span-2">
                    <Input label="Address Line 1" value={address.line1} onChange={(e) => setAddress({ ...address, line1: e.target.value })} placeholder="House no., Street name" />
                  </div>
                  <div className="sm:col-span-2">
                    <Input label="Address Line 2 (Optional)" value={address.line2} onChange={(e) => setAddress({ ...address, line2: e.target.value })} placeholder="Apartment, floor, landmark" />
                  </div>
                  <Input label="City" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} placeholder="City" />
                  <Input label="State" value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} placeholder="State" />
                  <Input label="Pincode" value={address.pin} onChange={(e) => setAddress({ ...address, pin: e.target.value })} placeholder="6-digit pincode" maxLength={6} />
                </div>
                <button onClick={() => address.name && address.phone && address.line1 && address.city && address.pin ? setStep(2) : alert('Please fill required fields')}
                  className="bg-[#0A0A0A] text-white px-10 py-4 text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#2C2C2C] transition-colors">
                  Continue →
                </button>
              </div>
            )}

            {/* Step 2: Delivery */}
            {step === 2 && (
              <div>
                <h2 className="text-[18px] font-[500] mb-6">Delivery Method</h2>
                <div className="flex flex-col gap-3 mb-8">
                  {deliveryOptions.map((d) => (
                    <label key={d.id} className={`flex items-center justify-between p-5 border-2 rounded-sm cursor-pointer transition-all ${delivery === d.id ? 'border-[#0A0A0A]' : 'border-[#E8E6E1] hover:border-[#B0ADA6]'}`}>
                      <div className="flex items-center gap-3">
                        <input type="radio" name="delivery" value={d.id} checked={delivery === d.id} onChange={() => setDelivery(d.id)} className="accent-[#0A0A0A]" />
                        <div>
                          <p className="text-[14px] font-medium">{d.label}</p>
                          <p className="text-[12px] text-[#6B6B6B]">{d.desc}</p>
                        </div>
                      </div>
                      <span className="text-[14px] font-medium">{d.price === 0 ? 'FREE' : formatINR(d.price)}</span>
                    </label>
                  ))}
                </div>
                <button onClick={() => setStep(3)} className="bg-[#0A0A0A] text-white px-10 py-4 text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#2C2C2C] transition-colors">Continue →</button>
              </div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <div>
                <h2 className="text-[18px] font-[500] mb-6">Payment</h2>
                {/* Method tabs */}
                <div className="flex border-b border-[#E8E6E1] mb-6 overflow-x-auto">
                  {[{ id: 'upi', label: 'UPI', icon: Smartphone }, { id: 'card', label: 'Card', icon: CreditCard }, { id: 'cod', label: 'Cash on Delivery', icon: Banknote }, { id: 'netbanking', label: 'Net Banking', icon: Wifi }].map(({ id, label, icon: Icon }) => (
                    <button key={id} onClick={() => setPayMethod(id)}
                      className={`flex items-center gap-2 px-5 py-3.5 text-[13px] font-medium whitespace-nowrap border-b-2 -mb-px transition-colors ${payMethod === id ? 'border-[#0A0A0A] text-[#0A0A0A]' : 'border-transparent text-[#6B6B6B] hover:text-[#0A0A0A]'}`}>
                      <Icon size={14} /> {label}
                    </button>
                  ))}
                </div>

                {payMethod === 'upi' && (
                  <div className="space-y-4">
                    <Input label="UPI ID" value={upiId} onChange={(e) => setUpiId(e.target.value)} placeholder="yourname@upi" />
                    <p className="text-[12px] text-[#6B6B6B]">Enter your UPI ID (e.g., name@okicici, name@paytm)</p>
                  </div>
                )}

                {payMethod === 'card' && (
                  <div className="space-y-4">
                    {/* Card preview */}
                    <div className={`w-full h-44 rounded-lg p-6 text-white relative overflow-hidden transition-all ${cvvFocus ? 'bg-[#2C2C2C]' : 'bg-[#0A0A0A]'}`}>
                      <div className="absolute top-4 right-6 text-sm font-semibold tracking-wide opacity-80">{detectCardType(cardNum) || 'CARD'}</div>
                      <div className="absolute bottom-6 left-6">
                        <p className="text-[18px] font-mono tracking-[0.15em] mb-2">{cardNum || '•••• •••• •••• ••••'}</p>
                        <div className="flex gap-8">
                          <div><p className="text-[9px] opacity-60 mb-0.5">CARDHOLDER</p><p className="text-[13px] uppercase">{cardName || 'Your Name'}</p></div>
                          <div><p className="text-[9px] opacity-60 mb-0.5">EXPIRES</p><p className="text-[13px]">{cardExpiry || 'MM/YY'}</p></div>
                          {cvvFocus && <div><p className="text-[9px] opacity-60 mb-0.5">CVV</p><p className="text-[13px]">{cardCvv.replace(/./g, '•') || '•••'}</p></div>}
                        </div>
                      </div>
                    </div>
                    <Input label="Card Number" value={cardNum} onChange={(e) => setCardNum(formatCardNumber(e.target.value))} placeholder="1234 5678 9012 3456" maxLength={19} />
                    <Input label="Cardholder Name" value={cardName} onChange={(e) => setCardName(e.target.value)} placeholder="Name on card" />
                    <div className="grid grid-cols-2 gap-4">
                      <Input label="Expiry (MM/YY)" value={cardExpiry} onChange={(e) => { const v = e.target.value.replace(/\D/g, '').slice(0, 4); setCardExpiry(v.length > 2 ? v.slice(0, 2) + '/' + v.slice(2) : v); }} placeholder="MM/YY" />
                      <Input label="CVV" value={cardCvv} onChange={(e) => setCardCvv(e.target.value.slice(0, 3))} onFocus={() => setCvvFocus(true)} onBlur={() => setCvvFocus(false)} placeholder="•••" type="password" />
                    </div>
                  </div>
                )}

                {payMethod === 'cod' && (
                  <div className="p-6 bg-[#F8F7F5] rounded-sm">
                    <p className="text-[15px] font-medium mb-2">Cash on Delivery</p>
                    <p className="text-[14px] text-[#6B6B6B] mb-3">Pay in cash when your order is delivered. An additional ₹50 handling charge applies.</p>
                    <p className="text-[13px] font-medium text-[#BA7517]">⚠ COD charge: ₹50 added to your total</p>
                  </div>
                )}

                {payMethod === 'netbanking' && (
                  <div className="grid grid-cols-2 gap-3">
                    {['SBI', 'HDFC', 'ICICI', 'Axis', 'Kotak', 'PNB'].map((bank) => (
                      <button key={bank} className="border border-[#E8E6E1] py-4 px-4 text-[14px] font-medium hover:border-[#0A0A0A] hover:bg-[#F8F7F5] transition-all text-left">
                        🏦 {bank} Bank
                      </button>
                    ))}
                  </div>
                )}

                {/* Trust badges */}
                <div className="flex items-center gap-4 mt-6 pt-6 border-t border-[#E8E6E1]">
                  {['VISA', 'MC', 'UPI', 'RuPay'].map((b) => (
                    <span key={b} className="text-[10px] font-bold border border-[#E8E6E1] px-2 py-1 text-[#B0ADA6]">{b}</span>
                  ))}
                  <span className="text-[12px] text-[#B0ADA6]">🔒 256-bit SSL</span>
                </div>

                <button onClick={() => setStep(4)} className="mt-6 bg-[#0A0A0A] text-white px-10 py-4 text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#2C2C2C] transition-colors">Continue →</button>
              </div>
            )}

            {/* Step 4: Review */}
            {step === 4 && (
              <div>
                <h2 className="text-[18px] font-[500] mb-6">Review & Confirm</h2>

                <div className="space-y-4 mb-6">
                  {/* Address */}
                  <div className="border border-[#E8E6E1] p-5 rounded-sm">
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B6B6B]">Delivery Address</p>
                      <button onClick={() => setStep(1)} className="text-[12px] text-[#0A0A0A] underline">Change</button>
                    </div>
                    <p className="text-[14px] font-medium">{address.name}</p>
                    <p className="text-[14px] text-[#6B6B6B]">{address.line1}{address.line2 ? ', ' + address.line2 : ''}, {address.city}, {address.state} - {address.pin}</p>
                    <p className="text-[14px] text-[#6B6B6B]">{address.phone}</p>
                  </div>

                  {/* Delivery */}
                  <div className="border border-[#E8E6E1] p-5 rounded-sm flex justify-between items-center">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B6B6B] mb-1">Delivery Method</p>
                      <p className="text-[14px]">{deliveryOptions.find((d) => d.id === delivery)?.label}</p>
                    </div>
                    <button onClick={() => setStep(2)} className="text-[12px] text-[#0A0A0A] underline">Change</button>
                  </div>

                  {/* Payment */}
                  <div className="border border-[#E8E6E1] p-5 rounded-sm flex justify-between items-center">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B6B6B] mb-1">Payment Method</p>
                      <p className="text-[14px] capitalize">{payMethod === 'upi' ? `UPI — ${upiId || 'ID not set'}` : payMethod === 'card' ? `Card — ${cardNum.slice(-4) ? '•••• ' + cardNum.replace(/\s/g, '').slice(-4) : 'not set'}` : payMethod === 'cod' ? 'Cash on Delivery' : 'Net Banking'}</p>
                    </div>
                    <button onClick={() => setStep(3)} className="text-[12px] text-[#0A0A0A] underline">Change</button>
                  </div>
                </div>

                {/* Items */}
                <div className="border border-[#E8E6E1] rounded-sm overflow-hidden mb-6">
                  {items.map((item) => (
                    <div key={item.key} className="flex items-center gap-4 p-4 border-b border-[#E8E6E1] last:border-0">
                      <div className="w-14 h-18 relative flex-shrink-0 bg-[#F8F7F5]">
                        <Image src={item.img} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1">
                        <p className="text-[13px] font-medium">{item.name}</p>
                        <p className="text-[12px] text-[#6B6B6B]">{item.size} · {item.color} · Qty: {item.qty}</p>
                      </div>
                      <p className="text-[14px] font-medium">{formatINR(item.price * item.qty)}</p>
                    </div>
                  ))}
                </div>

                <button onClick={handlePlaceOrder}
                  className="w-full bg-[#0A0A0A] text-white py-4 text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#2C2C2C] transition-all duration-200 hover:shadow-lg">
                  Confirm & Place Order
                </button>
              </div>
            )}
          </div>

          {/* Right — Order Summary (sticky) */}
          <div>
            <div className="sticky top-28 border border-[#E8E6E1] p-6 rounded-sm">
              <h3 className="text-[13px] font-medium uppercase tracking-[0.06em] mb-5">Order Summary</h3>
              <div className="flex flex-col gap-3 mb-5 max-h-60 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.key} className="flex items-center gap-3">
                    <div className="w-12 h-14 relative flex-shrink-0 bg-[#F8F7F5]">
                      <Image src={item.img} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-medium truncate">{item.name}</p>
                      <p className="text-[11px] text-[#B0ADA6]">{item.size} × {item.qty}</p>
                    </div>
                    <p className="text-[13px] font-medium flex-shrink-0">{formatINR(item.price * item.qty)}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-[#E8E6E1] pt-4 space-y-2">
                <div className="flex justify-between text-[13px] text-[#6B6B6B]"><span>Subtotal</span><span>{formatINR(t.subtotal)}</span></div>
                <div className="flex justify-between text-[13px] text-[#6B6B6B]"><span>Shipping</span><span>{deliveryFee === 0 ? 'FREE' : formatINR(deliveryFee)}</span></div>
                {payMethod === 'cod' && <div className="flex justify-between text-[13px] text-[#BA7517]"><span>COD Charge</span><span>₹50</span></div>}
                <div className="flex justify-between text-[15px] font-semibold pt-3 border-t border-[#E8E6E1] mt-2">
                  <span>Total</span><span>{formatINR(total + (payMethod === 'cod' ? 50 : 0))}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
