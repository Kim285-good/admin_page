import AdminLayout from '@/components/Layout/AdminLayout';
import { getCurrentUser } from '@/lib/auth';
import { query } from '@/lib/db';
import { redirect } from 'next/navigation';
import PhotoList from '@/components/Photos/PhotoList';

export default async function PhotosPage({
  searchParams,
}: {
  searchParams: { patient?: string; date?: string; page?: string };
}) {
  const user = await getCurrentUser();
  
  if (!user) {
    redirect('/login');
  }

  const patientId = searchParams.patient ? parseInt(searchParams.patient) : null;
  const date = searchParams.date || '';
  const page = parseInt(searchParams.page || '1');
  const limit = 20;
  const offset = (page - 1) * limit;

  // 촬영 목록 조회
  let photos;
  let totalResult;

  if (patientId) {
    photos = await query(
      `SELECT 
        di.id as photo_id,
        di.user_id,
        di.image_path as file_path,
        di.created_at,
        u.name as user_name,
        ia.id as result_id,
        ia.analysis_summary as summary,
        ia.severity_level as severity,
        ia.created_at as ran_at
      FROM dental_images di
      INNER JOIN users u ON di.user_id = u.id
      INNER JOIN appointments a ON u.id = a.user_id AND a.clinic_id = ?
      LEFT JOIN image_analysis ia ON di.id = ia.image_id
      WHERE di.user_id = ?
      ORDER BY di.created_at DESC
      LIMIT ? OFFSET ?`,
      [user.clinic_id, patientId, limit, offset]
    ).catch(() => []);

    totalResult = await query(
      `SELECT COUNT(*) as total
      FROM dental_images di
      INNER JOIN appointments a ON di.user_id = a.user_id AND a.clinic_id = ?
      WHERE di.user_id = ?`,
      [user.clinic_id, patientId]
    ).catch(() => [{ total: 0 }]);
  } else {
    photos = await query(
      `SELECT 
        di.id as photo_id,
        di.user_id,
        di.image_path as file_path,
        di.created_at,
        u.name as user_name,
        ia.id as result_id,
        ia.analysis_summary as summary,
        ia.severity_level as severity,
        ia.created_at as ran_at
      FROM dental_images di
      INNER JOIN users u ON di.user_id = u.id
      INNER JOIN appointments a ON u.id = a.user_id AND a.clinic_id = ?
      LEFT JOIN image_analysis ia ON di.id = ia.image_id
      ORDER BY di.created_at DESC
      LIMIT ? OFFSET ?`,
      [user.clinic_id, limit, offset]
    ).catch(() => []);

    totalResult = await query(
      `SELECT COUNT(*) as total
      FROM dental_images di
      INNER JOIN appointments a ON di.user_id = a.user_id AND a.clinic_id = ?`,
      [user.clinic_id]
    ).catch(() => [{ total: 0 }]);
  }

  const total = Number(totalResult[0]?.total || 0);
  const totalPages = Math.ceil(total / limit);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">촬영 / AI 분석 결과</h1>
          <p className="mt-1 text-sm text-gray-500">
            환자의 치아 촬영 이미지와 AI 분석 결과를 확인하세요
          </p>
        </div>

        <PhotoList
          photos={photos}
          currentPage={page}
          totalPages={totalPages}
          patientId={patientId}
        />
      </div>
    </AdminLayout>
  );
}

