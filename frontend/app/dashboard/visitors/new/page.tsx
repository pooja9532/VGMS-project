'use client';
import { ChangeEvent, FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api/axios';

export default function AddVisitorPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', email: '', purpose: '' });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/visitors', { ...form, isActive: true, checkInTime: new Date().toISOString() });
      router.push('/dashboard/visitors');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to add visitor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='p-8 max-w-2xl'>
      <button onClick={() => router.back()} className='text-gray-400 hover:text-white text-sm mb-6 flex items-center gap-2 transition'>← Back</button>
      <h1 className='text-2xl font-bold text-white mb-2'>Add New Visitor</h1>
      <p className='text-gray-400 mb-8'>Register a new visitor entry</p>
      <div className='bg-gray-900 border border-gray-800 rounded-xl p-8'>
        {error && <div className='bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg mb-6 text-sm'>{error}</div>}
        <form onSubmit={handleSubmit} className='space-y-5'>
          <div>
            <label className='text-sm text-gray-400 mb-1.5 block'>Full Name</label>
            <input name='name' value={form.name} onChange={handleChange} required
              className='w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition text-sm'
              placeholder='John Doe' />
          </div>
          <div>
            <label className='text-sm text-gray-400 mb-1.5 block'>Phone Number</label>
            <input name='phone' value={form.phone} onChange={handleChange} required
              className='w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition text-sm'
              placeholder='+91 9876543210' />
          </div>
          <div>
            <label className='text-sm text-gray-400 mb-1.5 block'>Email Address</label>
            <input name='email' type='email' value={form.email} onChange={handleChange}
              className='w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition text-sm'
              placeholder='visitor@email.com' />
          </div>
          <div>
            <label className='text-sm text-gray-400 mb-1.5 block'>Purpose of Visit</label>
            <textarea name='purpose' value={form.purpose} onChange={handleChange} required rows={3}
              className='w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition text-sm resize-none'
              placeholder='Meeting with HOD, Interview, Delivery...' />
          </div>
          <div className='flex gap-4 pt-2'>
            <button type='submit' disabled={loading}
              className='flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white font-semibold py-3 rounded-lg transition'>
              {loading ? 'Adding...' : 'Add Visitor'}
            </button>
            <button type='button' onClick={() => router.back()}
              className='flex-1 bg-gray-800 hover:bg-gray-700 text-gray-300 font-semibold py-3 rounded-lg transition'>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}