import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { ChangePasswordModal } from '../common/ChangePasswordModal';
import { Bell, Search, User, Shield, GraduationCap, ChevronDown, LogOut, KeyRound } from 'lucide-react';

export const Header = ({ currentTab, onOpenAuth }) => {
  const { currentUser, quickLoginAs, logout } = useAuth();
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showChangePassModal, setShowChangePassModal] = useState(false);

  const getBreadcrumbTitle = () => {
    switch (currentTab) {
      case 'dashboard': return 'Dashboard & Approvals';
      case 'profile': return 'Student Profile';
      case 'book': return 'Book Interview Slot';
      case 'my-interviews': return 'My Bookings';
      case 'students': return 'Students Management';
      case 'time-slots': return 'Time Slots Configuration';
      case 'interviews': return 'Schedule & Feedback';
      case 'reports': return 'Reports';
      case 'audit-logs': return 'Audit Logs';
      case 'admins': return 'Admins Management';
      case 'settings': return 'Backup & Settings';
      default: return 'Placement Portal';
    }
  };

  return (
    <>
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

              {/* Quick Role Switcher & Profile Options Dropdown */}
              {showRoleMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-2 z-50">
                  <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                    <div className="text-xs font-bold text-slate-900 dark:text-white">{currentUser.name}</div>
                    <div className="text-[11px] text-slate-500 font-mono">{currentUser.email}</div>
                  </div>

                  <div className="py-1">
                    <button
                      onClick={() => { setShowChangePassModal(true); setShowRoleMenu(false); }}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 font-bold text-blue-600"
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                      Change Password
                    </button>
                  </div>

                  <div className="py-1 border-t border-slate-100 dark:border-slate-800">
                    <div className="text-[10px] uppercase font-bold text-slate-400 px-3 py-1">Quick Switch Account:</div>
                    <button
                      onClick={() => { quickLoginAs('superadmin'); setShowRoleMenu(false); }}
                      className="w-full text-left px-3 py-1.5 rounded-lg text-xs hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between font-medium text-slate-700 dark:text-slate-300"
                    >
                      <span className="flex items-center gap-2">
                        <Shield className="w-3.5 h-3.5 text-purple-600" />
                        Super Admin (saideeppv02)
                      </span>
                    </button>

                    <button
                      onClick={() => { quickLoginAs('admin'); setShowRoleMenu(false); }}
                      className="w-full text-left px-3 py-1.5 rounded-lg text-xs hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between font-medium text-slate-700 dark:text-slate-300"
                    >
                      <span className="flex items-center gap-2">
                        <User className="w-3.5 h-3.5 text-blue-600" />
                        Placement Admin
                      </span>
                    </button>

                    <button
                      onClick={() => { quickLoginAs('student'); setShowRoleMenu(false); }}
                      className="w-full text-left px-3 py-1.5 rounded-lg text-xs hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between font-medium text-slate-700 dark:text-slate-300"
                    >
                      <span className="flex items-center gap-2">
                        <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
                        Student Candidate
                      </span>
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

      <ChangePasswordModal
        isOpen={showChangePassModal}
        onClose={() => setShowChangePassModal(false)}
      />
    </>
  );
};
