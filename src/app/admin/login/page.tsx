'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ADMIN_CREDENTIALS } from '@/lib/data';
import { useAdminStore } from '@/lib/store';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAdminStore();
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      login();
      router.push('/admin/dashboard');
    } else {
      setError('Invalid credentials. Try admin@arke.in / admin123');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F7F5]">
      <div className="bg-white border border-[#E8E6E1] rounded-lg p-12 w-[480px] max-w-[calc(100vw-32px)] shadow-lg">
        <div className="text-center mb-10">
          <p className="text-2xl font-semibold tracking-wide mb-2">ARKE</p>
          <p className="text-[15px] font-medium text-[#6B6B6B]">Admin Portal</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B6B6B]">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@arke.in" required
              className="h-12 border border-[#E8E6E1] px-4 text-[15px] focus:border-[#0A0A0A] outline-none transition-colors" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B6B6B]">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required
              className="h-12 border border-[#E8E6E1] px-4 text-[15px] focus:border-[#0A0A0A] outline-none transition-colors" />
          </div>
          {error && <p className="text-[13px] text-[#C04848] bg-[#FCEBEB] p-3 rounded">{error}</p>}
          <button type="submit"
            className="w-full bg-[#0A0A0A] text-white py-4 text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#2C2C2C] transition-colors mt-2">
            Sign In
          </button>
        </form>

        <p className="text-center mt-6 text-[12px] text-[#B0ADA6]">
          Demo: admin@arke.in / admin123
        </p>
      </div>
    </div>
  );
}
