import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Bell, Search, User, Shield, GraduationCap, ChevronDown, LogOut } from 'lucide-react';

export const Header = ({ currentTab, onOpenAuth }) => {
  const { currentUser, quickLoginAs, logout } = useAuth();
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  const getBreadcrumbTitle = () => {
    switch (currentTab) {
      case 'dashboard': return 'Dashboard';
      case 'profile': return 'Student Profile';
      case 'resume': return 'Resume Upload';
      case 'book': return 'Book Interview';
      case 'my-interviews': return 'My Interviews';
      case 'progress': return 'Interview Progress';
      case 'announcements': return 'Announcements';
      case 'password': return 'Change Password';
      case 'students': return 'Students Management';
      case 'technologies': return 'Technologies';
      case 'interviewers': return 'Interviewers';
      case 'cabins': return 'Cabins';
      case 'time-slots': return 'Time Slots';
      case 'interviews': return 'Scheduled Interviews';
      case 'reports': return 'Reports';
      case 'audit-logs': return 'Audit Logs';
      case 'admins': return 'Admins Management';
      case 'roles': return 'Roles & Permissions';
      case 'settings': return 'System Settings';
      case 'backup': return 'Backup & Restore';
      default: return 'Placement Portal';
    }
  };

  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 flex items-center justify-between sticky top-0 z-30 shadow-sm">
      {/* Breadcrumb / Title */}
      <div>
        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <span>Portal</span>
          <span>/</span>
          <span className="text-slate-900 dark:text-white font-semibold">{getBreadcrumbTitle()}</span>
        </div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">{getBreadcrumbTitle()}</h2>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        {/* Search Input */}
        <div className="relative hidden md:block">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search interviews, students..."
            className="pl-9 pr-4 py-1.5 rounded-full text-xs bg-slate-100 dark:bg-slate-800 border-none focus:outline-none focus:ring-2 focus:ring-blue-500 w-52 transition-all"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white"></span>
        </button>

        {/* User Account / Role Badge */}
        {currentUser ? (
          <div className="relative">
            <button
              onClick={() => setShowRoleMenu(!showRoleMenu)}
              className="flex items-center gap-3 pl-2 pr-3 py-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-all"
            >
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-blue-500/30"
              />
              <div className="text-left hidden sm:block">
                <div className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                  {currentUser.name}
                </div>
                <div className="text-[10px] font-semibold text-blue-600 capitalize">
                  {currentUser.role}
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {/* Quick Role Switcher Dropdown */}
            {showRoleMenu && (
              <div className="absolute right-0 mt-2 w-60 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-2 z-50">
                <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">{currentUser.name}</div>
                  <div className="text-[11px] text-slate-500">{currentUser.email}</div>
                </div>

                <div className="py-1">
                  <div className="text-[10px] uppercase font-bold text-slate-400 px-3 py-1">Switch Account Demo:</div>
                  <button
                    onClick={() => { quickLoginAs('student'); setShowRoleMenu(false); }}
                    className="w-full text-left px-3 py-1.5 rounded-lg text-xs hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between font-medium text-slate-700 dark:text-slate-300"
                  >
                    <span className="flex items-center gap-2">
                      <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
                      Student (Rahul)
                    </span>
                    {currentUser.role === 'student' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>}
                  </button>

                  <button
                    onClick={() => { quickLoginAs('admin'); setShowRoleMenu(false); }}
                    className="w-full text-left px-3 py-1.5 rounded-lg text-xs hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between font-medium text-slate-700 dark:text-slate-300"
                  >
                    <span className="flex items-center gap-2">
                      <Shield className="w-3.5 h-3.5 text-blue-600" />
                      Admin (Saideep)
                    </span>
                    {currentUser.role === 'admin' && <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>}
                  </button>

                  <button
                    onClick={() => { quickLoginAs('superadmin'); setShowRoleMenu(false); }}
                    className="w-full text-left px-3 py-1.5 rounded-lg text-xs hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between font-medium text-slate-700 dark:text-slate-300"
                  >
                    <span className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-purple-600" />
                      Super Admin
                    </span>
                    {currentUser.role === 'superadmin' && <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>}
                  </button>
                </div>

                <div className="pt-1 border-t border-slate-100 dark:border-slate-800 mt-1">
                  <button
                    onClick={() => { logout(); setShowRoleMenu(false); }}
                    className="w-full text-left px-3 py-1.5 rounded-lg text-xs hover:bg-rose-50 text-rose-600 font-semibold flex items-center gap-2"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={onOpenAuth}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full text-xs font-semibold shadow-md transition-all"
          >
            Sign In / Register
          </button>
        )}
      </div>
    </header>
  );
};
