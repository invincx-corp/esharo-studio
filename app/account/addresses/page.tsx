"use client";

import { useState, useEffect } from 'react';
import { getAddresses, saveAddress, updateAddress, deleteAddress } from '@/lib/data-service';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/components/providers/auth-provider';
import Link from 'next/link';

export default function AddressesPage() {
  const { user } = useAuth();
  const [addresses, setAddresses] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '',
    street: '',
    city: '',
    state: '',
    zip: '',
    country: '',
    phone: ''
  });

  useEffect(() => {
    setAddresses(getAddresses());
  }, []);

  const handleInput = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if (editId) {
      updateAddress(editId, form);
    } else {
      saveAddress({ ...form, id: Date.now().toString() });
    }
    setAddresses(getAddresses());
    setShowModal(false);
    setEditId(null);
    setForm({ name: '', street: '', city: '', state: '', zip: '', country: '', phone: '' });
  };

  const handleEdit = (addr: any) => {
    setEditId(addr.id);
    setForm({ ...addr });
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    deleteAddress(id);
    setAddresses(getAddresses());
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col p-4 bg-[#FFF7F0] pt-24 pb-12 text-center">
        <div className="bg-white border-3 sm:border-4 border-black rounded-xl p-6 shadow-[5px_5px_0_0_#000] max-w-sm w-full">
          <p className="text-sm sm:text-base font-bold mb-4">Please log in to view your addresses.</p>
          <Button asChild className="w-full bg-[#FFD93D] text-black font-black border-2 border-black">
            <Link href="/login">Go to Login</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 xs:pt-24 sm:pt-28 pb-12 sm:pb-16 bg-[#FFF7F0] overflow-x-hidden">
      <div className="container mx-auto px-2.5 xs:px-4 max-w-3xl">
        <h1 className="text-2xl xs:text-3xl sm:text-4xl font-playfair font-black mb-4 sm:mb-6">Your Addresses</h1>
        <Button className="mb-6 bg-[#FFD93D] text-black font-black border-2 border-black shadow-[3px_3px_0_0_#000] text-xs sm:text-sm" onClick={() => { setShowModal(true); setEditId(null); setForm({ name: '', street: '', city: '', state: '', zip: '', country: '', phone: '' }); }}>
          Add New Address
        </Button>
        <div className="space-y-4 sm:space-y-6">
          {addresses.length === 0 && <div className="text-muted-foreground text-xs sm:text-sm">No addresses saved yet.</div>}
          {addresses.map(addr => (
            <Card key={addr.id} className="border-3 sm:border-4 border-black rounded-xl sm:rounded-2xl shadow-[5px_5px_0_0_#000] bg-white">
              <CardHeader className="flex flex-col xs:flex-row items-start xs:items-center justify-between p-3.5 xs:p-5 sm:p-6 pb-2 sm:pb-3 gap-2">
                <CardTitle className="text-base sm:text-lg font-bold">{addr.name}</CardTitle>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="border-2 border-black text-xs h-8" onClick={() => handleEdit(addr)}>Edit</Button>
                  <Button size="sm" variant="destructive" className="text-xs h-8" onClick={() => handleDelete(addr.id)}>Delete</Button>
                </div>
              </CardHeader>
              <CardContent className="p-3.5 xs:p-5 sm:p-6 pt-0 sm:pt-0 text-xs sm:text-sm text-gray-700 leading-relaxed">
                <div>{addr.street}</div>
                <div>{addr.city}, {addr.state} {addr.zip}</div>
                <div>{addr.country}</div>
                <div>Phone: {addr.phone}</div>
              </CardContent>
            </Card>
          ))}
        </div>
        <Dialog open={showModal} onOpenChange={setShowModal}>
          <DialogContent className="w-[94vw] max-w-md max-h-[85vh] overflow-y-auto p-4 sm:p-6 bg-white border-3 sm:border-4 border-black rounded-xl sm:rounded-2xl shadow-[6px_6px_0_0_#000]">
            <h2 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">{editId ? 'Edit Address' : 'Add Address'}</h2>
            <div className="space-y-2.5 sm:space-y-3">
              <Input name="name" placeholder="Full Name" value={form.name} onChange={handleInput} className="text-xs sm:text-sm h-9 sm:h-10" />
              <Input name="street" placeholder="Street Address" value={form.street} onChange={handleInput} className="text-xs sm:text-sm h-9 sm:h-10" />
              <Input name="city" placeholder="City" value={form.city} onChange={handleInput} className="text-xs sm:text-sm h-9 sm:h-10" />
              <Input name="state" placeholder="State" value={form.state} onChange={handleInput} className="text-xs sm:text-sm h-9 sm:h-10" />
              <Input name="zip" placeholder="ZIP Code" value={form.zip} onChange={handleInput} className="text-xs sm:text-sm h-9 sm:h-10" />
              <Input name="country" placeholder="Country" value={form.country} onChange={handleInput} className="text-xs sm:text-sm h-9 sm:h-10" />
              <Input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleInput} className="text-xs sm:text-sm h-9 sm:h-10" />
              <Button className="w-full mt-2 bg-[#FFD93D] text-black font-black border-2 border-black shadow-[3px_3px_0_0_#000] text-xs sm:text-sm" onClick={handleSave}>{editId ? 'Update' : 'Save'}</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
