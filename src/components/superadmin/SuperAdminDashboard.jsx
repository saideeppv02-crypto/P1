import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Shield, UserCheck, Activity, Users, Database, FileText, History, Megaphone } from 'lucide-react';

export const SuperAdminDashboard = () => {
  const { users } = useAuth();
  const { auditLogs } = useData();

  const totalAdmins = users.filter(u => u.role === 'admin' || u.role === 'superadmin').length;
  const activeAdmins = users.filter(u => (u.role === 'admin' || u.role === 'superadmin') && u.status === 'active').length;

  return (
    <div className="space-y-6">
      
      {/* Top 4 Stat Cards matching Super Admin wireframe */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500">Total Admins</span>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">{totalAdmins || 8}</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <Shield className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500">Active Admins</span>
            <div className="text-2xl font-extrabold text-emerald-600 mt-1">{activeAdmins || 7}</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <UserCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500">System Uptime</span>
            <div className="text-2xl font-extrabold text-blue-600 mt-1">99.9%</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Activity className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500">Total System Users</span>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">356</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Grid: System Overview Stats & Recent Audit Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* System Overview Details */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-bold text-base text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800">
            System Infrastructure Overview
          </h3>

          <div className="space-y-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Database className="w-5 h-5 text-blue-600" />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">Database Storage Size</span>
              </div>
              <span className="text-xs font-extrabold text-slate-900 dark:text-white">120.45 MB</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-purple-600" />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">Total System Interviews</span>
              </div>
              <span className="text-xs font-extrabold text-slate-900 dark:text-white">1,256</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Megaphone className="w-5 h-5 text-amber-600" />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">Total Announcements</span>
              </div>
              <span className="text-xs font-extrabold text-slate-900 dark:text-white">34</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <History className="w-5 h-5 text-emerald-600" />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">Total Audit Logs</span>
              </div>
              <span className="text-xs font-extrabold text-slate-900 dark:text-white">8,542</span>
            </div>
          </div>
        </div>

        {/* Recent Audit Logs Feed matching wireframe */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Recent Audit Logs</h3>
            <span className="text-xs text-blue-600 font-semibold cursor-pointer">View All</span>
          </div>

          <div className="space-y-4">
            {auditLogs.slice(0, 4).map((log) => (
              <div key={log.id} className="flex items-start gap-3 text-xs">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 mt-1 shrink-0 ring-4 ring-emerald-100"></div>
                <div className="flex-1">
                  <p className="font-bold text-slate-900 dark:text-white">{log.text}</p>
                  <span className="text-[10px] text-slate-400 font-semibold">{log.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
