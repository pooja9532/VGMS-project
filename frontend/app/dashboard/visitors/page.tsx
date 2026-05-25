'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api/axios';
import type { Visitor } from '@/types';

export default function VisitorsPage() {
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchVisitors = () => {
    api.get('/visitors')
      .then(res => setVisitors(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchVisitors(); }, []);

  const filtered = visitors.filter((v) =>
    v.name.toLowerCase().includes(search.toLowerCase()) || v.phone.includes(search)
  );

  return (
    <div className='p-8'>
      <div className='flex items-center justify-between mb-8'>
        <div>
          <h1 className='text-2xl font-bold text-white'>Visitors</h1>
          <p className='text-gray-400 mt-1'>{visitors.length} total visitors</p>
        </div>
        <a href='/dashboard/visitors/new' className='bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg transition text-sm font-medium'>+ Add Visitor</a>
      </div>
      <div className='mb-6 flex gap-4'>
        <input type='text' placeholder='Search by name or phone...' value={search} onChange={e => setSearch(e.target.value)}
          className='w-full max-w-sm bg-gray-900 border border-gray-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-blue-500 text-sm' />
        <button onClick={fetchVisitors} className='bg-gray-800 hover:bg-gray-700 text-gray-300 px-4 py-2.5 rounded-lg transition text-sm'>Refresh</button>
      </div>
      <div className='bg-gray-900 border border-gray-800 rounded-xl overflow-hidden'>
        <table className='w-full'>
          <thead>
            <tr className='border-b border-gray-800'>
              <th className='text-left text-gray-400 text-xs px-6 py-4 uppercase'>Name</th>
              <th className='text-left text-gray-400 text-xs px-6 py-4 uppercase'>Phone</th>
              <th className='text-left text-gray-400 text-xs px-6 py-4 uppercase'>Purpose</th>
              <th className='text-left text-gray-400 text-xs px-6 py-4 uppercase'>Status</th>
              <th className='text-left text-gray-400 text-xs px-6 py-4 uppercase'>Check In</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={5} className='text-center py-8 text-gray-500'>Loading...</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={5} className='text-center py-8 text-gray-500'>No visitors found</td></tr>
            ) : (
              filtered.map((visitor) => (
                <tr key={visitor.id} className='border-b border-gray-800/50 hover:bg-gray-800/30 transition'>
                  <td className='px-6 py-4 text-white text-sm'>{visitor.name}</td>
                  <td className='px-6 py-4 text-gray-300 text-sm'>{visitor.phone}</td>
                  <td className='px-6 py-4 text-gray-300 text-sm'>{visitor.purpose}</td>
                  <td className='px-6 py-4'>
                    <span className={'px-2 py-1 rounded-full text-xs ' + (visitor.isActive ? 'bg-green-500/10 text-green-400' : 'bg-gray-500/10 text-gray-400')}>
                      {visitor.isActive ? 'Inside' : 'Checked Out'}
                    </span>
                  </td>
                  <td className='px-6 py-4 text-gray-400 text-sm'>{visitor.checkInTime ? new Date(visitor.checkInTime).toLocaleString() : '-'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}