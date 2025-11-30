import { redirect } from 'next/navigation';

export default function Home() {
  // 자동으로 대시보드로 리다이렉트
  redirect('/dashboard');
}

