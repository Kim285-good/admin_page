# Bloomdent Admin Console

치과 웹 콘솔 (의사·스텝용 관리자 페이지)

## 기능

### 1. 인증/인가 시스템
- JWT 기반 인증
- Role 기반 권한 관리 (원장/의사/스텝)

### 2. 대시보드
- 오늘 예약 현황 한눈에 보기
- 실시간 통계 (예약, 내원, 취소, 노쇼)
- 오늘 진료 스케줄 타임라인
- 대기열 관리

### 3. 예약 & 스케줄 관리
- 캘린더 뷰 (일간/주간/월간)
- 예약 생성/수정/취소
- 체크인/체크아웃 처리
- 진료 상태 관리

### 4. 환자 관리
- 환자 목록 조회 및 검색
- 환자 상세 정보
- 방문 기록
- 진료 기록 (차트)

### 5. 촬영 / AI 분석 결과
- 촬영 이미지 목록
- AI 분석 결과 조회
- 심각도별 분류 (정상/관심/심각)

### 6. 알림 / 메시지 센터
- 문자, 카카오 알림톡, 앱 푸시 발송
- 템플릿 관리
- 발송 기록

### 7. 리포트 & 통계
- 예약 통계
- 환자 통계
- AI 분석 통계
- 내원율, 노쇼율 등

### 8. 설정
- 병원 정보 관리
- 진료 항목 설정
- 직원 계정 관리
- 권한 설정

## 기술 스택

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MariaDB
- **Authentication**: JWT
- **UI Components**: Headless UI, Heroicons

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env` 파일을 생성하고 다음 변수들을 설정하세요:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=bloomdent
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

### 3. 데이터베이스 설정

`scripts/create-admin-tables.sql` 파일을 실행하여 관리자용 테이블을 생성하세요:

```bash
mysql -u root -p bloomdent < scripts/create-admin-tables.sql
```

### 4. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열면 로그인 페이지로 리다이렉트됩니다.

## 데이터베이스 스키마

### 추가된 테이블

- **STAFF**: 의사/스텝 계정 정보
- **CLINIC_SETTINGS**: 병원 설정 (진료 시간, 진료 항목 등)
- **NOTIFICATIONS**: 알림 발송 기록
- **NOTIFICATION_TEMPLATES**: 알림 템플릿
- **VISIT_RECORDS**: 진료 기록 (차트)

기존 테이블 (USERS, APPOINTMENTS, CLINICS, TEETH_PHOTOS, RESULT 등)은 ERD에 정의된 대로 사용됩니다.

## 초기 계정 생성

관리자 계정을 생성하려면 데이터베이스에 직접 INSERT하거나 별도의 스크립트를 사용하세요:

```sql
INSERT INTO STAFF (clinic_id, email, password, name, role, is_active)
VALUES (
  1,  -- clinic_id
  'admin@example.com',
  '$2a$10$...',  -- bcrypt 해시된 비밀번호
  '관리자',
  'owner',
  TRUE
);
```

비밀번호는 `bcryptjs`로 해싱해야 합니다.

## 프로젝트 구조

```
Bloomdent_admin/
├── app/
│   ├── api/              # API 라우트
│   ├── dashboard/        # 대시보드
│   ├── appointments/     # 예약 관리
│   ├── patients/          # 환자 관리
│   ├── photos/           # 촬영/AI 분석
│   ├── notifications/    # 알림 센터
│   ├── reports/          # 리포트 & 통계
│   ├── settings/         # 설정
│   └── login/            # 로그인
├── components/           # React 컴포넌트
├── lib/                  # 유틸리티 함수
├── scripts/              # 스크립트
└── middleware.ts         # 인증 미들웨어
```

## 라이선스

MIT
