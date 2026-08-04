import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Users, UserCheck, Calendar, CheckCircle2, Clock, Code2, ShieldCheck, XCircle, CheckCircle, Hourglass } from 'lucide-react';

export const AdminDashboard = () => {
  const { users, addNotification } = useAuth();
  const { interviews, approveInterview, rejectInterview } = useData();

  const totalStudents = users.filter(u => u.role === 'student').length;
  const activeStudents = users.filter(u => u.role === 'student' && u.status === 'active').length;

  const pendingApprovals = interviews.filter(i => i.status === 'Pending Approval');
  const approvedCount = interviews.filter(i => i.status === 'Approved').length;
  const completedCount = interviews.filter(i => i.status === 'Completed').length;

  const [rejectId, setRejectId] = useState(null);
  const [rejectReason, setRejectReason] = useState('');

  const handleApprove = (id) => {
    approveInterview(id, addNotification);
  };

  const handleConfirmReject = (e) => {
    e.preventDefault();
    if (rejectId) {
      rejectInterview(rejectId, rejectReason, addNotification);
      setRejectId(null);
      setRejectReason('');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
        
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-[11px] font-semibold text-slate-500">Total Registered</span>
          <div className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">{totalStudents}</div>
          <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mt-2">
            <Users className="w-4 h-4" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-[11px] font-semibold text-slate-500">Active Students</span>
          <div className="text-xl font-extrabold text-emerald-600 mt-1">{activeStudents}</div>
          <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mt-2">
            <UserCheck className="w-4 h-4" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-[11px] font-semibold text-slate-500">Pending Approvals</span>
          <div className="text-xl font-extrabold text-amber-600 mt-1">{pendingApprovals.length}</div>
          <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mt-2">
            <Hourglass className="w-4 h-4" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-[11px] font-semibold text-slate-500">Approved Interviews</span>
          <div className="text-xl font-extrabold text-blue-600 mt-1">{approvedCount}</div>
          <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mt-2">
            <Calendar className="w-4 h-4" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-[11px] font-semibold text-slate-500">Completed Rounds</span>
          <div className="text-xl font-extrabold text-indigo-600 mt-1">{completedCount}</div>
          <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mt-2">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-[11px] font-semibold text-slate-500">Technologies</span>
          <div className="text-xl font-extrabold text-rose-600 mt-1">7</div>
          <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mt-2">
            <Code2 className="w-4 h-4" />
          </div>
        </div>

      </div>

      {/* Pending Interview Approvals Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Hourglass className="w-4 h-4 text-amber-500" />
              Pending Student Interview Requests
            </h3>
            <p className="text-xs text-slate-500">Approve or reject candidate interview slot bookings.</p>
          </div>
          <span className="px-3 py-1 bg-amber-50 text-amber-700 font-bold text-xs rounded-full border border-amber-200">
            {pendingApprovals.length} Awaiting Approval
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-xs uppercase font-bold text-slate-400 border-b border-slate-100 dark:border-slate-800">
                <th className="pb-3">Candidate</th>
                <th className="pb-3">Round & Tech</th>
                <th className="pb-3">Duration</th>
                <th className="pb-3">Requested Date & Slot</th>
                <th className="pb-3">Cabin</th>
                <th className="pb-3 text-right">Approval Decision</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {pendingApprovals.length > 0 ? (
                pendingApprovals.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                    <td className="py-4">
                      <div className="font-bold text-slate-900 dark:text-white">{item.studentName}</div>
                      <div className="text-xs text-slate-400 font-mono">{item.studentEmail}</div>
                    </td>
                    <td className="py-4">
                      <div className="font-bold text-blue-600">{item.round}</div>
                      <div className="text-xs text-slate-500 font-medium">{item.technology}</div>
                    </td>
                    <td className="py-4 text-xs font-bold text-slate-600">{item.duration || '30 Mins'}</td>
                    <td className="py-4 text-xs font-semibold text-slate-600">
                      <div>{item.date}</div>
                      <div className="text-[11px] text-blue-600 font-bold">{item.timeSlot}</div>
                    </td>
                    <td className="py-4 text-xs font-semibold text-slate-600">{item.cabin}</td>
                    <td className="py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleApprove(item.id)}
                          className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1"
                        >
                          <CheckCircle className="w-3.5 h-3.5" />
                          Approve
                        </button>
                        <button
                          onClick={() => setRejectId(item.id)}
                          className="px-3 py-1.5 bg-rose-100 hover:bg-rose-200 text-rose-700 font-bold text-xs rounded-xl flex items-center gap-1"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400 text-xs font-medium">
                    No pending interview booking requests at this moment.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reject Reason Modal */}
      {rejectId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Reject Interview Booking</h3>
            <p className="text-xs text-slate-500 mb-4">Specify reason for rejecting this candidate's slot request.</p>

            <form onSubmit={handleConfirmReject} className="space-y-4">
              <textarea
                required
                rows={3}
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="e.g. Requested slot conflicts with panel availability. Please select an alternate time."
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
              ></textarea>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setRejectId(null)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-rose-600 text-white hover:bg-rose-700 rounded-xl shadow-md"
                >
                  Confirm Rejection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
