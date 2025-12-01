import { ReactNode } from 'react';
import dynamic from 'next/dynamic';
import Header from './Header';

const Sidebar = dynamic(() => import('./Sidebar'), {
  ssr: false,
});

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
