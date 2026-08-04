import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { JoinMeetingModal } from '../common/JoinMeetingModal';
import { Video, CalendarCheck, Search } from 'lucide-react';

export const MyInterviews = () => {
  const { currentUser } = useAuth();
  const { interviews } = useData();

  const [activeTab, setActiveTab] = useState('All'); // All | Scheduled | Completed | Pending | Cancelled
  const [selectedMeeting, setSelectedMeeting] = useState(null);

  const studentInterviews = interviews.filter(
    i => i.studentId === currentUser?.id || i.studentEmail === currentUser?.email
  );

  const filteredInterviews = studentInterviews.filter(i => {
    if (activeTab === 'All') return true;
    return i.status.toLowerCase() === activeTab.toLowerCase();
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold border border-emerald-200">Completed</span>;
      case 'Scheduled':
        return <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold border border-blue-200">Scheduled</span>;
      case 'Pending':
        return <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-600 text-xs font-bold border border-amber-200">Pending</span>;
      case 'Cancelled':
        return <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-600 text-xs font-bold border border-rose-200">Cancelled</span>;
      default:
        return <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold">{status}</span>;
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">My Interviews</h2>
          <p className="text-xs text-slate-500 mt-0.5">Track your upcoming and historical interview evaluation rounds.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 overflow-x-auto pb-1">
        {['All', 'Scheduled', 'Completed', 'Pending', 'Cancelled'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-xs font-bold transition-all border-b-2 whitespace-nowrap ${
              activeTab === tab
                ? 'border-blue-600 text-blue-600 font-extrabold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-xs uppercase font-bold text-slate-400 border-b border-slate-100 dark:border-slate-800">
              <th className="pb-3">Round</th>
              <th className="pb-3">Technology</th>
              <th className="pb-3">Interviewer</th>
              <th className="pb-3">Date & Time</th>
              <th className="pb-3">Cabin</th>
              <th className="pb-3">Status</th>
              <th className="pb-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredInterviews.length > 0 ? (
              filteredInterviews.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-4 font-bold text-slate-900 dark:text-white">{item.round}</td>
                  <td className="py-4 font-semibold text-slate-600 dark:text-slate-300">{item.technology}</td>
                  <td className="py-4 text-slate-700 dark:text-slate-300 font-medium">{item.interviewer}</td>
                  <td className="py-4 text-xs font-semibold text-slate-500">
                    <div>{item.date}</div>
                    <div className="text-[11px] text-blue-600">{item.timeSlot}</div>
                  </td>
                  <td className="py-4 text-xs font-semibold text-slate-600 dark:text-slate-300">{item.cabin}</td>
                  <td className="py-4">{getStatusBadge(item.status)}</td>
                  <td className="py-4 text-right">
                    {item.status === 'Scheduled' || item.status === 'Completed' ? (
                      <button
                        onClick={() => setSelectedMeeting(item)}
                        className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all shadow-md shadow-blue-500/20 inline-flex items-center gap-1.5"
                      >
                        <Video className="w-3.5 h-3.5" />
                        Join Room
                      </button>
                    ) : (
                      <span className="text-xs text-slate-400 italic">Awaiting Confirmation</span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="py-8 text-center text-slate-400 text-xs font-medium">
                  No interviews found under the "{activeTab}" filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <JoinMeetingModal
        isOpen={!!selectedMeeting}
        onClose={() => setSelectedMeeting(null)}
        interview={selectedMeeting}
      />

    </div>
  );
};
