import AdminLayout from '@/components/Layout/AdminLayout';
import { getCurrentUser } from '@/lib/auth';
import { query } from '@/lib/db';
import { redirect } from 'next/navigation';
import AppointmentCalendar from '@/components/Appointments/AppointmentCalendar';

export default async function AppointmentsPage() {
  const user = await getCurrentUser();
  
  if (!user) {
    redirect('/login');
  }

  // 이번 주 예약 데이터 가져오기
  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay()); // 일요일
  weekStart.setHours(0, 0, 0, 0);
  
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 7);

  const appointments = await query(
    `SELECT 
      a.id as appoinment_id,
      a.appointment_date as reserve_date,
      a.status,
      a.symptoms as treatment_type,
      NULL as chair_id,
      u.id as user_id,
      u.name as user_name,
      u.phone,
      u.birth_date as birth,
      NULL as staff_id,
      NULL as staff_name
    FROM appointments a
    LEFT JOIN users u ON a.user_id = u.id
    WHERE a.clinic_id = ? 
      AND a.appointment_date >= ? 
      AND a.appointment_date < ?
    ORDER BY a.appointment_date ASC`,
    [user.clinic_id, weekStart, weekEnd]
  ).catch(() => []);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">예약 & 스케줄 관리</h1>
          <p className="mt-1 text-sm text-gray-500">
            예약을 생성, 수정, 취소하고 스케줄을 관리하세요
          </p>
        </div>

        <AppointmentCalendar appointments={appointments} />
      </div>
    </AdminLayout>
  );
}

