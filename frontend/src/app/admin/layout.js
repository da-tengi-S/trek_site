'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

const navItems = [
  { href: '/admin',          label: '📊 Dashboard' },
  { href: '/admin/treks',    label: '🏔️ Treks' },
  { href: '/admin/bookings', label: '📋 Bookings' },
  { href: '/admin/users',    label: '👤 Users' },
  { href: '/admin/reviews',  label: '⭐ Reviews' },
];

export default function AdminLayout({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && (!user || user.role !== 'admin')) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-500 text-lg">Loading...</p>
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return null; // will redirect via useEffect
  }

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col fixed h-full z-10">
        <div className="p-6 border-b border-gray-700">
          <h2 className="text-xl font-bold text-emerald-400">🏔️ Admin Panel</h2>
          <p className="text-gray-400 text-sm mt-1">{user.name}</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-4 py-3 rounded-lg text-sm font-medium transition ${
                pathname === item.href
                  ? 'bg-emerald-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-700">
          <Link
            href="/"
            className="text-gray-400 hover:text-white text-sm transition block"
          >
            ← Back to Website
          </Link>
        </div>
      </aside>

      {/* Main content area */}
      <main className="ml-64 flex-1 p-8 min-h-screen">
        {children}
      </main>
    </div>
  );
}