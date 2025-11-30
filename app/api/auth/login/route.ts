import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { verifyPassword, generateToken } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: '이메일과 비밀번호를 입력해주세요.' },
        { status: 400 }
      );
    }

    // 사용자 조회
    const staff = await query(
      `SELECT staff_id, clinic_id, email, password, name, role, is_active 
       FROM STAFF 
       WHERE email = ? AND is_active = TRUE`,
      [email]
    );

    if (!staff || staff.length === 0) {
      return NextResponse.json(
        { error: '이메일 또는 비밀번호가 올바르지 않습니다.' },
        { status: 401 }
      );
    }

    const staffData = staff[0];

    // 비밀번호 검증
    const isValid = await verifyPassword(password, staffData.password);
    if (!isValid) {
      return NextResponse.json(
        { error: '이메일 또는 비밀번호가 올바르지 않습니다.' },
        { status: 401 }
      );
    }

    // JWT 토큰 생성
    const token = generateToken({
      staff_id: staffData.staff_id,
      clinic_id: staffData.clinic_id,
      email: staffData.email,
      name: staffData.name,
      role: staffData.role,
    });

    // 쿠키에 토큰 설정
    const response = NextResponse.json({
      success: true,
      user: {
        staff_id: staffData.staff_id,
        clinic_id: staffData.clinic_id,
        email: staffData.email,
        name: staffData.name,
        role: staffData.role,
      },
    });

    response.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7일
    });

    return response;
  } catch (error: any) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: '로그인 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}

