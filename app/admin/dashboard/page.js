'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { BarChart3, Users, DollarSign, LogOut } from 'lucide-react';
import { useAuthRequest } from '@/hooks/useAuthRequest';
import { useAdminRequest } from '@/hooks/useAdminRequest';

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const router = useRouter();
  const { logout, getCurrentUser } = useAuthRequest();
  const { members, dashboardStats, fetchMembers, fetchDashboardStats, loading } = useAdminRequest();

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/login');
    } else {
      if (currentUser.role !== 'admin') {
        router.push('/dashboard');
      } else {
        setUser(currentUser);
        fetchMembers();
        fetchDashboardStats();
      }
    }
  }, [router, getCurrentUser, fetchMembers, fetchDashboardStats]);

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
          <BarChart3 className="text-primary mr-3" size={32} />
          <h2 className="text-3xl font-bold text-secondary">Admin Dashboard</h2>
        </div>
        <button onClick={handleLogout} className="flex items-center space-x-1 bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700 transition">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
      {loading ? (
        <p className="text-gray-600">Loading dashboard data...</p>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gradient-to-r from-primary to-accent p-4 rounded-lg text-white">
              <DollarSign size={24} className="mb-2" />
              <h3 className="text-xl font-semibold">Total Revenue</h3>
              <p className="text-2xl">{dashboardStats?.totalRevenue || 0} PHP</p>
            </div>
            <div className="bg-secondary p-4 rounded-lg text-white">
              <Users size={24} className="mb-2" />
              <h3 className="text-xl font-semibold">Total Members</h3>
              <p className="text-2xl">{dashboardStats?.totalMembers || 0}</p>
            </div>
          </div>
          <h3 className="text-xl font-bold text-secondary mb-4">Members</h3>
          <ul className="space-y-3">
            {members.length === 0 ? (
              <p className="text-gray-600">No members found.</p>
            ) : (
              members.map((member, index) => (
                <li key={index} className="border border-gray-200 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition">
                  <p className="font-semibold text-secondary">{member.email}</p>
                  <p className="text-gray-600">Orgs: {member.orgs?.join(', ')}</p>
                </li>
              ))
            )}
          </ul>
        </>
      )}
    </div>
  );
}