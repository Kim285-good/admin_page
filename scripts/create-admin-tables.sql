-- 관리자 콘솔을 위한 추가 테이블 생성 스크립트

-- STAFF 테이블 (의사, 스텝 계정)
CREATE TABLE IF NOT EXISTS STAFF (
  staff_id INT AUTO_INCREMENT PRIMARY KEY,
  clinic_id INT NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(50) NOT NULL,
  role ENUM('owner', 'doctor', 'staff') NOT NULL DEFAULT 'staff',
  phone VARCHAR(50),
  is_active BOOLEAN DEFAULT TRUE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (clinic_id) REFERENCES CLINICS(clinic_id) ON DELETE CASCADE,
  INDEX idx_clinic_id (clinic_id),
  INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- CLINIC_SETTINGS 테이블 (병원 설정)
CREATE TABLE IF NOT EXISTS CLINIC_SETTINGS (
  clinic_id INT PRIMARY KEY,
  business_hours JSON,
  lunch_break JSON,
  appointment_duration INT DEFAULT 30 COMMENT '기본 예약 소요시간(분)',
  treatment_items JSON COMMENT '진료 항목 목록',
  chairs JSON COMMENT '진료실(체어) 목록',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (clinic_id) REFERENCES CLINICS(clinic_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- APPOINTMENTS 테이블에 컬럼 추가 (이미 존재한다면 ALTER)
ALTER TABLE APPOINTMENTS 
  ADD COLUMN IF NOT EXISTS staff_id INT COMMENT '담당 의사/스텝',
  ADD COLUMN IF NOT EXISTS chair_id VARCHAR(50) COMMENT '진료실(체어) ID',
  ADD COLUMN IF NOT EXISTS treatment_type VARCHAR(100) COMMENT '진료 항목',
  ADD COLUMN IF NOT EXISTS notes TEXT COMMENT '메모',
  ADD COLUMN IF NOT EXISTS updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  MODIFY COLUMN status ENUM('예약확정', '취소', '방문완료', '진료중', '노쇼') DEFAULT '예약확정';

-- APPOINTMENTS 테이블에 외래키 추가
ALTER TABLE APPOINTMENTS
  ADD CONSTRAINT fk_appointment_staff FOREIGN KEY (staff_id) REFERENCES STAFF(staff_id) ON DELETE SET NULL,
  ADD INDEX idx_staff_id (staff_id),
  ADD INDEX idx_chair_id (chair_id),
  ADD INDEX idx_reserve_date (reserve_date),
  ADD INDEX idx_status (status);

-- NOTIFICATIONS 테이블 (알림 발송 기록)
CREATE TABLE IF NOT EXISTS NOTIFICATIONS (
  notification_id INT AUTO_INCREMENT PRIMARY KEY,
  clinic_id INT NOT NULL,
  user_id INT,
  appointment_id INT,
  type ENUM('reminder', 'noshow', 'checkup', 'custom') NOT NULL,
  channel ENUM('sms', 'kakao', 'push', 'email') NOT NULL,
  title VARCHAR(255),
  content TEXT NOT NULL,
  status ENUM('pending', 'sent', 'failed') DEFAULT 'pending',
  sent_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (clinic_id) REFERENCES CLINICS(clinic_id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES USERS(user_id) ON DELETE CASCADE,
  FOREIGN KEY (appointment_id) REFERENCES APPOINTMENTS(appoinment_id) ON DELETE SET NULL,
  INDEX idx_clinic_id (clinic_id),
  INDEX idx_user_id (user_id),
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- NOTIFICATION_TEMPLATES 테이블 (알림 템플릿)
CREATE TABLE IF NOT EXISTS NOTIFICATION_TEMPLATES (
  template_id INT AUTO_INCREMENT PRIMARY KEY,
  clinic_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  type ENUM('reminder', 'noshow', 'checkup', 'custom') NOT NULL,
  channel ENUM('sms', 'kakao', 'push', 'email') NOT NULL,
  title VARCHAR(255),
  content TEXT NOT NULL,
  variables JSON COMMENT '템플릿 변수 목록',
  is_active BOOLEAN DEFAULT TRUE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (clinic_id) REFERENCES CLINICS(clinic_id) ON DELETE CASCADE,
  INDEX idx_clinic_id (clinic_id),
  INDEX idx_type (type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- VISIT_RECORDS 테이블 (진료 기록)
CREATE TABLE IF NOT EXISTS VISIT_RECORDS (
  record_id INT AUTO_INCREMENT PRIMARY KEY,
  appointment_id INT NOT NULL,
  user_id INT NOT NULL,
  clinic_id INT NOT NULL,
  staff_id INT NOT NULL COMMENT '진료 담당자',
  treatment_type VARCHAR(100),
  diagnosis TEXT,
  treatment_content TEXT,
  notes TEXT,
  attachments JSON COMMENT '첨부 파일 경로 목록',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (appointment_id) REFERENCES APPOINTMENTS(appoinment_id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES USERS(user_id) ON DELETE CASCADE,
  FOREIGN KEY (clinic_id) REFERENCES CLINICS(clinic_id) ON DELETE CASCADE,
  FOREIGN KEY (staff_id) REFERENCES STAFF(staff_id) ON DELETE RESTRICT,
  INDEX idx_appointment_id (appointment_id),
  INDEX idx_user_id (user_id),
  INDEX idx_clinic_id (clinic_id),
  INDEX idx_staff_id (staff_id),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

