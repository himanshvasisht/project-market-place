'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAdminStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { LayoutDashboard, ShoppingBag, Package, Users, Settings, LogOut } from 'lucide-react';

const NAV = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products', icon: ShoppingBag },
  { href: '/admin/orders', label: 'Orders', icon: Package },
  { href: '/admin/customers', label: 'Customers', icon: Users },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminSidebar() {
  const path = usePathname();
  const { logout } = useAdminStore();
  const router = useRouter();

  const handleLogout = () => { logout(); router.push('/admin/login'); };

  return (
    <div className="fixed top-0 left-0 h-full w-[240px] bg-[#0A0A0A] text-white flex flex-col z-40">
      {/* Logo */}
      <div className="px-6 py-7 border-b border-white/10">
        <p className="text-lg font-semibold tracking-wide">ARKE</p>
        <p className="text-[11px] text-white/40 tracking-[0.08em] uppercase mt-0.5">Admin Portal</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = path === href;
          return (
            <Link key={href} href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-[14px] transition-all ${active ? 'bg-white text-[#0A0A0A] font-medium' : 'text-white/60 hover:bg-white/10 hover:text-white'}`}>
              <Icon size={17} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Profile + Logout */}
      <div className="border-t border-white/10 p-3">
        <div className="flex items-center gap-3 px-3 py-2 mb-1">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-[13px] font-medium">A</div>
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-medium truncate">Admin</p>
            <p className="text-[11px] text-white/40 truncate">admin@arke.in</p>
          </div>
        </div>
        <button onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-md text-[14px] text-white/60 hover:bg-white/10 hover:text-white transition-all">
          <LogOut size={16} /> Log Out
        </button>
      </div>
    </div>
  );
}
