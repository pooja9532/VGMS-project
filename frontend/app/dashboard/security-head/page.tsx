'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api/axios';
import type { DashboardStats } from '@/types';

export default function SecurityHeadDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard/stats')
      .then(res => setStats(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className='p-8'>
      <div className='mb-8'>
        <h1 className='text-2xl font-bold text-white'>Security Head Dashboard</h1>
        <p className='text-gray-400 mt-1'>Security operations overview</p>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
        <div className='bg-gray-900 border border-blue-500/20 rounded-xl p-6'>
          <p className='text-gray-400 text-sm'>Total Visitors</p>
          <p className='text-3xl font-bold text-blue-400 mt-1'>{loading ? '...' : stats?.totalVisitors || 0}</p>
        </div>
        <div className='bg-gray-900 border border-green-500/20 rounded-xl p-6'>
          <p className='text-gray-400 text-sm'>Active Now</p>
          <p className='text-3xl font-bold text-green-400 mt-1'>{loading ? '...' : stats?.activeVisitors || 0}</p>
        </div>
        <div className='bg-gray-900 border border-yellow-500/20 rounded-xl p-6'>
          <p className='text-gray-400 text-sm'>Pending Passes</p>
          <p className='text-3xl font-bold text-yellow-400 mt-1'>{loading ? '...' : stats?.pendingGatePasses || 0}</p>
        </div>
      </div>
    </div>
  );
}