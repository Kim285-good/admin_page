/**
 * 실제 데이터베이스 스키마 확인 스크립트
 */

import { config } from 'dotenv';
import { query, closePool } from '../lib/db';

config();

async function checkSchema() {
  try {
    console.log('🔍 데이터베이스 스키마 확인 중...\n');

    // appointments 테이블 구조 확인
    console.log('📋 appointments 테이블 구조:');
    const appointmentsColumns = await query('DESCRIBE appointments');
    console.table(appointmentsColumns);

    // users 테이블 구조 확인
    console.log('\n📋 users 테이블 구조:');
    const usersColumns = await query('DESCRIBE users');
    console.table(usersColumns);

    // dental_clinics 테이블 구조 확인
    console.log('\n📋 dental_clinics 테이블 구조:');
    const clinicsColumns = await query('DESCRIBE dental_clinics');
    console.table(clinicsColumns);

    // dental_images 테이블 구조 확인
    console.log('\n📋 dental_images 테이블 구조:');
    const imagesColumns = await query('DESCRIBE dental_images');
    console.table(imagesColumns);

    // image_analysis 테이블 구조 확인
    console.log('\n📋 image_analysis 테이블 구조:');
    const analysisColumns = await query('DESCRIBE image_analysis');
    console.table(analysisColumns);

  } catch (error: any) {
    console.error('❌ 오류 발생:', error.message);
  } finally {
    await closePool();
  }
}

checkSchema();



