"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const DashboardPage = () => {
  const pathname = usePathname();

  const tabs = [
    { id: 'overview', name: 'Overview', href: '/dashboard/overview' },
    { id: 'statistics', name: 'Statistics', href: '/dashboard/statistics' },
    { id: 'activity', name: 'Activity', href: '/dashboard/activity' }
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Dashboard</h1>
      
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <Link
              key={tab.id}
              href={tab.href}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                pathname === tab.href
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.name}
            </Link>
          ))}
        </nav>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">Select a tab above to view specific dashboard content.</p>
      </div>
    </div>
  );
};

export default DashboardPage;