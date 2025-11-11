import { NextRequest, NextResponse } from 'next/server';
import { Database } from '@/lib/database';
import { Auth } from '@/lib/auth';

// GET: List all orders for the current user
export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const token = authHeader.replace('Bearer ', '');
  const user = await Auth.getUserFromToken(token);
  if (!user) {
    return NextResponse.json({ error: 'Invalid or expired token' }, { status: 401 });
  }
  const orders = await Database.getOrdersByUserId(user.id);
  return NextResponse.json({ orders });
}

// POST: Create a new order for the current user
export async function POST(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const token = authHeader.replace('Bearer ', '');
  const user = await Auth.getUserFromToken(token);
  if (!user) {
    return NextResponse.json({ error: 'Invalid or expired token' }, { status: 401 });
  }
  const body = await req.json();
  // Validate required fields (items, subtotal, shipping, tax, total, addresses)
  const { items, subtotal, shipping, tax, total, shippingAddress, billingAddress, notes } = body;
  if (!items || !Array.isArray(items) || items.length === 0 || !subtotal || !shipping || !tax || !total || !shippingAddress || !billingAddress) {
    return NextResponse.json({ error: 'Missing required order fields' }, { status: 400 });
  }
  const order = await Database.createOrder({
    userId: user.id,
    items,
    subtotal,
    shipping,
    tax,
    total,
    status: 'pending',
    paymentStatus: 'pending',
    shippingAddress,
    billingAddress,
    notes,
  });
  return NextResponse.json({ order }, { status: 201 });
} 