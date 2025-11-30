import { NextResponse } from 'next/server';
import { removeAuthToken } from '@/lib/auth';

export async function POST() {
  await removeAuthToken();
  
  const response = NextResponse.json({ success: true });
  response.cookies.delete('auth_token');
  
  return response;
}



