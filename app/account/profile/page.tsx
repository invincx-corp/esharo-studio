"use client";

import { useState } from 'react';
import { useAuth } from '@/components/providers/auth-provider';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '' });
  const [saved, setSaved] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[#FFF7F0] pt-24 pb-12 text-center">
        <div className="bg-white border-3 sm:border-4 border-black rounded-xl p-6 shadow-[5px_5px_0_0_#000] max-w-sm w-full">
          <p className="text-sm sm:text-base font-bold mb-4">Please log in to view your profile.</p>
          <Button asChild className="w-full bg-[#FFD93D] text-black font-black border-2 border-black">
            <Link href="/login">Go to Login</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = (e: any) => {
    e.preventDefault();
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    users = users.map((u: any) => u.id === user.id ? { ...u, ...form } : u);
    localStorage.setItem('users', JSON.stringify(users));
    const updatedUser = { ...user, ...form };
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    window.location.reload();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-3 xs:p-4 bg-[#FFF7F0] pt-24 pb-12 overflow-x-hidden">
      <form onSubmit={handleSave} className="bg-white border-3 sm:border-4 border-black rounded-xl sm:rounded-2xl p-4 xs:p-6 sm:p-8 w-full max-w-md space-y-3 sm:space-y-4 shadow-[5px_5px_0_0_#000] sm:shadow-[8px_8px_0_0_#000]">
        <h1 className="text-xl sm:text-2xl font-black mb-2 sm:mb-4">Profile</h1>
        <div className="space-y-1">
          <label className="text-xs sm:text-sm font-bold">Full Name</label>
          <Input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} className="text-xs sm:text-sm h-10" />
        </div>
        <div className="space-y-1">
          <label className="text-xs sm:text-sm font-bold">Email</label>
          <Input name="email" placeholder="Email" value={form.email} onChange={handleChange} className="text-xs sm:text-sm h-10" />
        </div>
        <Button type="submit" className="w-full bg-[#FFD93D] text-black font-black border-2 border-black shadow-[3px_3px_0_0_#000] text-xs sm:text-base py-2.5 sm:py-3 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
          Save Changes
        </Button>
        {saved && <div className="text-green-600 text-xs sm:text-sm text-center font-bold">Profile updated!</div>}
        <Button type="button" variant="outline" className="w-full border-2 border-black font-bold text-xs sm:text-sm mt-2" onClick={logout}>
          Logout
        </Button>
      </form>
    </div>
  );
}
