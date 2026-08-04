import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Users, UserCheck, Calendar, CheckCircle2, Clock, Code2, ShieldAlert } from 'lucide-react';

export const AdminDashboard = () => {
  const { users } = useAuth();
  const { interviews, technologies, interviewers } = useData();

  const totalStudents = users.filter(u => u.role === 'student').length;
  const activeStudents = users.filter(u => u.role === 'student' && u.status === 'active').length;

  return (
    <div className="space-y-6">
      
      {/* Top Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-[11px] font-semibold text-slate-500">Total Students</span>
          <div className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">256</div>
          <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mt-2">
            <Users className="w-4 h-4" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-[11px] font-semibold text-slate-500">Active Students</span>
          <div className="text-xl font-extrabold text-emerald-600 mt-1">200</div>
          <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mt-2">
            <UserCheck className="w-4 h-4" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-[11px] font-semibold text-slate-500">Today's Interviews</span>
          <div className="text-xl font-extrabold text-blue-600 mt-1">12</div>
          <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mt-2">
            <Calendar className="w-4 h-4" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-[11px] font-semibold text-slate-500">Completed</span>
          <div className="text-xl font-extrabold text-indigo-600 mt-1">8</div>
          <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mt-2">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-[11px] font-semibold text-slate-500">Available Slots</span>
          <div className="text-xl font-extrabold text-amber-600 mt-1">18</div>
          <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mt-2">
            <Clock className="w-4 h-4" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-[11px] font-semibold text-slate-500">Technologies</span>
          <div className="text-xl font-extrabold text-rose-600 mt-1">9</div>
          <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mt-2">
            <Code2 className="w-4 h-4" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-[11px] font-semibold text-slate-500">Interviewers</span>
          <div className="text-xl font-extrabold text-cyan-600 mt-1">15</div>
          <div className="w-8 h-8 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center mt-2">
            <UserCheck className="w-4 h-4" />
          </div>
        </div>

      </div>

      {/* Analytics Charts Grid matching Admin wireframe */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Line Chart: Interviews Overview (Scheduled vs Completed) */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Interviews Overview</h3>
              <p className="text-xs text-slate-500">Scheduled vs Completed interviews over past 7 days</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-semibold">
              <span className="flex items-center gap-1 text-blue-600">
                <span className="w-3 h-0.5 bg-blue-600 rounded"></span> Scheduled
              </span>
              <span className="flex items-center gap-1 text-emerald-600">
                <span className="w-3 h-0.5 bg-emerald-600 rounded"></span> Completed
              </span>
            </div>
          </div>

          {/* Interactive SVG Chart */}
          <div className="h-64 w-full pt-4">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 500 200">
              {/* Grid Lines */}
              <line x1="0" y1="40" x2="500" y2="40" stroke="#e2e8f0" strokeDasharray="4 4" />
              <line x1="0" y1="90" x2="500" y2="90" stroke="#e2e8f0" strokeDasharray="4 4" />
              <line x1="0" y1="140" x2="500" y2="140" stroke="#e2e8f0" strokeDasharray="4 4" />
              <line x1="0" y1="190" x2="500" y2="190" stroke="#cbd5e1" />

              {/* Path 1: Scheduled (Blue) */}
              <path
                d="M 20,150 Q 100,60 180,120 T 340,70 T 480,110"
                fill="none"
                stroke="#2563eb"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Path 2: Completed (Emerald) */}
              <path
                d="M 20,180 Q 100,110 180,150 T 340,110 T 480,80"
                fill="none"
                stroke="#10b981"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Data Points */}
              <circle cx="20" cy="150" r="4" fill="#2563eb" />
              <circle cx="100" cy="60" r="4" fill="#2563eb" />
              <circle cx="180" cy="120" r="4" fill="#2563eb" />
              <circle cx="260" cy="90" r="4" fill="#2563eb" />
              <circle cx="340" cy="70" r="4" fill="#2563eb" />
              <circle cx="420" cy="130" r="4" fill="#2563eb" />
              <circle cx="480" cy="110" r="4" fill="#2563eb" />

              <circle cx="20" cy="180" r="4" fill="#10b981" />
              <circle cx="100" cy="110" r="4" fill="#10b981" />
              <circle cx="180" cy="150" r="4" fill="#10b981" />
              <circle cx="260" cy="130" r="4" fill="#10b981" />
              <circle cx="340" cy="110" r="4" fill="#10b981" />
              <circle cx="420" cy="90" r="4" fill="#10b981" />
              <circle cx="480" cy="80" r="4" fill="#10b981" />
            </svg>

            {/* X Axis Labels */}
            <div className="flex justify-between text-[11px] font-semibold text-slate-400 mt-2 px-2">
              <span>3 May</span>
              <span>4 May</span>
              <span>5 May</span>
              <span>6 May</span>
              <span>7 May</span>
              <span>8 May</span>
              <span>9 May</span>
            </div>
          </div>
        </div>

        {/* Donut Chart: Interviews by Technology */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Interviews by Technology</h3>
            <p className="text-xs text-slate-500">Distribution across tech stacks</p>
          </div>

          <div className="relative my-4 flex justify-center items-center">
            {/* SVG Donut */}
            <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-blue-600"
                strokeWidth="5"
                strokeDasharray="44 100"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-amber-500"
                strokeWidth="5"
                strokeDasharray="22 100"
                strokeDashoffset="-44"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-emerald-500"
                strokeWidth="5"
                strokeDasharray="11 100"
                strokeDashoffset="-66"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-purple-500"
                strokeWidth="5"
                strokeDasharray="11 100"
                strokeDashoffset="-77"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-slate-300"
                strokeWidth="5"
                strokeDasharray="12 100"
                strokeDashoffset="-88"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>

            <div className="absolute flex flex-col items-center text-center">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-white">45</span>
              <span className="text-[10px] uppercase font-bold text-slate-400">Total</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span> Python (20)</div>
            <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Java (10)</div>
            <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Selenium (5)</div>
            <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span> AWS (5)</div>
          </div>
        </div>

      </div>

    </div>
  );
};
