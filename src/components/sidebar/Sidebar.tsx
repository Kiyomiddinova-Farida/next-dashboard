"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { memo } from 'react';
import { 
  HomeIcon, 
  UserGroupIcon, 
  ShoppingCartIcon, 
  ChartBarIcon,
  CogIcon,
  DocumentTextIcon,
  ChatBubbleLeftRightIcon,
  BellIcon
} from '@heroicons/react/24/outline';

const Sidebar = () => {
  const path = usePathname()

  const activeClassName = (pathname: string) => {
    return path.startsWith(pathname) ? "bg-blue-600 text-white" : "hover:bg-slate-700 text-gray-300"
  }

  const sidebarItems = [
    { name: 'Dashboard', href: '/dashboard', icon: HomeIcon },
    { name: 'Users', href: '/users', icon: UserGroupIcon },
    { name: 'Products', href: '/products', icon: ShoppingCartIcon },
    { name: 'Analytics', href: '/analytics', icon: ChartBarIcon },
    { name: 'Settings', href: '/settings', icon: CogIcon },
    { name: 'Reports', href: '/reports', icon: DocumentTextIcon },
    { name: 'Messages', href: '/messages', icon: ChatBubbleLeftRightIcon },
    { name: 'Notifications', href: '/notifications', icon: BellIcon },
  ];

  return (
    <div className="w-[250px] h-screen overflow-auto bg-slate-900 p-4 text-white">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white">
          Dashboard
        </h2>
      </div>
      
      <nav className="space-y-2">
        {sidebarItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center space-x-3 p-3 rounded-xl transition-all duration-300 transform hover:scale-105 ${activeClassName(item.href)}`}
            >
              <IconComponent className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default memo(Sidebar);