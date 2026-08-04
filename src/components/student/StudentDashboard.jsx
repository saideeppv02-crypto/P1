import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { JoinMeetingModal } from '../common/JoinMeetingModal';
import { Calendar, CheckCircle2, Clock, Hourglass, Video, ArrowRight, CheckCircle, ChevronRight } from 'lucide-react';

export const StudentDashboard = ({ onNavigate }) => {
  const { currentUser } = useAuth();
  const { interviews, announcements } = useData();
  const [selectedMeeting, setSelectedMeeting] = useState(null);

  // Filter student interviews
  const studentInterviews = interviews.filter(
    i => i.studentId === currentUser?.id || i.studentEmail === currentUser?.email
  );

  const todayInterviews = studentInterviews.filter(i => i.status === 'Scheduled' || i.status === 'Completed');
  const upcomingInterviews = studentInterviews.filter(i => i.status === 'Scheduled');
  const completedInterviews = studentInterviews.filter(i => i.status === 'Completed');
  const pendingInterviews = studentInterviews.filter(i => i.status === 'Pending');

  const mainTodayInterview = studentInterviews[0] || {
    round: 'L1 Technical Interview',
    technology: 'Python',
    interviewer: 'Amit Verma',
    cabin: 'Cabin 1',
    timeSlot: '09:00 AM - 09:30 AM'
  };

  const progressSteps = [
    { round: 'L1 Technical', status: 'Completed', detail: 'Python Fundamentals' },
    { round: 'L2 Technical', status: 'Scheduled', detail: 'Advanced Problem Solving' },
    { round: 'L3 Technical', status: 'Pending', detail: 'System Design & Code Quality' },
    { round: 'HR Round', status: 'Pending', detail: 'Culture & Expectations' },
    { round: 'Manager Round', status: 'Pending', detail: 'Final Leadership Fit' }
  ];

  return (
    <div className="space-y-6">
      
      {/* Top 4 Stat Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Today's Interviews */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500">Today's Interviews</span>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">1</div>
            <button onClick={() => onNavigate('my-interviews')} className="text-xs font-bold text-blue-600 hover:underline mt-2 inline-block">
              View Details
            </button>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        {/* Upcoming Interviews */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500">Upcoming Interviews</span>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">{upcomingInterviews.length || 2}</div>
            <button onClick={() => onNavigate('my-interviews')} className="text-xs font-bold text-emerald-600 hover:underline mt-2 inline-block">
              View Details
            </button>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        {/* Completed Interviews */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500">Completed Interviews</span>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">{completedInterviews.length || 3}</div>
            <button onClick={() => onNavigate('my-interviews')} className="text-xs font-bold text-purple-600 hover:underline mt-2 inline-block">
              View Details
            </button>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        {/* Pending Interviews */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500">Pending Interviews</span>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">{pendingInterviews.length || 1}</div>
            <button onClick={() => onNavigate('my-interviews')} className="text-xs font-bold text-amber-600 hover:underline mt-2 inline-block">
              View Details
            </button>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Hourglass className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Today's & Upcoming */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Today's Interview Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center justify-between">
              <span>Today's Interview</span>
              <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold">Live Session</span>
            </h3>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50/50 dark:from-slate-800 dark:to-slate-800/50 rounded-2xl p-5 border border-blue-100 dark:border-slate-700">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-lg font-extrabold text-blue-700 dark:text-blue-400">
                    {mainTodayInterview.round}
                  </h4>
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-blue-100 text-blue-800 text-xs font-bold mt-1">
                    {mainTodayInterview.technology}
                  </span>
                  <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-3 space-y-1">
                    <div>Time: <span className="text-slate-900 dark:text-white font-bold">{mainTodayInterview.timeSlot}</span></div>
                    <div>Interviewer: <span className="text-slate-900 dark:text-white font-bold">{mainTodayInterview.interviewer}</span></div>
                    <div>Cabin: <span className="text-slate-900 dark:text-white font-bold">{mainTodayInterview.cabin}</span></div>
                  </div>
                </div>

                <div className="flex flex-col justify-end">
                  <button
                    onClick={() => setSelectedMeeting(mainTodayInterview)}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2"
                  >
                    <Video className="w-4 h-4" />
                    Join Meeting
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Upcoming Interviews Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Upcoming Interviews</h3>
            
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <h5 className="font-bold text-sm text-slate-900 dark:text-white">L2 Technical Interview</h5>
                  <p className="text-xs text-slate-500">Python • 10 May 2026, 10:00 AM - 10:30 AM • Cabin 2</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold">Scheduled</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <h5 className="font-bold text-sm text-slate-900 dark:text-white">HR Round</h5>
                  <p className="text-xs text-slate-500">Culture & HR • 12 May 2026, 02:00 PM - 02:30 PM • Cabin 1</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold">Scheduled</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Interview Progress Timeline */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Interview Progress</h3>
              <span className="text-xs font-semibold text-blue-600 cursor-pointer hover:underline" onClick={() => onNavigate('progress')}>
                View Full Progress
              </span>
            </div>

            {/* Vertical Stepper */}
            <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-700">
              {progressSteps.map((step, idx) => (
                <div key={idx} className="relative flex items-start gap-3">
                  <div className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    step.status === 'Completed' ? 'bg-emerald-500 text-white ring-4 ring-emerald-100' :
                    (step.status === 'Scheduled' ? 'bg-blue-600 text-white ring-4 ring-blue-100' : 'bg-slate-200 text-slate-500')
                  }`}>
                    {step.status === 'Completed' ? '✓' : idx + 1}
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900 dark:text-white">{step.round}</h5>
                    <p className="text-[11px] text-slate-500">{step.detail}</p>
                    <span className={`inline-block text-[10px] font-bold mt-0.5 ${
                      step.status === 'Completed' ? 'text-emerald-600' :
                      (step.status === 'Scheduled' ? 'text-blue-600' : 'text-slate-400')
                    }`}>
                      {step.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Announcements Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Announcements</h3>
              <button onClick={() => onNavigate('announcements')} className="text-xs font-bold text-blue-600 hover:underline">
                View All
              </button>
            </div>

            <div className="space-y-3">
              {announcements.slice(0, 2).map((item) => (
                <div key={item.id} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-bold text-slate-900 dark:text-white">{item.title}</span>
                    <span className="text-[10px] text-slate-400">{item.date}</span>
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-2">{item.content}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      <JoinMeetingModal
        isOpen={!!selectedMeeting}
        onClose={() => setSelectedMeeting(null)}
        interview={selectedMeeting}
      />

    </div>
  );
};
