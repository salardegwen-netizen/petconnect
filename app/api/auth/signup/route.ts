import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';

export async function POST(request: Request) {
  try {
    const { email, password, fullName } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    // Use admin client to create user and automatically confirm email
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        full_name: fullName,
      }
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: error.status || 500 });
    }

    return NextResponse.json({
      message: 'Account created successfully',
      user: data.user
    }, { status: 201 });

  } catch (error: any) {
    console.error('Signup API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
