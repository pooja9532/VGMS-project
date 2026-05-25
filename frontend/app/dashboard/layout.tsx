'use client';
import { ReactNode, useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/store/auth.store';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout, loadFromStorage } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    loadFromStorage();
    const token = localStorage.getItem('vgms_token');
    if (!token) router.push('/login');
  }, []);

  if (!mounted) return null;

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const navItems = [
    { label: 'Dashboard', icon: '📊', href: '/dashboard/' + (user?.role?.replace(/_/g, '-') || 'receptionist') },
    { label: 'Visitors', icon: '👥', href: '/dashboard/visitors' },
    { label: 'Gate Passes', icon: '🎫', href: '/dashboard/gate-pass' },
    { label: 'Notifications', icon: '🔔', href: '/dashboard/notifications' },
  ];

  return (
    <div className='min-h-screen bg-gray-950 flex'>
      <aside className='w-64 bg-gray-900 border-r border-gray-800 flex flex-col fixed h-full'>
        <div className='p-6 border-b border-gray-800'>
          <div className='flex items-center gap-3'>
            <div className='w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center'>
              <span className='text-white font-bold text-sm'>V</span>
            </div>
            <div>
              <p className='text-white font-bold text-sm'>VGMS</p>
              <p className='text-gray-500 text-xs'>Gate Pass System</p>
            </div>
          </div>
        </div>
        <div className='p-4 border-b border-gray-800'>
          <div className='bg-gray-800 rounded-lg p-3'>
            <div className='flex items-center gap-2'>
              <div className='w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold'>
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div>
                <p className='text-white text-sm font-medium'>{user?.name || 'User'}</p>
                <p className='text-blue-400 text-xs capitalize'>{user?.role?.replace(/_/g, ' ') || 'Role'}</p>
              </div>
            </div>
          </div>
        </div>
        <nav className='flex-1 p-4 space-y-1'>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}
              className={'flex items-center gap-3 px-3 py-2.5 rounded-lg transition text-sm ' + (pathname === item.href ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800')}>
              <span>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className='p-4 border-t border-gray-800'>
          <button onClick={handleLogout}
            className='w-full flex items-center gap-3 px-3 py-2.5 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition text-sm'>
            🚪 Logout
          </button>
        </div>
      </aside>
      <main className='flex-1 ml-64 overflow-auto'>{children}</main>
    </div>
  );
}