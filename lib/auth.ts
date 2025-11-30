/**
 * 인증/인가 관련 유틸리티
 */

import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const JWT_EXPIRES_IN = '7d';

export interface AuthUser {
  staff_id: number;
  clinic_id: number;
  email: string;
  name: string;
  role: 'owner' | 'doctor' | 'staff';
}

export interface JWTPayload extends AuthUser {
  iat: number;
  exp: number;
}

/**
 * 비밀번호 해싱
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

/**
 * 비밀번호 검증
 */
export async function verifyPassword(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

/**
 * JWT 토큰 생성
 */
export function generateToken(user: AuthUser): string {
  return jwt.sign(user, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
}

/**
 * JWT 토큰 검증
 */
export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch (error) {
    return null;
  }
}

/**
 * 쿠키에서 인증 토큰 가져오기
 */
export async function getAuthToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get('auth_token')?.value || null;
}

/**
 * 현재 로그인한 사용자 정보 가져오기
 * 자동 로그인: 삼성디지털치과의원 (clinic_id: 2328)
 */
export async function getCurrentUser(): Promise<AuthUser | null> {
  // 자동 로그인: 특정 치과로 자동 설정
  return {
    staff_id: 1,
    clinic_id: 2328,
    email: 'admin@samsungdental.com',
    name: '관리자',
    role: 'owner' as const,
  };
}

/**
 * 권한 확인
 */
export function hasPermission(
  userRole: 'owner' | 'doctor' | 'staff',
  requiredRole: 'owner' | 'doctor' | 'staff'
): boolean {
  const roleHierarchy = {
    owner: 3,
    doctor: 2,
    staff: 1,
  };
  
  return roleHierarchy[userRole] >= roleHierarchy[requiredRole];
}

/**
 * 쿠키에 인증 토큰 설정
 */
export async function setAuthToken(token: string) {
  const cookieStore = await cookies();
  cookieStore.set('auth_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7일
  });
}

/**
 * 인증 토큰 삭제 (로그아웃)
 */
export async function removeAuthToken() {
  const cookieStore = await cookies();
  cookieStore.delete('auth_token');
}

