'use client';
import { usePathname } from 'next/navigation';
import AdminSidebar from '@/components/AdminSidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/admin/login' || pathname === '/admin';

  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-[#F8F7F5]">
      <AdminSidebar />
      <div className="ml-[240px] flex-1 flex flex-col min-h-screen">
        {children}
      </div>
    </div>
  );
}

