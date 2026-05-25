'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api/axios';
import type { DashboardStats } from '@/types';

export default function ReceptionistDashboard() {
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
        <h1 className='text-2xl font-bold text-white'>Receptionist Dashboard</h1>
        <p className='text-gray-400 mt-1'>Welcome back! Here is what is happening today.</p>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-8'>
        <div className='bg-gray-900 border border-blue-500/20 rounded-xl p-6'>
          <p className='text-gray-400 text-sm'>Total Visitors</p>
          <p className='text-3xl font-bold text-blue-400 mt-1'>{loading ? '...' : stats?.totalVisitors || 0}</p>
        </div>
        <div className='bg-gray-900 border border-green-500/20 rounded-xl p-6'>
          <p className='text-gray-400 text-sm'>Active Visitors</p>
          <p className='text-3xl font-bold text-green-400 mt-1'>{loading ? '...' : stats?.activeVisitors || 0}</p>
        </div>
        <div className='bg-gray-900 border border-yellow-500/20 rounded-xl p-6'>
          <p className='text-gray-400 text-sm'>Pending Gate Passes</p>
          <p className='text-3xl font-bold text-yellow-400 mt-1'>{loading ? '...' : stats?.pendingGatePasses || 0}</p>
        </div>
      </div>
      <div className='bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6'>
        <h2 className='text-lg font-semibold text-white mb-4'>Quick Actions</h2>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
          <a href='/dashboard/visitors' className='bg-blue-600/10 hover:bg-blue-600/20 border border-blue-500/20 text-blue-400 rounded-lg p-4 text-center transition text-sm font-medium'>👥 View Visitors</a>
          <a href='/dashboard/gate-pass' className='bg-green-600/10 hover:bg-green-600/20 border border-green-500/20 text-green-400 rounded-lg p-4 text-center transition text-sm font-medium'>🎫 Gate Passes</a>
          <a href='/dashboard/visitors/new' className='bg-purple-600/10 hover:bg-purple-600/20 border border-purple-500/20 text-purple-400 rounded-lg p-4 text-center transition text-sm font-medium'>➕ Add Visitor</a>
          <a href='/dashboard/notifications' className='bg-yellow-600/10 hover:bg-yellow-600/20 border border-yellow-500/20 text-yellow-400 rounded-lg p-4 text-center transition text-sm font-medium'>🔔 Notifications</a>
        </div>
      </div>
      <div className='bg-gray-900 border border-gray-800 rounded-xl p-6'>
        <h2 className='text-lg font-semibold text-white mb-4'>Connected APIs</h2>
        <div className='space-y-3'>
          {[
            { name: 'Auth API', endpoint: '/api/auth/login' },
            { name: 'Visitors API', endpoint: '/api/visitors' },
            { name: 'Gate Pass API', endpoint: '/api/gatepass' },
            { name: 'Dashboard API', endpoint: '/api/dashboard/stats' },
            { name: 'Notifications API', endpoint: '/api/notifications' },
          ].map((item) => (
            <div key={item.name} className='flex items-center justify-between py-2 border-b border-gray-800 last:border-0'>
              <div>
                <p className='text-white text-sm'>{item.name}</p>
                <p className='text-gray-500 text-xs'>{item.endpoint}</p>
              </div>
              <span className='bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-1 rounded-full text-xs'>Connected</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}