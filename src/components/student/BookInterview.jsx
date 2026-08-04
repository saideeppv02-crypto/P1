import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import confetti from 'canvas-confetti';
import { Calendar, CheckCircle2, Clock, MapPin, UserCheck, Code2, AlertCircle } from 'lucide-react';

export const BookInterview = ({ onBookSuccess }) => {
  const { currentUser } = useAuth();
  const { technologies, interviewers, cabins, timeSlots, bookInterview } = useData();

  const [selectedTech, setSelectedTech] = useState('Python');
  const [selectedInterviewer, setSelectedInterviewer] = useState('Amit Verma (Python Developer)');
  const [selectedCabin, setSelectedCabin] = useState('Cabin 1');
  const [selectedDate, setSelectedDate] = useState('2026-05-15');
  const [selectedSlot, setSelectedSlot] = useState('08:30 AM - 09:00 AM');
  const [round, setRound] = useState('L1 Technical');
  
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  // Sample booked slots simulation for demo
  const bookedSlots = ['09:00 AM - 09:30 AM', '10:30 AM - 11:00 AM'];

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!selectedSlot) {
      setError('Please select an available time slot.');
      return;
    }

    try {
      bookInterview({
        studentId: currentUser?.id || 'usr_student_1',
        studentName: currentUser?.name || 'Rahul Sharma',
        studentEmail: currentUser?.email || 'rahul@gmail.com',
        round,
        technology: selectedTech,
        interviewer: selectedInterviewer.split(' (')[0],
        cabin: selectedCabin,
        date: selectedDate,
        timeSlot: selectedSlot
      });

      // Confetti effect
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      setIsSuccess(true);
      if (onBookSuccess) onBookSuccess();
    } catch (err) {
      setError(err.message || 'Failed to book interview.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-md">
      
      <div className="flex items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-800 mb-6">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Book Interview Slot</h2>
          <p className="text-xs text-slate-500 mt-1">Select tech stack, interviewer, cabin, and available time slot.</p>
        </div>
        <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
          <Calendar className="w-5 h-5" />
        </div>
      </div>

      {isSuccess ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Interview Booked Successfully!</h3>
          <p className="text-sm text-slate-500 mt-2 mb-6">
            Your {round} for <strong>{selectedTech}</strong> has been scheduled with <strong>{selectedInterviewer}</strong> on <strong>{selectedDate}</strong> at <strong>{selectedSlot}</strong> in <strong>{selectedCabin}</strong>.
          </p>
          <button
            onClick={() => setIsSuccess(false)}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm shadow-md"
          >
            Book Another Slot
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              <span>{error}</span>
            </div>
          )}

          {/* Round Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1.5">Interview Round</label>
            <select
              value={round}
              onChange={(e) => setRound(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white dark:bg-slate-800"
            >
              <option value="L1 Technical">L1 Technical Interview</option>
              <option value="L2 Technical">L2 Technical Interview</option>
              <option value="L3 Technical">L3 Technical Interview</option>
              <option value="HR Round">HR & Culture Round</option>
              <option value="Manager Round">Manager / Leadership Round</option>
            </select>
          </div>

          {/* Technology */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1.5 flex items-center gap-1.5">
              <Code2 className="w-4 h-4 text-blue-600" />
              Technology
            </label>
            <select
              value={selectedTech}
              onChange={(e) => setSelectedTech(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white dark:bg-slate-800"
            >
              {technologies.map(t => (
                <option key={t.id} value={t.name}>{t.name} ({t.category})</option>
              ))}
            </select>
          </div>

          {/* Interviewer */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1.5 flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-purple-600" />
              Interviewer
            </label>
            <select
              value={selectedInterviewer}
              onChange={(e) => setSelectedInterviewer(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white dark:bg-slate-800"
            >
              {interviewers.map(i => (
                <option key={i.id} value={`${i.name} (${i.role})`}>{i.name} ({i.role})</option>
              ))}
            </select>
          </div>

          {/* Cabin */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1.5 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-600" />
              Cabin Location
            </label>
            <select
              value={selectedCabin}
              onChange={(e) => setSelectedCabin(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white dark:bg-slate-800"
            >
              {cabins.map(c => (
                <option key={c.id} value={c.name}>{c.name} - {c.floor}</option>
              ))}
            </select>
          </div>

          {/* Select Date */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1.5 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-amber-600" />
              Select Date
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white dark:bg-slate-800"
            />
          </div>

          {/* Select Time Slot Chips */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-2 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-blue-600" />
              Select Time Slot
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {timeSlots.map((slot, idx) => {
                const isBooked = bookedSlots.includes(slot);
                const isSelected = selectedSlot === slot;

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isBooked}
                    onClick={() => setSelectedSlot(slot)}
                    className={`p-2.5 rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center border ${
                      isBooked
                        ? 'bg-rose-50 text-rose-400 border-rose-200 cursor-not-allowed opacity-75'
                        : (isSelected
                            ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/30 ring-2 ring-blue-300'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-blue-50 hover:border-blue-300')
                    }`}
                  >
                    <span>{slot}</span>
                    <span className={`text-[10px] font-semibold mt-1 uppercase ${
                      isBooked ? 'text-rose-500' : (isSelected ? 'text-blue-100' : 'text-emerald-600')
                    }`}>
                      {isBooked ? 'Booked' : (isSelected ? 'Selected' : 'Available')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-2xl text-sm transition-all shadow-lg shadow-blue-500/25 mt-4"
          >
            Book Interview
          </button>

        </form>
      )}

    </div>
  );
};
