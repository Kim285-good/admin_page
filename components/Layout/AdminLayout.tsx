import { ReactNode } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { getCurrentUser } from '@/lib/auth';
import { query } from '@/lib/db';

interface AdminLayoutProps {
  children: ReactNode;
}

export default async function AdminLayout({ children }: AdminLayoutProps) {
  const user = await getCurrentUser();
  
  let clinicName = '삼성디지털치과의원';
  if (user) {
    try {
      const clinic = await query(
        'SELECT name FROM dental_clinics WHERE id = ?',
        [user.clinic_id]
      ).catch(() => null);
      if (clinic && clinic.length > 0) {
        clinicName = clinic[0].name;
      }
    } catch (error) {
      console.error('Failed to fetch clinic name:', error);
      // 에러 발생 시 기본값 사용
      clinicName = '삼성디지털치과의원';
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header userName={user?.name} clinicName={clinicName} />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

