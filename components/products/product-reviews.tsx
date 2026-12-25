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
    <div className="bg-white border-3 sm:border-4 border-black rounded-xl p-3.5 xs:p-5 sm:p-6 shadow-[4px_4px_0_0_#000] sm:shadow-[8px_8px_0_0_#000]">
      <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Customer Reviews</h2>
      {reviews.length === 0 && <div className="text-muted-foreground text-xs sm:text-sm mb-4">No reviews yet.</div>}
      <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
        {reviews.map((r) => (
          <div key={r.id} className="border-b pb-3 sm:pb-4 mb-3 sm:mb-4">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1">
              <span className="font-bold text-xs sm:text-sm">{r.userName}</span>
              <span className="text-[10px] sm:text-xs text-gray-500">{new Date(r.date).toLocaleDateString()}</span>
              <span className="text-yellow-500 text-xs sm:text-sm">{'★'.repeat(Number(r.rating))}</span>
            </div>
            <div className="font-semibold text-xs sm:text-sm">{r.title}</div>
            <div className="text-gray-700 text-xs sm:text-sm mt-0.5 leading-relaxed">{r.content}</div>
          </div>
        ))}
      </div>
      <h3 className="text-lg sm:text-xl font-bold mb-2">Write a Review</h3>
      {user ? (
        hasReviewed ? (
          <div className="text-green-700 text-xs sm:text-sm mb-2">You have already reviewed this product.</div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block mb-1 text-xs sm:text-sm font-medium">Rating</label>
              <select name="rating" value={form.rating} onChange={handleChange} className="border rounded px-2 py-1 text-xs sm:text-sm">
                {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} Star{n > 1 && 's'}</option>)}
              </select>
            </div>
            <Input name="title" placeholder="Title" value={form.title} onChange={handleChange} className="text-xs sm:text-sm" />
            <Input name="content" placeholder="Your review" value={form.content} onChange={handleChange} className="text-xs sm:text-sm" />
            {error && <div className="text-red-600 text-xs sm:text-sm">{error}</div>}
            {success && <div className="text-green-600 text-xs sm:text-sm">Review submitted!</div>}
            <Button type="submit" className="text-xs sm:text-sm py-2">Submit Review</Button>
          </form>
        )
      ) : (
        <div className="text-blue-700 text-xs sm:text-sm">Please <a href="/login" className="underline font-bold">log in</a> to write a review.</div>
      )}
    </div>
  );
}
