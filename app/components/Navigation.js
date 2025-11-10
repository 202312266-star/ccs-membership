'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Home, CreditCard, BarChart3, LogOut } from 'lucide-react';

export default function Navigation() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleLogout = () => {
    if (confirm('Are you sure you want to log out?')) {
      localStorage.removeItem('user');
      setUser(null);
      router.push('/login');
    }
  };

  return (
    <nav className="bg-secondary text-white shadow-lg">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-accent">Student Org Platform</h1>
        <div className="flex space-x-4 items-center">
          {!user && (
            <Link href="/login" className="flex items-center space-x-1 hover:text-accent transition">
              <Home size={20} />
              <span className="hidden sm:inline">Login</span>
            </Link>
          )}
          {user && user.role === 'student' && (
            <>
              <Link href="/dashboard" className="flex items-center space-x-1 hover:text-accent transition">
                <Home size={20} />
                <span className="hidden sm:inline">Dashboard</span>
              </Link>
              <Link href="/dashboard/transactions" className="flex items-center space-x-1 hover:text-accent transition">
                <CreditCard size={20} />
                <span className="hidden sm:inline">Transactions</span>
              </Link>
              <Link href="/pay" className="flex items-center space-x-1 hover:text-accent transition">
                <CreditCard size={20} />
                <span className="hidden sm:inline">Pay</span>
              </Link>
            </>
          )}
          {user && user.role === 'admin' && (
            <Link href="/admin/dashboard" className="flex items-center space-x-1 hover:text-accent transition">
              <BarChart3 size={20} />
              <span className="hidden sm:inline">Admin</span>
            </Link>
          )}
          {user && (
            <button onClick={handleLogout} className="flex items-center space-x-1 hover:text-red-300 transition bg-red-600 px-3 py-1 rounded">
              <LogOut size={20} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
