'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Home, CreditCard, Plus, LogOut, Users } from 'lucide-react';
import { useAuthRequest } from '@/hooks/useAuthRequest';
import { useTransactionRequest } from '@/hooks/useTransactionRequest';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const router = useRouter();
  const { logout, getCurrentUser } = useAuthRequest();
  const { stats, fetchStats } = useTransactionRequest();

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/login');
    } else {
      if (currentUser.role !== 'student') {
        router.push('/admin/dashboard');
      } else {
        setUser(currentUser);
        fetchStats(currentUser.username);
      }
    }
  }, [router, getCurrentUser, fetchStats]);

  const handleLogout = async () => {
    if (confirm('Are you sure you want to log out?')) {
      await logout();
    }
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Home className="text-primary mr-3" size={32} />
          <h2 className="text-3xl font-bold text-secondary">Student Dashboard</h2>
        </div>
        <button onClick={handleLogout} className="flex items-center space-x-1 bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700 transition">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
      <p className="text-gray-600 mb-4">Welcome, {user.username}! Your Organizations: {user.orgs.join(', ')}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-gradient-to-r from-primary to-accent p-4 rounded-lg text-white">
          <CreditCard size={24} className="mb-2" />
          <h3 className="text-xl font-semibold">Total Spent</h3>
          <p className="text-2xl">{stats?.totalSpent || 0} PHP</p>
        </div>
        <div className="bg-secondary p-4 rounded-lg text-white">
          <Users size={24} className="mb-2" />
          <h3 className="text-xl font-semibold">Pending Payments</h3>
          <p className="text-2xl">{stats?.pendingPayments || 0}</p>
        </div>
      </div>
      <div className="space-y-4">
        <button
          onClick={() => router.push('/dashboard/transactions')}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold shadow-md transition duration-300 flex items-center justify-center space-x-2"
        >
          <CreditCard size={20} />
          <span>View Transaction History</span>
        </button>
        <button
          onClick={() => router.push('/pay')}
          className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/80 hover:to-accent/80 text-white py-3 px-4 rounded-lg font-semibold shadow-md transition duration-300 flex items-center justify-center space-x-2"
        >
          <Plus size={20} />
          <span>Make a Payment</span>
        </button>
      </div>
    </div>
  );
}