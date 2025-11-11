"use client";

import { useState, useEffect } from 'react';
import { getAddresses, saveAddress, updateAddress, deleteAddress } from '@/lib/data-service';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/components/providers/auth-provider';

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
      <div className="min-h-screen flex items-center justify-center flex-col">
        <div className="mb-4 text-lg">Please log in to view your addresses.</div>
        <a href="/login" className="text-blue-600 underline">Go to Login</a>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-playfair font-bold mb-6">Your Addresses</h1>
        <Button className="mb-6" onClick={() => { setShowModal(true); setEditId(null); setForm({ name: '', street: '', city: '', state: '', zip: '', country: '', phone: '' }); }}>
          Add New Address
        </Button>
        <div className="space-y-6">
          {addresses.length === 0 && <div className="text-muted-foreground">No addresses saved yet.</div>}
          {addresses.map(addr => (
            <Card key={addr.id}>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>{addr.name}</CardTitle>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(addr)}>Edit</Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(addr.id)}>Delete</Button>
                </div>
              </CardHeader>
              <CardContent>
                <div>{addr.street}</div>
                <div>{addr.city}, {addr.state} {addr.zip}</div>
                <div>{addr.country}</div>
                <div>Phone: {addr.phone}</div>
              </CardContent>
            </Card>
          ))}
        </div>
        <Dialog open={showModal} onOpenChange={setShowModal}>
          <DialogContent className="max-w-md">
            <h2 className="text-xl font-bold mb-4">{editId ? 'Edit Address' : 'Add Address'}</h2>
            <div className="space-y-3">
              <Input name="name" placeholder="Full Name" value={form.name} onChange={handleInput} />
              <Input name="street" placeholder="Street Address" value={form.street} onChange={handleInput} />
              <Input name="city" placeholder="City" value={form.city} onChange={handleInput} />
              <Input name="state" placeholder="State" value={form.state} onChange={handleInput} />
              <Input name="zip" placeholder="ZIP Code" value={form.zip} onChange={handleInput} />
              <Input name="country" placeholder="Country" value={form.country} onChange={handleInput} />
              <Input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleInput} />
              <Button className="w-full mt-2" onClick={handleSave}>{editId ? 'Update' : 'Save'}</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
} 