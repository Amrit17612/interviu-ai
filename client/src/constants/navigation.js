import { LayoutDashboard, Video, FileText, User, Settings } from 'lucide-react';

export const DASHBOARD_NAV_ITEMS = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, end: true },
  { name: 'Interviews', path: '/dashboard/interviews', icon: Video },
  { name: 'Reports', path: '/dashboard/reports', icon: FileText },
  { name: 'Profile', path: '/dashboard/profile', icon: User },
  { name: 'Settings', path: '/dashboard/settings', icon: Settings },
];
