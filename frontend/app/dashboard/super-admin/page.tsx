'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api/axios';
import type { DashboardStats } from '@/types';

export default function SuperAdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard/stats')
      .then(res => setStats(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    { label: 'Total Visitors', value: stats?.totalVisitors || 0, color: 'text-blue-400 border-blue-500/20' },
    { label: 'Active Visitors', value: stats?.activeVisitors || 0, color: 'text-green-400 border-green-500/20' },
    { label: 'Total Gate Passes', value: stats?.totalGatePasses || 0, color: 'text-purple-400 border-purple-500/20' },
    { label: 'Pending Approvals', value: stats?.pendingGatePasses || 0, color: 'text-yellow-400 border-yellow-500/20' },
    { label: 'Total Users', value: stats?.totalUsers || 0, color: 'text-pink-400 border-pink-500/20' },
    { label: 'Pending Hostel', value: stats?.pendingHostelRequests || 0, color: 'text-orange-400 border-orange-500/20' },
  ];

  return (
    <div className='p-8'>
      <div className='mb-8'>
        <h1 className='text-2xl font-bold text-white'>Super Admin Dashboard</h1>
        <p className='text-gray-400 mt-1'>Complete system overview</p>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-8'>
        {loading ? [...Array(6)].map((_, i) => (
          <div key={i} className='bg-gray-900 border border-gray-800 rounded-xl p-6 animate-pulse'>
            <div className='h-4 bg-gray-800 rounded w-24 mb-3'></div>
            <div className='h-8 bg-gray-800 rounded w-16'></div>
          </div>
        )) : cards.map(card => (
          <div key={card.label} className={'bg-gray-900 border rounded-xl p-6 ' + card.color}>
            <p className='text-sm opacity-80 mb-2'>{card.label}</p>
            <p className='text-3xl font-bold'>{card.value}</p>
          </div>
        ))}
      </div>
      <div className='bg-gray-900 border border-gray-800 rounded-xl p-6'>
        <h2 className='text-lg font-semibold text-white mb-4'>Connected APIs</h2>
        <div className='space-y-3'>
          {[
            { name: 'Auth API', endpoint: '/api/auth/login' },
            { name: 'Users API', endpoint: '/api/users' },
            { name: 'Visitors API', endpoint: '/api/visitors' },
            { name: 'Gate Pass API', endpoint: '/api/gatepass' },
            { name: 'Dashboard API', endpoint: '/api/dashboard/stats' },
          ].map(item => (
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