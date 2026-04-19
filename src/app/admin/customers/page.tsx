'use client';
import { ORDERS } from '@/lib/data';
import { formatINR } from '@/lib/utils';

export default function AdminCustomersPage() {
  const customers = ORDERS.map((o) => ({
    name: o.customer.name,
    email: o.customer.email,
    phone: o.customer.phone,
    orders: 1,
    spent: o.total,
    lastOrder: o.date,
  }));

  return (
    <>
      <div className="sticky top-0 z-30 bg-white border-b border-[#E8E6E1] px-8 h-16 flex items-center">
        <h1 className="text-[18px] font-semibold">Customers</h1>
      </div>
      <div className="p-8">
        <div className="bg-white border border-[#E8E6E1] rounded-lg overflow-hidden">
          <table className="w-full text-[14px]">
            <thead>
              <tr className="bg-[#F8F7F5]">
                {['Customer', 'Email', 'Phone', 'Orders', 'Total Spent', 'Last Order'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-[11px] font-medium uppercase tracking-[0.06em] text-[#B0ADA6] border-b border-[#E8E6E1]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {customers.map((c, i) => (
                <tr key={i} className="hover:bg-[#F8F7F5] transition-colors border-b border-[#E8E6E1] last:border-0">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#0A0A0A] text-white text-[12px] font-medium flex items-center justify-center">{c.name[0]}</div>
                      <span className="font-medium">{c.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-[#6B6B6B]">{c.email}</td>
                  <td className="px-4 py-4 text-[#6B6B6B]">{c.phone}</td>
                  <td className="px-4 py-4 font-medium">{c.orders}</td>
                  <td className="px-4 py-4 font-medium">{formatINR(c.spent)}</td>
                  <td className="px-4 py-4 text-[#6B6B6B]">{new Date(c.lastOrder).toLocaleDateString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
