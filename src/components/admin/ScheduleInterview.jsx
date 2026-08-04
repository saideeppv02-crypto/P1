import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Calendar, CheckCircle2, User, Code2, UserCheck, MapPin, Clock } from 'lucide-react';

export const ScheduleInterview = () => {
  const { users } = useAuth();
  const { technologies, interviewers, cabins, timeSlots, bookInterview } = useData();

  const students = users.filter(u => u.role === 'student');

  const [studentId, setStudentId] = useState(students[0]?.id || '');
  const [tech, setTech] = useState('Python');
  const [interviewer, setInterviewer] = useState('Amit Verma');
  const [cabin, setCabin] = useState('Cabin 1');
  const [date, setDate] = useState('2026-05-16');
  const [slot, setSlot] = useState('09:00 AM - 09:30 AM');
  const [round, setRound] = useState('L1 Technical');

  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const st = students.find(s => s.id === studentId) || students[0];
    bookInterview({
      studentId: st.id,
      studentName: st.name,
      studentEmail: st.email,
      round,
      technology: tech,
      interviewer,
      cabin,
      date,
      timeSlot: slot
    });
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="max-w-xl mx-auto bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
      <div>
        <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Schedule Interview</h3>
        <p className="text-xs text-slate-500">Dashboard / Interviews / Schedule</p>
      </div>

      {success && (
        <div className="p-3 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Interview scheduled successfully!</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Student</label>
          <select
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
          >
            {students.map(s => (
              <option key={s.id} value={s.id}>{s.name} ({s.email})</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Technology</label>
          <select
            value={tech}
            onChange={(e) => setTech(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
          >
            {technologies.map(t => (
              <option key={t.id} value={t.name}>{t.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Interviewer</label>
          <select
            value={interviewer}
            onChange={(e) => setInterviewer(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
          >
            {interviewers.map(i => (
              <option key={i.id} value={i.name}>{i.name} ({i.role})</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Cabin</label>
          <select
            value={cabin}
            onChange={(e) => setCabin(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
          >
            {cabins.map(c => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Time Slot</label>
          <select
            value={slot}
            onChange={(e) => setSlot(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
          >
            {timeSlots.map((s, idx) => (
              <option key={idx} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all shadow-md shadow-blue-500/20"
        >
          Schedule Interview
        </button>
      </form>
    </div>
  );
};
