import { NextRequest, NextResponse } from 'next/server';
import { Database } from '@/lib/database';
import { Auth } from '@/lib/auth';

export async function GET(req: NextRequest, { params }: { params: { orderId: string } }) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const token = authHeader.replace('Bearer ', '');
  const user = await Auth.getUserFromToken(token);
  if (!user) {
    return NextResponse.json({ error: 'Invalid or expired token' }, { status: 401 });
  }
  const { orderId } = params;
  const order = await Database.getOrderById(orderId);
  if (!order || order.userId !== user.id) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 });
  }
  return NextResponse.json({ order });
} 