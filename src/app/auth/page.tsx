'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store';

function Input({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B6B6B]">{label}</label>
      <input {...props} className="h-12 border border-[#E8E6E1] px-4 text-[15px] focus:border-[#0A0A0A] outline-none transition-colors" />
    </div>
  );
}

export default function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuthStore();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (mode === 'register' && password !== confirmPw) { setError('Passwords do not match'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters'); return; }
    login(mode === 'register' ? name : 'User', email);
    router.push('/account');
  };

  return (
    <div className="min-h-[calc(100vh-104px)] grid grid-cols-1 md:grid-cols-2">
      {/* Left — Image */}
      <div className="relative hidden md:block bg-[#F8F7F5]">
        <Image src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=900&q=85"
          alt="Fashion" fill className="object-cover" />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute bottom-12 left-12 text-white">
          <p className="text-[36px] font-[300] leading-tight mb-3">Style starts<br />with you.</p>
          <p className="text-[14px] text-white/70">Join thousands of fashion lovers at ARKE.</p>
        </div>
      </div>

      {/* Right — Form */}
      <div className="flex items-center justify-center px-8 py-16 bg-white">
        <div className="w-full max-w-[380px]">
          <div className="mb-10">
            <Link href="/" className="text-xl font-semibold tracking-wide text-[#0A0A0A] block mb-8">ARKE</Link>
            <h1 className="text-[28px] font-[300] text-[#0A0A0A] mb-2">{mode === 'login' ? 'Welcome back' : 'Create account'}</h1>
            <p className="text-[14px] text-[#6B6B6B]">{mode === 'login' ? 'Sign in to your account' : 'Join the ARKE community'}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && <Input label="Full Name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" required />}
            <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" required />
            <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
            {mode === 'register' && <Input label="Confirm Password" type="password" value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} placeholder="••••••••" required />}

            {error && <p className="text-[13px] text-[#C04848]">{error}</p>}

            {mode === 'login' && (
              <div className="flex justify-end">
                <button type="button" className="text-[13px] text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors">Forgot Password?</button>
              </div>
            )}

            <button type="submit"
              className="w-full bg-[#0A0A0A] text-white py-4 text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#2C2C2C] transition-all duration-200 hover:shadow-lg mt-2">
              {mode === 'login' ? 'Log In' : 'Create Account'}
            </button>
          </form>

          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-[#E8E6E1]" />
            <span className="text-[12px] text-[#B0ADA6] uppercase tracking-wider">or</span>
            <div className="flex-1 h-px bg-[#E8E6E1]" />
          </div>

          <button className="w-full border border-[#E8E6E1] py-3.5 text-[13px] font-medium flex items-center justify-center gap-3 hover:border-[#0A0A0A] transition-colors">
            <span className="text-[16px]">G</span> Continue with Google
          </button>

          <p className="text-center mt-6 text-[13px] text-[#6B6B6B]">
            {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
            <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
              className="text-[#0A0A0A] font-medium border-b border-[#0A0A0A] hover:text-[#6B6B6B] hover:border-[#6B6B6B] transition-colors">
              {mode === 'login' ? 'Create one' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
