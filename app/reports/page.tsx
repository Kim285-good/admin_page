import AdminLayout from '@/components/Layout/AdminLayout';
import { getCurrentUser } from '@/lib/auth';
import { query } from '@/lib/db';
import { redirect } from 'next/navigation';
import ReportsStats from '@/components/Reports/ReportsStats';

export default async function ReportsPage() {
  const user = await getCurrentUser();
  
  if (!user) {
    redirect('/login');
  }

  // 통계 데이터 조회
  const [appointmentStats, patientStats, aiStats] = await Promise.all([
    // 예약 통계 (최근 30일)
    query(
      `SELECT 
        DATE(appointment_date) as date,
        COUNT(*) as total,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed,
        SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) as cancelled,
        SUM(CASE WHEN status = 'no_show' THEN 1 ELSE 0 END) as noshow
      FROM appointments
      WHERE clinic_id = ? 
        AND appointment_date >= DATE_SUB(NOW(), INTERVAL 30 DAY)
      GROUP BY DATE(appointment_date)
      ORDER BY date DESC`,
      [user.clinic_id]
    ).catch(() => []),
    // 환자 통계
    query(
      `SELECT 
        COUNT(DISTINCT u.id) as total_patients,
        COUNT(DISTINCT CASE WHEN a.appointment_date >= DATE_SUB(NOW(), INTERVAL 30 DAY) THEN u.id END) as new_patients_30d,
        COUNT(DISTINCT CASE WHEN a.appointment_date >= DATE_SUB(NOW(), INTERVAL 90 DAY) THEN u.id END) as active_patients_90d
      FROM users u
      INNER JOIN appointments a ON u.id = a.user_id
      WHERE a.clinic_id = ?`,
      [user.clinic_id]
    ).catch(() => [{ total_patients: 0, new_patients_30d: 0, active_patients_90d: 0 }]),
    // AI 분석 통계
    query(
      `SELECT 
        COUNT(*) as total_analyses,
        SUM(CASE WHEN severity_level = 'normal' OR severity_level = '정상' THEN 1 ELSE 0 END) as normal,
        SUM(CASE WHEN severity_level = 'concern' OR severity_level = '관심' THEN 1 ELSE 0 END) as concern,
        SUM(CASE WHEN severity_level = 'serious' OR severity_level = '심각' THEN 1 ELSE 0 END) as serious
      FROM image_analysis ia
      INNER JOIN appointments a ON ia.user_id = a.user_id
      WHERE a.clinic_id = ?`,
      [user.clinic_id]
    ).catch(() => [{ total_analyses: 0, normal: 0, concern: 0, serious: 0 }]),
  ]);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">리포트 & 통계</h1>
          <p className="mt-1 text-sm text-gray-500">
            병원 운영 현황과 통계를 확인하세요
          </p>
        </div>

        <ReportsStats
          appointmentStats={appointmentStats.map((stat: any) => ({
            ...stat,
            total: Number(stat.total || 0),
            completed: Number(stat.completed || 0),
            cancelled: Number(stat.cancelled || 0),
            noshow: Number(stat.noshow || 0),
          }))}
          patientStats={patientStats[0] ? {
            total_patients: Number(patientStats[0].total_patients || 0),
            new_patients_30d: Number(patientStats[0].new_patients_30d || 0),
            active_patients_90d: Number(patientStats[0].active_patients_90d || 0),
          } : {}}
          aiStats={aiStats[0] ? {
            total_analyses: Number(aiStats[0].total_analyses || 0),
            normal: Number(aiStats[0].normal || 0),
            concern: Number(aiStats[0].concern || 0),
            serious: Number(aiStats[0].serious || 0),
          } : {}}
        />
      </div>
    </AdminLayout>
  );
}

