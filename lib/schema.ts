/**
 * 데이터베이스 스키마 정의
 * 관리자 콘솔에 필요한 추가 테이블들
 */

export interface Staff {
  staff_id: number;
  clinic_id: number;
  email: string;
  password: string;
  name: string;
  role: 'owner' | 'doctor' | 'staff';
  phone?: string;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface ClinicSettings {
  clinic_id: number;
  business_hours: {
    [key: string]: { open: string; close: string; closed: boolean };
  };
  lunch_break?: { start: string; end: string };
  appointment_duration: number; // 분 단위
  treatment_items: TreatmentItem[];
  chairs: Chair[];
  created_at: Date;
  updated_at: Date;
}

export interface TreatmentItem {
  id: string;
  name: string;
  duration: number; // 분 단위
  default_price?: number;
  category?: string;
}

export interface Chair {
  id: string;
  name: string;
  is_active: boolean;
}

export interface Appointment {
  appoinment_id: number;
  user_id: number;
  clinic_id: number;
  self_id?: number;
  staff_id?: number; // 담당 의사/스텝
  chair_id?: string; // 진료실(체어)
  status: '예약확정' | '취소' | '방문완료' | '진료중' | '노쇼';
  reserve_date: Date;
  treatment_type?: string; // 진료 항목
  notes?: string;
  created_at: Date;
  updated_at?: Date;
}

export interface User {
  user_id: number;
  email: string;
  phone: string;
  birth: Date;
  password: string;
  name: string;
  gender: 'M' | 'F' | 'OTHER';
  score?: number;
  created_at: Date;
  updated_at: Date;
}

export interface Clinic {
  clinic_id: number;
  name: string;
  phone: string;
  address: string;
  let: number; // 위도
  lon: number; // 경도
  coal: boolean; // 제휴 여부
}

export interface TeethPhoto {
  photo_id: number;
  user_id: number;
  file_path: string;
  created_at: Date;
}

export interface Result {
  result_id: number;
  photo_id: number;
  user_id: number;
  ran_at: Date;
  latency_ms: number;
  results: any; // JSON
  summary: string;
  severity: '정상' | '관심' | '심각';
}

export interface SelfCheck {
  self_id: number;
  user_id: number;
  content: any; // JSON
  created_at: Date;
}



