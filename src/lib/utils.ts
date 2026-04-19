import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Card type detection
export function detectCardType(num: string): string {
  const n = num.replace(/\D/g, '');
  if (/^4/.test(n)) return 'Visa';
  if (/^5[1-5]/.test(n)) return 'Mastercard';
  if (/^6/.test(n)) return 'RuPay';
  if (/^3[47]/.test(n)) return 'Amex';
  return '';
}

// Format card number xxxx-xxxx-xxxx-xxxx
export function formatCardNumber(val: string): string {
  return val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
}

// Luhn algorithm
export function luhnCheck(num: string): boolean {
  const n = num.replace(/\s/g, '');
  let sum = 0, alt = false;
  for (let i = n.length - 1; i >= 0; i--) {
    let d = parseInt(n[i]);
    if (alt) { d *= 2; if (d > 9) d -= 9; }
    sum += d;
    alt = !alt;
  }
  return sum % 10 === 0;
}

// Simulate payment — TODO: replace with real gateway
export async function simulatePayment(): Promise<{ success: boolean; orderId: string }> {
  return new Promise((resolve) =>
    setTimeout(() => resolve({ success: Math.random() > 0.1, orderId: `ORD-${Date.now()}` }), 1800)
  );
}

export const formatINR = (amount: number) => '₹' + amount.toLocaleString('en-IN');

export const relativeTime = (dateStr: string) => {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
};
