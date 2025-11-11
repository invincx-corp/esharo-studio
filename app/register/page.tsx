"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers/auth-provider';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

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
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={handleSubmit} className="bg-white border-4 border-black rounded-xl p-8 w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold mb-4">Register</h1>
        <Input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} />
        <Input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <Input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} />
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <Button type="submit" className="w-full">Register</Button>
        <div className="text-sm mt-2">Already have an account? <a href="/login" className="text-blue-600 underline">Login</a></div>
      </form>
    </div>
  );
} 