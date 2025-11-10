'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Profile() {
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      router.push('/login');
    } else {
      const user = JSON.parse(storedUser);
      if (user.role === 'student' && user.orgs.length > 0) {
        router.push('/dashboard/transactions'); // Students already have orgs
      }
    }
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-200 text-center">
        <p className="text-gray-600">Redirecting...</p>
      </div>
    </div>
  );
}