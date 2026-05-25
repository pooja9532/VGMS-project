'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  useEffect(() => { router.push('/login'); }, [router]);
  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-950'>
      <p className='text-gray-400'>Loading VGMS...</p>
    </div>
  );
}