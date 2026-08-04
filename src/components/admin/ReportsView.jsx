import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { FileText, Download, FileSpreadsheet, Filter } from 'lucide-react';

export const ReportsView = () => {
  const { interviews } = useData();

  const [reportType, setReportType] = useState('Daily Report');
  const [reportDate, setReportDate] = useState('2026-05-09');
  const [downloadMsg, setDownloadMsg] = useState('');

  const reportRows = [
    { tech: 'Python', total: 6, completed: 4, pending: 2, cancelled: 0 },
    { tech: 'Java', total: 3, completed: 2, pending: 1, cancelled: 0 },
    { tech: 'Selenium', total: 2, completed: 1, pending: 1, cancelled: 0 },
    { tech: 'AWS', total: 1, completed: 1, pending: 0, cancelled: 0 },
  ];

  const handleExportPdf = () => {
    setDownloadMsg('Generated Placement_Report_2026-05-09.pdf file');
    setTimeout(() => setDownloadMsg(''), 3000);
  };

  const handleExportExcel = () => {
    setDownloadMsg('Generated Placement_Report_2026-05-09.xlsx file');
    setTimeout(() => setDownloadMsg(''), 3000);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Placement Reports & Analytics</h2>
        <p className="text-xs text-slate-500">Dashboard / Reports</p>
      </div>

      {downloadMsg && (
        <div className="p-3 bg-blue-50 text-blue-700 text-xs font-bold rounded-xl flex items-center gap-2">
          <Download className="w-4 h-4 text-blue-600" />
          <span>{downloadMsg}</span>
        </div>
      )}

      {/* Filter Controls Bar matching wireframe */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Report Type</label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold bg-white dark:bg-slate-800"
            >
              <option value="Daily Report">Daily Report</option>
              <option value="Weekly Report">Weekly Report</option>
              <option value="Monthly Report">Monthly Report</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Date</label>
            <input
              type="date"
              value={reportDate}
              onChange={(e) => setReportDate(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold bg-white dark:bg-slate-800"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md">
            Generate
          </button>
          <button onClick={handleExportPdf} className="px-3 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl flex items-center gap-1">
            <FileText className="w-3.5 h-3.5" /> Export PDF
          </button>
          <button onClick={handleExportExcel} className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl flex items-center gap-1">
            <FileSpreadsheet className="w-3.5 h-3.5" /> Export Excel
          </button>
        </div>
      </div>

      {/* Overview Stat Chips */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
          <span className="text-xs text-slate-500 font-semibold">Total Interviews</span>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">12</div>
        </div>
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900">
          <span className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">Completed</span>
          <div className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-400 mt-1">8</div>
        </div>
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900">
          <span className="text-xs text-amber-700 dark:text-amber-400 font-semibold">Pending</span>
          <div className="text-2xl font-extrabold text-amber-700 dark:text-amber-400 mt-1">4</div>
        </div>
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900">
          <span className="text-xs text-rose-700 dark:text-rose-400 font-semibold">Cancelled</span>
          <div className="text-2xl font-extrabold text-rose-700 dark:text-rose-400 mt-1">0</div>
        </div>
      </div>

      {/* Breakdown Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-xs uppercase font-bold text-slate-400 border-b border-slate-100 dark:border-slate-800">
              <th className="pb-3">Technology</th>
              <th className="pb-3">Total</th>
              <th className="pb-3">Completed</th>
              <th className="pb-3">Pending</th>
              <th className="pb-3">Cancelled</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-semibold">
            {reportRows.map((r, idx) => (
              <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                <td className="py-3.5 text-slate-900 dark:text-white font-bold">{r.tech}</td>
                <td className="py-3.5 text-slate-700 dark:text-slate-300">{r.total}</td>
                <td className="py-3.5 text-emerald-600">{r.completed}</td>
                <td className="py-3.5 text-amber-600">{r.pending}</td>
                <td className="py-3.5 text-rose-600">{r.cancelled}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};
