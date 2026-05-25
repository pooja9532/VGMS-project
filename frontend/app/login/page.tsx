'use client';
import { FormEvent, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';
import api from '@/lib/api/axios';

export default function LoginPage() {
  const router = useRouter();
  const { setAuth } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const formRef = useRef<HTMLFormElement | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const loginUser = async (loginEmail: string, loginPassword: string) => {
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/auth/login', { email: loginEmail, password: loginPassword });
      const { token, user } = res.data;
      setAuth(user, token);
      const roleRoutes: Record<string, string> = {
        super_admin: '/dashboard/super-admin',
        branch_admin: '/dashboard/branch-admin',
        principal: '/dashboard/principal',
        hod: '/dashboard/hod',
        warden: '/dashboard/warden',
        security_head: '/dashboard/security-head',
        watchman: '/dashboard/watchman',
        receptionist: '/dashboard/receptionist',
        student: '/dashboard/student',
      };
      router.push(roleRoutes[user.role] || '/dashboard/receptionist');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await loginUser(email, password);
  };

  const handleQuickLogin = async () => {
    const quickEmail = 'admin@vgms.com';
    const quickPassword = 'Password123!';
    setEmail(quickEmail);
    setPassword(quickPassword);
    await loginUser(quickEmail, quickPassword);
  };

  return (
    <div className='min-h-screen bg-gray-950 flex items-center justify-center p-4'>
      <div className='w-full max-w-md'>
        <div className='text-center mb-8'>
          <div className='inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4'>
            <span className='text-white text-2xl font-bold'>V</span>
          </div>
          <h1 className='text-3xl font-bold text-white'>VGMS</h1>
          <p className='text-gray-400 mt-1'>Visitor and Gate Pass Management System</p>
        </div>
        <div className='bg-gray-900 border border-gray-800 rounded-2xl p-8'>
          <h2 className='text-xl font-semibold text-white mb-6'>Sign in to your account</h2>
          {error && (
            <div className='bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg mb-4 text-sm'>
              {error}
            </div>
          )}
          <form ref={formRef} onSubmit={handleLogin} className='space-y-4'>
            <div>
              <label className='text-sm text-gray-400 mb-1.5 block'>Email Address</label>
              <input type='email' value={email} onChange={(e) => setEmail(e.target.value)} required
                className='w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition'
                placeholder='you@institution.edu' />
            </div>
            <div>
              <label className='text-sm text-gray-400 mb-1.5 block'>Password</label>
              <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} required
                className='w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition'
                placeholder='........' />
            </div>
            <button type='submit' disabled={loading}
              className='w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white font-semibold py-3 rounded-lg transition mt-2'>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
          <div className='mt-4 bg-gray-900 border border-gray-800 rounded-lg p-4 text-sm'>
            <p className='text-gray-400 mb-2'>Quick test account (use if you can't login):</p>
            <p className='text-gray-300 font-mono text-xs'>Email: admin@vgms.com</p>
            <p className='text-gray-300 font-mono text-xs mb-3'>Password: Password123!</p>
            <div className='flex gap-2'>
              <button type='button' onClick={() => { setEmail('admin@vgms.com'); setPassword('Password123!'); }}
                className='flex-1 bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-2 rounded-lg text-sm'>Fill</button>
              <button type='button' onClick={handleQuickLogin}
                className='flex-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-sm'>Use & Sign In</button>
            </div>
            <p className='text-xs text-gray-500 mt-3'>If the account doesn't exist, register it via the backend `/api/auth/register` endpoint.</p>
          </div>
        </div>
        <p className='text-center text-gray-600 text-xs mt-6'>VGMS 2024 Secure Access Management</p>
      </div>
    </div>
  );
}