"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers/auth-provider';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    const success = register(form.email, form.password, form.name);
    if (success) {
      router.push('/');
    } else {
      setError('Email already exists');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-3 xs:p-4 bg-[#FFF7F0] pt-24 pb-12 overflow-x-hidden">
      <form onSubmit={handleSubmit} className="bg-white border-3 sm:border-4 border-black rounded-xl sm:rounded-2xl p-4 xs:p-6 sm:p-8 w-full max-w-md space-y-3 sm:space-y-4 shadow-[5px_5px_0_0_#000] sm:shadow-[8px_8px_0_0_#000]">
        <h1 className="text-xl sm:text-2xl font-black mb-2 sm:mb-4">Register</h1>
        <Input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} className="text-xs sm:text-sm h-10" />
        <Input name="email" placeholder="Email" value={form.email} onChange={handleChange} className="text-xs sm:text-sm h-10" />
        <Input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} className="text-xs sm:text-sm h-10" />
        {error && <div className="text-red-600 text-xs sm:text-sm">{error}</div>}
        <Button type="submit" className="w-full bg-[#FFD93D] text-black font-black border-2 border-black shadow-[3px_3px_0_0_#000] text-xs sm:text-base py-2.5 sm:py-3 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
          Register
        </Button>
        <div className="text-xs sm:text-sm mt-2 text-center text-black/70">
          Already have an account? <Link href="/login" className="text-blue-600 underline font-bold">Login</Link>
        </div>
      </form>
    </div>
  );
}
