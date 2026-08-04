import React, { useState } from 'react';
import { DatabaseBackup, Download, Upload, Trash2, CheckCircle2 } from 'lucide-react';

export const SystemSettings = () => {
  const [msg, setMsg] = useState('');

  const handleExportBackup = () => {
    const data = {
      users: localStorage.getItem('placement_users'),
      interviews: localStorage.getItem('placement_interviews'),
      techs: localStorage.getItem('placement_techs'),
      announcements: localStorage.getItem('placement_announcements'),
      feedbacks: localStorage.getItem('placement_feedbacks'),
      logs: localStorage.getItem('placement_logs')
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `placement_portal_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();

    setMsg('System state JSON backup downloaded successfully.');
    setTimeout(() => setMsg(''), 3000);
  };

  const handleResetSystem = () => {
    if (window.confirm('Are you sure you want to reset all portal data to initial defaults?')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">System Settings & Data Backup</h2>
          <p className="text-xs text-slate-500">Manage client-side data persistence & system restore</p>
        </div>
        <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
          <DatabaseBackup className="w-5 h-5" />
        </div>
      </div>

      {msg && (
        <div className="p-3 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{msg}</span>
        </div>
      )}

      <div className="space-y-4">
        {/* Backup */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">Download Database Backup</h4>
            <p className="text-xs text-slate-500 mt-0.5">Export entire system state (students, interviews, logs) into a JSON backup file.</p>
          </div>
          <button
            onClick={handleExportBackup}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-md shrink-0"
          >
            <Download className="w-4 h-4" />
            Backup JSON
          </button>
        </div>

        {/* Reset */}
        <div className="p-5 rounded-2xl bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 flex items-center justify-between">
          <div>
            <h4 className="font-bold text-sm text-rose-900 dark:text-rose-300">Reset System Database</h4>
            <p className="text-xs text-rose-700 dark:text-rose-400 mt-0.5">Wipe all local data and restore initial default demo records.</p>
          </div>
          <button
            onClick={handleResetSystem}
            className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-md shrink-0"
          >
            <Trash2 className="w-4 h-4" />
            Reset State
          </button>
        </div>
      </div>
    </div>
  );
};
