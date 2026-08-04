import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Calendar, CheckCircle2, Clock, Hourglass, Bell, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

export const StudentDashboard = ({ onNavigate }) => {
  const { currentUser, notifications } = useAuth();
  const { interviews, announcements } = useData();

  // Student specific notifications & interviews
  const studentEmail = currentUser?.email?.toLowerCase() || '';
  const myNotifications = notifications.filter(n => n.userEmail?.toLowerCase() === studentEmail);

  const studentInterviews = interviews.filter(
    i => i.studentEmail?.toLowerCase() === studentEmail || i.studentId === currentUser?.id
  );

  const approvedInterviews = studentInterviews.filter(i => i.status === 'Approved');
  const pendingInterviews = studentInterviews.filter(i => i.status === 'Pending Approval');
  const completedInterviews = studentInterviews.filter(i => i.status === 'Completed');
  const rejectedInterviews = studentInterviews.filter(i => i.status === 'Rejected');

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Approved':
        return <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold border border-emerald-200">Approved by Admin</span>;
      case 'Pending Approval':
        return <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-600 text-xs font-bold border border-amber-200">Pending Approval</span>;
      case 'Completed':
        return <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold border border-blue-200">Completed</span>;
      case 'Rejected':
        return <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-600 text-xs font-bold border border-rose-200">Rejected</span>;
      default:
        return <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold">{status}</span>;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Important Notification Alert Banner if any approval */}
      {myNotifications.length > 0 && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl shadow-sm text-emerald-900 text-xs space-y-2">
          <div className="flex items-center gap-2 font-bold text-sm text-emerald-800">
            <Bell className="w-4 h-4 text-emerald-600 animate-bounce" />
            <span>Administrator Notifications</span>
          </div>
          {myNotifications.slice(0, 2).map((n) => (
            <div key={n.id} className="p-2.5 bg-white rounded-xl border border-emerald-100 font-medium flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">{n.message}</p>
                <span className="text-[10px] text-slate-400">{n.date}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Top 4 Stat Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500">Approved Interviews</span>
            <div className="text-2xl font-extrabold text-emerald-600 mt-1">{approvedInterviews.length}</div>
            <button onClick={() => onNavigate('my-interviews')} className="text-xs font-bold text-emerald-600 hover:underline mt-2 inline-block">
              View Schedule
            </button>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500">Pending Approval</span>
            <div className="text-2xl font-extrabold text-amber-600 mt-1">{pendingInterviews.length}</div>
            <button onClick={() => onNavigate('my-interviews')} className="text-xs font-bold text-amber-600 hover:underline mt-2 inline-block">
              Check Status
            </button>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Hourglass className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500">Completed Interviews</span>
            <div className="text-2xl font-extrabold text-blue-600 mt-1">{completedInterviews.length}</div>
            <button onClick={() => onNavigate('my-interviews')} className="text-xs font-bold text-blue-600 hover:underline mt-2 inline-block">
              View Feedback
            </button>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500">Rejected Requests</span>
            <div className="text-2xl font-extrabold text-rose-600 mt-1">{rejectedInterviews.length}</div>
            <button onClick={() => onNavigate('book')} className="text-xs font-bold text-rose-600 hover:underline mt-2 inline-block">
              Re-book Slot
            </button>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
            <XCircle className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: My Booked Interviews */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">My Interview Booking Requests</h3>
              <button
                onClick={() => onNavigate('book')}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md"
              >
                + Book New Slot
              </button>
            </div>

            <div className="space-y-3">
              {studentInterviews.length > 0 ? (
                studentInterviews.map((item) => (
                  <div key={item.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h5 className="font-bold text-sm text-slate-900 dark:text-white">{item.round} ({item.technology})</h5>
                        <span className="text-[10px] bg-slate-200 px-2 py-0.5 rounded font-semibold text-slate-700">{item.duration || '30 Mins'}</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        Date: <strong>{item.date}</strong> • Slot: <strong>{item.timeSlot}</strong> • Cabin: <strong>{item.cabin}</strong>
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">Interviewer: {item.interviewer}</p>
                    </div>

                    <div>
                      {getStatusBadge(item.status)}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-slate-400 text-xs">
                  No interview slots booked yet. Click "+ Book New Slot" to choose a timing.
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Right Column: Announcements */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Placement Announcements</h3>

            <div className="space-y-3">
              {announcements.map((item) => (
                <div key={item.id} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-bold text-slate-900 dark:text-white">{item.title}</span>
                    <span className="text-[10px] text-slate-400">{item.date}</span>
                  </div>
                  <p className="text-xs text-slate-500">{item.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
