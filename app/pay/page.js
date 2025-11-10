'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CreditCard, Loader } from 'lucide-react';
import { useAuthRequest } from '@/hooks/useAuthRequest';
import { useTransactionRequest } from '@/hooks/useTransactionRequest';

export default function Pay() {
  const [selectedOrg, setSelectedOrg] = useState('');
  const [user, setUser] = useState(null);
  const router = useRouter();
  const { getCurrentUser } = useAuthRequest();
  const { createTransaction, loading } = useTransactionRequest();

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/login');
    } else {
      setUser(currentUser);
      setSelectedOrg(currentUser.orgs[0] || ''); // Pre-select first org
    }
  }, [router, getCurrentUser]);

  const handleMockPayment = async () => {
    if (!user || !selectedOrg) return;
    
    try {
      await createTransaction({
        org: selectedOrg,
        amount: 100,
        username: user.username,
      });
      alert(`Payment of 100 PHP for ${selectedOrg} successful!`);
      router.push('/dashboard/transactions');
    } catch (error) {
      alert('Payment failed. Please try again.');
    }
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-200">
        <div className="text-center mb-6">
          <CreditCard className="mx-auto text-primary mb-2" size={48} />
          <h2 className="text-3xl font-bold text-secondary">Pay for Membership</h2>
          <p className="text-gray-600 mt-2">Secure payment for your org</p>
        </div>
        <select
          value={selectedOrg}
          onChange={(e) => setSelectedOrg(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg mb-6 focus:ring-2 focus:ring-primary focus:border-transparent"
        >
          {user.orgs.map((org) => (
            <option key={org} value={org}>{org}</option>
          ))}
        </select>
        <div className="p-4 border border-gray-300 rounded-lg mb-6 bg-gray-50">
          <p className="text-gray-600">Mock Card Input (No real form)</p>
        </div>
        <button
          onClick={handleMockPayment}
          disabled={loading}
          className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/80 hover:to-accent/80 text-white py-3 px-4 rounded-lg font-semibold shadow-md transition duration-300 flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          {loading ? <Loader className="animate-spin" size={20} /> : <CreditCard size={20} />}
          <span>{loading ? 'Processing...' : `Pay 100 PHP for ${selectedOrg}`}</span>
        </button>
      </div>
    </div>
  );
}