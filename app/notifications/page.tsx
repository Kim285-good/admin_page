import AdminLayout from '@/components/Layout/AdminLayout';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function NotificationsPage() {
  const user = await getCurrentUser();
  
  if (!user) {
    redirect('/login');
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">알림 / 메시지 센터</h1>
          <p className="mt-1 text-sm text-gray-500">
            환자에게 문자, 카카오 알림톡, 앱 푸시를 발송하세요
          </p>
        </div>

        <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
          <div className="text-center py-12 text-gray-500">
            알림 센터 기능은 곧 제공될 예정입니다.
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}



