'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api/axios';
import type { Notification } from '@/types';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = () => {
    api.get('/notifications')
      .then(res => setNotifications(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchNotifications(); }, []);

  const markAllRead = async () => {
    try { await api.put('/notifications/read-all'); fetchNotifications(); }
    catch { console.error('Failed'); }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className='p-8'>
      <div className='flex items-center justify-between mb-8'>
        <div>
          <h1 className='text-2xl font-bold text-white'>Notifications</h1>
          <p className='text-gray-400 mt-1'>{unreadCount > 0 ? unreadCount + ' unread' : 'All caught up!'}</p>
        </div>
        <div className='flex gap-3'>
          <button onClick={fetchNotifications} className='bg-gray-800 hover:bg-gray-700 text-gray-300 px-4 py-2 rounded-lg transition text-sm'>Refresh</button>
          {unreadCount > 0 && <button onClick={markAllRead} className='bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition text-sm'>Mark All Read</button>}
        </div>
      </div>
      <div className='space-y-3'>
        {loading ? (
          <div className='text-center py-8 text-gray-500'>Loading...</div>
        ) : notifications.length === 0 ? (
          <div className='text-center py-20'>
            <div className='text-5xl mb-4'>🔔</div>
            <p className='text-gray-400 text-lg'>No notifications yet</p>
          </div>
        ) : (
          notifications.map(n => (
            <div key={n.id} className={'bg-gray-900 border rounded-xl p-5 ' + (n.isRead ? 'border-gray-800 opacity-60' : 'border-blue-500/30')}>
              <div className='flex items-start gap-3'>
                <div>
                  <div className='flex items-center gap-2 mb-1'>
                    <p className='text-white text-sm font-medium'>{n.title}</p>
                    {!n.isRead && <span className='w-2 h-2 bg-blue-500 rounded-full'></span>}
                  </div>
                  <p className='text-gray-400 text-sm'>{n.message}</p>
                  <p className='text-gray-600 text-xs mt-2'>{new Date(n.createdAt).toLocaleString()}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}