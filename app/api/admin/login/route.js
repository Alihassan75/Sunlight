import { NextResponse } from 'next/server';
export async function POST(req) {
  const { password } = await req.json();
  if (!process.env.ADMIN_TOKEN || !process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD)
    return NextResponse.json({ error: 'Incorrect password' }, { status: 401 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set('sunlight_admin', process.env.ADMIN_TOKEN, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/', maxAge: 60 * 60 * 12 });
  return res;
}
