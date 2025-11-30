import mariadb from 'mariadb';

// MariaDB 연결 풀 생성
const pool = mariadb.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'bloomdent',
  connectionLimit: 5,
});

// 데이터베이스 연결 함수
export async function getConnection() {
  return await pool.getConnection();
}

// 쿼리 실행 함수
export async function query(sql: string, params?: any[]) {
  const conn = await getConnection();
  try {
    const result = await conn.query(sql, params);
    return result;
  } finally {
    conn.release();
  }
}

// 연결 풀 종료 함수
export async function closePool() {
  await pool.end();
}

export default pool;

