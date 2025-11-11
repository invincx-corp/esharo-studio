"use client";

import { useState } from 'react';
import { useAuth } from '@/components/providers/auth-provider';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '' });
  const [saved, setSaved] = useState(false);

  if (!user) return <div className="min-h-screen flex items-center justify-center">Please log in to view your profile.</div>;

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = (e: any) => {
    e.preventDefault();
    // Update user in localStorage
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    users = users.map((u: any) => u.id === user.id ? { ...u, ...form } : u);
    localStorage.setItem('users', JSON.stringify(users));
    const updatedUser = { ...user, ...form };
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    // Optionally, update auth context (force reload for demo)
    window.location.reload();
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={handleSave} className="bg-white border-4 border-black rounded-xl p-8 w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold mb-4">Profile</h1>
        <Input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} />
        <Input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <Button type="submit" className="w-full">Save</Button>
        {saved && <div className="text-green-600 text-sm">Profile updated!</div>}
        <Button type="button" variant="outline" className="w-full mt-2" onClick={logout}>Logout</Button>
      </form>
    </div>
  );
} 