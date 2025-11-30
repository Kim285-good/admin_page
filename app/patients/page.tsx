import AdminLayout from '@/components/Layout/AdminLayout';
import { getCurrentUser } from '@/lib/auth';
import { query } from '@/lib/db';
import { redirect } from 'next/navigation';
import PatientList from '@/components/Patients/PatientList';

export default async function PatientsPage({
  searchParams,
}: {
  searchParams: { search?: string; page?: string };
}) {
  const user = await getCurrentUser();
  
  if (!user) {
    redirect('/login');
  }

  const search = searchParams.search || '';
  const page = parseInt(searchParams.page || '1');
  const limit = 20;
  const offset = (page - 1) * limit;

  // 환자 목록 조회
  const patientsRaw = await query(
    `SELECT 
      u.id as user_id,
      u.name,
      u.phone,
      u.birth_date as birth,
      u.gender,
      u.health_score as score,
      u.created_at,
      COUNT(DISTINCT a.id) as visit_count,
      MAX(a.appointment_date) as last_visit
    FROM users u
    LEFT JOIN appointments a ON u.id = a.user_id AND a.clinic_id = ?
    WHERE u.name LIKE ? OR u.phone LIKE ?
    GROUP BY u.id
    ORDER BY last_visit DESC, u.created_at DESC
    LIMIT ? OFFSET ?`,
    [
      user.clinic_id,
      `%${search}%`,
      `%${search}%`,
      limit,
      offset,
    ]
  ).catch(() => []);

  // BigInt를 Number로 변환
  const patients = (patientsRaw as any[]).map((p: any) => ({
    ...p,
    visit_count: Number(p.visit_count || 0),
  }));

  // 전체 개수
  const totalResult = await query(
    `SELECT COUNT(DISTINCT u.id) as total
    FROM users u
    WHERE u.name LIKE ? OR u.phone LIKE ?`,
    [`%${search}%`, `%${search}%`]
  ).catch(() => [{ total: 0 }]);

  const total = Number(totalResult[0]?.total || 0);
  const totalPages = Math.ceil(total / limit);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">환자 관리</h1>
          <p className="mt-1 text-sm text-gray-500">
            환자 정보를 조회하고 관리하세요
          </p>
        </div>

        <PatientList
          patients={patients}
          currentPage={page}
          totalPages={totalPages}
          search={search}
        />
      </div>
    </AdminLayout>
  );
}

