'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { LogIn, Eye, EyeOff } from 'lucide-react';
import { useAuthRequest } from '@/hooks/useAuthRequest';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const { login, loading, error, getCurrentUser } = useAuthRequest();

  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      // Redirect based on role
      if (user.role === 'admin') {
        router.push('/admin/dashboard');
      } else {
        router.push('/dashboard');
      }
    }
  }, [router, getCurrentUser]);

  const handleLogin = async (e) => {
    e.preventDefault();
    
    try {
      const userData = await login(username, password);
      alert(`Logged in as ${username} (${userData.role})!`);
      router.push(userData.redirect);
    } catch (err) {
      // Error is handled by the hook
      console.error('Login failed:', err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-200">
        <div className="text-center mb-6">
          <LogIn className="mx-auto text-primary mb-2" size={48} />
          <h2 className="text-3xl font-bold text-secondary">Sign In</h2>
          <p className="text-gray-600 mt-2">Enter your credentials</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="e.g., admin, bsit, bscs, bsemc"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent pr-10"
                placeholder="Enter password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-primary"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/80 hover:to-accent/80 text-white py-3 px-4 rounded-lg font-semibold shadow-md transition duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <LogIn size={20} />
            <span>{loading ? 'Signing in...' : 'Sign In'}</span>
          </button>
        </form>
        <div className="mt-4 text-center text-sm text-gray-600">
          <p><strong>Mock Accounts:</strong></p>
          <p>Admin: admin / admin123</p>
          <p>BSIT: bsit / bsit123</p>
          <p>BSCS: bscs / bscs123</p>
          <p>BSEMC: bsemc / bsemc123</p>
        </div>
      </div>
    </div>
  );
}