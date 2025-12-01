import AdminLayout from '@/components/Layout/AdminLayout';

export default function Home() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">대시보드</h1>
          <p className="mt-1 text-sm text-gray-500">
            환영합니다
          </p>
        </div>
        <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
          <div className="text-center py-12 text-gray-500">
            새로운 페이지를 시작하세요
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

