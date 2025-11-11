import { NextResponse } from 'next/server';
import { Auth } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const { email, password, name } = await request.json();

    // Validate input
    if (!email || !password || !name) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }
    if (!Auth.isValidEmail(email)) {
      return NextResponse.json({ error: 'Invalid email format.' }, { status: 400 });
    }
    const pwCheck = Auth.validatePassword(password);
    if (!pwCheck.isValid) {
      return NextResponse.json({ error: pwCheck.error }, { status: 400 });
    }

    // Register user
    const result = await Auth.register(email, password, name);
    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({ user: result.user, token: result.token });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Registration failed.' }, { status: 500 });
  }
} 