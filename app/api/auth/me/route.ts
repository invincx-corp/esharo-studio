import { NextResponse } from 'next/server';
import { Auth } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Missing or invalid authorization header.' }, { status: 401 });
    }
    const token = authHeader.replace('Bearer ', '').trim();
    const user = await Auth.getUserFromToken(token);
    if (!user) {
      return NextResponse.json({ error: 'Invalid or expired token.' }, { status: 401 });
    }
    const { password, ...userWithoutPassword } = user;
    return NextResponse.json({ user: userWithoutPassword });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to get user.' }, { status: 500 });
  }
} 