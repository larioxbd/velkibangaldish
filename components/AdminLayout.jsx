'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Home,
  LayoutDashboard,
  Users,
  Settings,
  FileText,
  LogOut,
  Menu,
  X,
  Moon,
  Sun
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import { useSystem } from '@/lib/system';

const navigation = [
  { name: 'ড্যাশবোর্ড', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'এজেন্ট', href: '/admin/agents', icon: Users },
  { name: 'পেইজ', href: '/admin/pages', icon: FileText },
  { name: 'সেটিংস', href: '/admin/settings', icon: Settings },
];


const Sidebar = ({ mobile = false, setSidebarOpen }) => {
  const { user, settings, router, usePathname, isDarkMode, toggleTheme } = useSystem();

  const pathname = usePathname();
  const logoUrl = settings.site_logo_url;

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (<div className={cn(
    "flex flex-col h-full bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700",
    mobile && "w-64"
  )}>

    <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
      {logoUrl ? (<div className="flex items-center justify-center space-x-2" style={{ width: '100%' }}>
        <img src={logoUrl} className='h-12' />
      </div>) : (<div className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-sm">{settings.site_name.charAt(0).toUpperCase() || 'স'}</span>
        </div>
        <span className="font-bold text-gray-900 dark:text-white">
          {settings.site_name || 'সাইটের নাম'}
        </span>
      </div>)}

      {mobile && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setSidebarOpen(false)}
        >
          <X className="h-4 w-4" />
        </Button>
      )}
    </div>

    <nav className="flex-1 px-4 py-4 space-y-2">

      <a
        href='/'
        className='flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-gray-600 hover:text-gray-900 hover:bg-gray-50 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-700'
      >
        <Home className="h-4 w-4" />
        <span>ওয়েব সাইট</span>
      </a>

      {navigation.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
              isActive
                ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200"
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-50 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-700"
            )}
            onClick={mobile ? () => setSidebarOpen(false) : undefined}
          >
            <Icon className="h-4 w-4" />
            <span>{item.name}</span>
          </Link>
        );
      })}


      <button
        onClick={toggleTheme}
        className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
      >
        {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        <span>{isDarkMode ? 'লাইট মোড' : 'ডার্ক মোড'}</span>
      </button>
    </nav>


    <div className="p-4 border-t border-gray-200 dark:border-gray-700">

      {user && (
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                {user.username.charAt(0).toUpperCase()}
              </span>
            </div>
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              {user.username}
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="text-gray-500 hover:text-red-600"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  </div>)
}

export default function AdminLayout({ children }) {
  const { user, setUser, router, settings } = useSystem();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (user)
      return;
    (async () => {
      try {
        const response = await fetch('/api/auth/me');
        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
        } else {
          router.push('/login');
        }
      } catch (error) {
        router.push('/login');
      }
    })();
  }, [user]);

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <div className="hidden lg:flex lg:w-64 lg:flex-col">
        <Sidebar setSidebarOpen={setSidebarOpen} />
      </div>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
          <div className="fixed left-0 top-0 h-full">
            <Sidebar mobile setSidebarOpen={setSidebarOpen} />
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 lg:hidden">
          <div className="flex items-center justify-between px-4 py-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <h1 className="font-semibold text-gray-900 dark:text-white">
              {settings.site_name || 'সাইটের নাম'}
            </h1>
            <div className="w-8" />
          </div>
        </div>

        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}