import React from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  User,
  Upload,
  CalendarPlus,
  CalendarCheck,
  TrendingUp,
  Megaphone,
  KeyRound,
  LogOut,
  Users,
  Code2,
  UserCheck,
  DoorClosed,
  Clock,
  FileBarChart,
  History,
  Shield,
  SlidersHorizontal,
  DatabaseBackup,
  Lock
} from 'lucide-react';

export const Sidebar = ({ currentTab, setCurrentTab }) => {
  const { currentUser, logout } = useAuth();
  const role = currentUser?.role || 'student';

  const getStudentItems = () => [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'resume', label: 'Resume Upload', icon: Upload },
    { id: 'book', label: 'Book Interview', icon: CalendarPlus },
    { id: 'my-interviews', label: 'My Interviews', icon: CalendarCheck },
    { id: 'progress', label: 'Interview Progress', icon: TrendingUp },
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
    { id: 'password', label: 'Change Password', icon: KeyRound },
  ];

  const getAdminItems = () => [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'technologies', label: 'Technologies', icon: Code2 },
    { id: 'interviewers', label: 'Interviewers', icon: UserCheck },
    { id: 'cabins', label: 'Cabins', icon: DoorClosed },
    { id: 'time-slots', label: 'Time Slots', icon: Clock },
    { id: 'interviews', label: 'Interviews', icon: CalendarCheck },
    { id: 'reports', label: 'Reports', icon: FileBarChart },
    { id: 'audit-logs', label: 'Audit Logs', icon: History },
  ];

  const getSuperAdminItems = () => [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'admins', label: 'Admins', icon: Shield },
    { id: 'roles', label: 'Roles & Permissions', icon: Lock },
    { id: 'settings', label: 'Settings', icon: SlidersHorizontal },
    { id: 'backup', label: 'Backup & Restore', icon: DatabaseBackup },
    { id: 'audit-logs', label: 'Audit Logs', icon: History },
  ];

  const navItems = role === 'admin' ? getAdminItems() : (role === 'superadmin' ? getSuperAdminItems() : getStudentItems());

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 min-h-screen flex flex-col justify-between p-4 shrink-0 shadow-xl border-r border-slate-800">
      <div>
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-3 py-3 mb-6 border-b border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-black text-white text-xl shadow-lg shadow-blue-500/30">
            P
          </div>
          <div>
            <h1 className="font-extrabold text-white text-base leading-tight">Placement Portal</h1>
            <span className="text-[11px] text-blue-400 font-semibold uppercase tracking-wider">
              {role === 'superadmin' ? 'Super Admin' : (role === 'admin' ? 'Admin Suite' : 'Student Portal')}
            </span>
          </div>
        </div>

        {/* User Role Tag */}
        <div className="px-3 mb-4">
          <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500">
            {role.toUpperCase()} NAVIGATION
          </span>
        </div>

        {/* Nav links */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white font-semibold shadow-md shadow-blue-600/30'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer / Logout */}
      <div className="pt-4 border-t border-slate-800">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};
