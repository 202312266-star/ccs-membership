'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CreditCard, Plus, LogOut, ArrowLeft } from 'lucide-react';
import { useAuthRequest } from '@/hooks/useAuthRequest';
import { useTransactionRequest } from '@/hooks/useTransactionRequest';
import { formatCurrency, formatDate, getStatusColor } from '@/utilities/formatters';

export default function Transactions() {
  const [user, setUser] = useState(null);
  const router = useRouter();
  const { logout, getCurrentUser } = useAuthRequest();
  const { transactions, fetchTransactions, loading } = useTransactionRequest();

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/login');
    } else {
      setUser(currentUser);
      fetchTransactions(currentUser.username);
    }
  }, [router, getCurrentUser, fetchTransactions]);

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
          <CreditCard className="text-primary mr-3" size={32} />
          <h2 className="text-3xl font-bold text-secondary">Transaction History</h2>
        </div>
        <button onClick={handleLogout} className="flex items-center space-x-1 bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700 transition">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
      {/* INSERT THE BACK BUTTON HERE (right after the header div) */}
      <button
        onClick={() => router.push('/dashboard')}
        className="flex items-center space-x-1 text-secondary hover:text-primary transition mb-4"
      >
        <ArrowLeft size={20} />
        <span>Back to Dashboard</span>
      </button>
      <p className="text-gray-600 mb-4">Your Organizations: {user.orgs.join(', ')}</p>
      {loading ? (
        <p className="text-gray-600">Loading transactions...</p>
      ) : (
        <div className="space-y-4">
          {transactions.length === 0 ? (
            <p className="text-gray-600">No transactions yet.</p>
          ) : (
            transactions.map((tx) => (
              <div key={tx.id} className="border border-gray-200 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-secondary">{tx.org} - {formatCurrency(tx.amount)}</span>
                  <span className={`px-2 py-1 rounded text-sm ${getStatusColor(tx.status)}`}>
                    {tx.status}
                  </span>
                </div>
                <p className="text-gray-500 text-sm mt-1">{tx.date}</p>
              </div>
            ))
          )}
        </div>
      )}
      <button
        onClick={() => router.push('/pay')}
        className="mt-6 w-full bg-gradient-to-r from-primary to-accent hover:from-primary/80 hover:to-accent/80 text-white py-3 px-4 rounded-lg font-semibold shadow-md transition duration-300 flex items-center justify-center space-x-2"
      >
        <Plus size={20} />
        <span>Make a Payment</span>
      </button>
    </div>
  );
}