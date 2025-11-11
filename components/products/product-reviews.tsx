"use client";

import { useState, useEffect } from 'react';
import { useAuth } from '@/components/providers/auth-provider';
import { saveReview, getReviewsForProduct } from '@/lib/data-service';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface ProductReviewsProps {
  productId: string;
}

export default function ProductReviews({ productId }: ProductReviewsProps) {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<any[]>([]);
  const [form, setForm] = useState({ rating: 5, title: '', content: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    setReviews(getReviewsForProduct(productId));
  }, [productId]);

  const hasReviewed = user && reviews.some(r => r.userId === user.id);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!user) {
      setError('You must be logged in to submit a review.');
      return;
    }
    if (hasReviewed) {
      setError('You have already reviewed this product.');
      return;
    }
    const review = {
      ...form,
      id: Date.now().toString(),
      userId: user.id,
      userName: user.name || user.email,
      date: new Date().toISOString(),
      helpful: 0,
      verified: true
    };
    saveReview(productId, review);
    setReviews(getReviewsForProduct(productId));
    setForm({ rating: 5, title: '', content: '' });
    setError('');
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
  };

  return (
    <div className="bg-white border-4 border-black rounded-xl p-6">
      <h2 className="text-2xl font-bold mb-4">Customer Reviews</h2>
      {reviews.length === 0 && <div className="text-muted-foreground mb-4">No reviews yet.</div>}
      <div className="space-y-6 mb-8">
        {reviews.map((r) => (
          <div key={r.id} className="border-b pb-4 mb-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-bold">{r.userName}</span>
              <span className="text-xs text-gray-500">{new Date(r.date).toLocaleDateString()}</span>
              <span className="ml-2 text-yellow-500">{'★'.repeat(Number(r.rating))}</span>
            </div>
            <div className="font-semibold">{r.title}</div>
            <div className="text-gray-700">{r.content}</div>
          </div>
        ))}
      </div>
      <h3 className="text-xl font-bold mb-2">Write a Review</h3>
      {user ? (
        hasReviewed ? (
          <div className="text-green-700 mb-2">You have already reviewed this product.</div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block mb-1 font-medium">Rating</label>
              <select name="rating" value={form.rating} onChange={handleChange} className="border rounded px-2 py-1">
                {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} Star{n > 1 && 's'}</option>)}
              </select>
            </div>
            <Input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
            <Input name="content" placeholder="Your review" value={form.content} onChange={handleChange} />
            {error && <div className="text-red-600 text-sm">{error}</div>}
            {success && <div className="text-green-600 text-sm">Review submitted!</div>}
            <Button type="submit">Submit Review</Button>
          </form>
        )
      ) : (
        <div className="text-blue-700">Please <a href="/login" className="underline">log in</a> to write a review.</div>
      )}
    </div>
  );
} 