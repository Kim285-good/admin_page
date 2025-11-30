import AdminLayout from '@/components/Layout/AdminLayout';
import { getCurrentUser } from '@/lib/auth';
import { query } from '@/lib/db';
import { redirect } from 'next/navigation';
import DashboardStats from '@/components/Dashboard/DashboardStats';
import TodaySchedule from '@/components/Dashboard/TodaySchedule';
import WaitingList from '@/components/Dashboard/WaitingList';

export default async function DashboardPage() {
  const user = await getCurrentUser();
  
  if (!user) {
    redirect('/login');
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  // 오늘 예약 통계
  const [appointments, stats] = await Promise.all([
    query(
      `SELECT 
        a.id as appoinment_id,
        a.appointment_date as reserve_date,
        a.status,
        a.symptoms as treatment_type,
        u.name as user_name,
        u.phone,
        u.birth_date as birth,
        NULL as staff_name
      FROM appointments a
      LEFT JOIN users u ON a.user_id = u.id
      WHERE a.clinic_id = ? 
        AND a.appointment_date >= ? 
        AND a.appointment_date < ?
      ORDER BY a.appointment_date ASC`,
      [user.clinic_id, today, tomorrow]
    ).catch(() => []),
    query(
      `SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed,
        SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) as cancelled,
        SUM(CASE WHEN status = 'no_show' THEN 1 ELSE 0 END) as noshow,
        SUM(CASE WHEN status = 'in_progress' THEN 1 ELSE 0 END) as in_progress
      FROM appointments
      WHERE clinic_id = ? 
        AND appointment_date >= ? 
        AND appointment_date < ?`,
      [user.clinic_id, today, tomorrow]
    ).catch(() => [{ total: 0, completed: 0, cancelled: 0, noshow: 0, in_progress: 0 }]),
  ]);

  // 오늘 촬영 및 AI 분석 통계
  const [photoStats, resultStats] = await Promise.all([
    query(
      `SELECT COUNT(*) as count
      FROM dental_images di
      INNER JOIN appointments a ON di.user_id = a.user_id
      WHERE a.clinic_id = ? 
        AND DATE(di.created_at) = DATE(?)
      `,
      [user.clinic_id, today]
    ).catch(() => [{ count: 0 }]),
    query(
      `SELECT COUNT(*) as count
      FROM image_analysis ia
      INNER JOIN appointments a ON ia.user_id = a.user_id
      WHERE a.clinic_id = ? 
        AND DATE(ia.created_at) = DATE(?)
      `,
      [user.clinic_id, today]
    ).catch(() => [{ count: 0 }]),
  ]);

  const statsData = stats[0] ? {
    total: Number(stats[0].total || 0),
    completed: Number(stats[0].completed || 0),
    cancelled: Number(stats[0].cancelled || 0),
    noshow: Number(stats[0].noshow || 0),
    in_progress: Number(stats[0].in_progress || 0),
  } : {
    total: 0,
    completed: 0,
    cancelled: 0,
    noshow: 0,
    in_progress: 0,
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">대시보드</h1>
          <p className="mt-1 text-sm text-gray-500">
            {new Date().toLocaleDateString('ko-KR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              weekday: 'long',
            })}
          </p>
        </div>

        <DashboardStats
          total={statsData.total}
          completed={statsData.completed}
          cancelled={statsData.cancelled}
          noshow={statsData.noshow}
          inProgress={statsData.in_progress}
          photosToday={Number(photoStats[0]?.count || 0)}
          aiResultsToday={Number(resultStats[0]?.count || 0)}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TodaySchedule appointments={appointments} />
          </div>
          <div>
            <WaitingList appointments={appointments} />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

