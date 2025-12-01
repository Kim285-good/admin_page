import mariadb from 'mariadb';
import { cache } from 'react';

// 환경 변수 확인 및 기본값 설정
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'bloomdent',
};

// 환경 변수 로드 확인 (개발 환경에서만 경고)
if (process.env.NODE_ENV !== 'production' && !process.env.DB_PASSWORD) {
  console.warn('⚠️  DB_PASSWORD가 설정되지 않았습니다. .env.local 파일을 확인하세요.');
}

// MariaDB 연결 풀 생성
const pool = mariadb.createPool({
  ...dbConfig,
  connectionLimit: 20,
  acquireTimeout: 10000, // 10초 (연결 실패 시 빠른 실패)
  idleTimeout: 600000, // 10분
  multipleStatements: false,
  connectTimeout: 5000, // 연결 타임아웃 5초
});

// 데이터베이스 연결 함수
export async function getConnection() {
  return await pool.getConnection();
}

// 쿼리 실행 함수 (성능 최적화)
export async function query(sql: string, params?: any[]) {
  const startTime = Date.now();
  const conn = await getConnection();
  try {
    const result = await conn.query(sql, params);
    const duration = Date.now() - startTime;
    // 느린 쿼리 로깅 (1초 이상)
    if (duration > 1000) {
      console.warn(`Slow query (${duration}ms):`, sql.substring(0, 100));
    }
    return result;
  } catch (error) {
    console.error('Database query error:', error);
    // 접근 거부 에러 시 친화적인 메시지
    if (error && typeof error === 'object' && 'code' in error) {
      if (error.code === 'ER_ACCESS_DENIED_ERROR') {
        console.error('💡 데이터베이스 접근이 거부되었습니다. .env.local 파일의 DB_PASSWORD를 확인하세요.');
      }
    }
    throw error;
  } finally {
    conn.release();
  }
}

// 병원 이름 조회 캐싱 (요청 내에서 중복 호출 방지)
export const getClinicName = cache(async (clinicId: number): Promise<string> => {
  try {
    const clinic = await query(
      'SELECT name FROM dental_clinics WHERE id = ?',
      [clinicId]
    );
    if (clinic && Array.isArray(clinic) && clinic.length > 0) {
      return clinic[0].name || '삼성디지털치과의원';
    }
    return '삼성디지털치과의원';
  } catch (error) {
    console.error('Failed to fetch clinic name:', error);
    return '삼성디지털치과의원';
  }
});

// 연결 풀 종료 함수
export async function closePool() {
  await pool.end();
}

export default pool;

