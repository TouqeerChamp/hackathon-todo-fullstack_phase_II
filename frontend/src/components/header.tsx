'use client';

import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="border-b border-purple-200 bg-gradient-to-r from-purple-800 to-indigo-900">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/dashboard" className="text-xl font-bold text-white">
          Todo App
        </Link>
        <div className="flex items-center gap-4">
          <span className="text-sm text-purple-100 hidden sm:inline-block">
            {user?.email}
          </span>
          <Button variant="outline" onClick={logout} size="sm" className="bg-purple-100/20 border-purple-200 text-white hover:bg-purple-100/30">
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
}
