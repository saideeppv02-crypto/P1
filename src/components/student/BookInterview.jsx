import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import confetti from 'canvas-confetti';
import { Calendar, CheckCircle2, Clock, MapPin, UserCheck, Code2, AlertCircle, Hourglass, Info } from 'lucide-react';

export const BookInterview = ({ onBookSuccess }) => {
  const { currentUser } = useAuth();
  const { technologies, interviewers, cabins, slots30Min, slots1Hour, disabledSlots, interviews, bookInterview } = useData();

  const [duration, setDuration] = useState('30 Minutes'); // '30 Minutes' | '1 Hour'
  const [selectedTech, setSelectedTech] = useState('Python');
  const [selectedInterviewer, setSelectedInterviewer] = useState('Amit Verma');
  const [selectedCabin, setSelectedCabin] = useState('Cabin 1');
  const [selectedDate, setSelectedDate] = useState('2026-05-15');
  const [selectedSlot, setSelectedSlot] = useState('08:30 AM - 09:00 AM');
  const [round, setRound] = useState('L1 Technical');
  
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const currentSlots = duration === '30 Minutes' ? slots30Min : slots1Hour;

  // Real-time calculation of booked slots for the selected date & cabin
  const occupiedSlots = interviews
    .filter(i => i.date === selectedDate && i.cabin === selectedCabin && i.status !== 'Rejected')
    .map(i => i.timeSlot);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!selectedSlot) {
      setError('Please select an available time slot.');
      return;
    }

    if (occupiedSlots.includes(selectedSlot)) {
      setError(`Slot "${selectedSlot}" is already filled. Please pick another slot.`);
      return;
    }

    if (disabledSlots.includes(selectedSlot)) {
      setError(`Slot "${selectedSlot}" is currently disabled by Admin.`);
      return;
    }

    try {
      bookInterview({
        studentId: currentUser?.id || `usr_${Date.now()}`,
        studentName: currentUser?.name || 'Candidate',
        studentEmail: currentUser?.email || 'student@gmail.com',
        round,
        technology: selectedTech,
        interviewer: selectedInterviewer,
        cabin: selectedCabin,
        date: selectedDate,
        timeSlot: selectedSlot,
        duration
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
      setError(err.message || 'Failed to book interview slot.');
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-md">
      
      <div className="flex items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-800 mb-6">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Book Interview Slot</h2>
          <p className="text-xs text-slate-500 mt-1">
            Choose duration (30 mins / 1 hour), cabin, and available time slots. Admin approval required.
          </p>
        </div>
        <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
          <Calendar className="w-5 h-5" />
        </div>
      </div>

      {isSuccess ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
            <Hourglass className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Request Submitted for Admin Approval!</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 mb-6 max-w-lg mx-auto">
            Your {round} request for <strong>{selectedTech}</strong> on <strong>{selectedDate}</strong> at <strong>{selectedSlot}</strong> in <strong>{selectedCabin}</strong> has been sent to Administrator (`saideeppv02@gmail.com`).
          </p>
          <div className="p-3 bg-blue-50 text-blue-800 text-xs font-semibold rounded-xl max-w-md mx-auto mb-6">
            💡 You will receive a notification alert once Admin approves your interview!
          </div>
          <button
            onClick={() => setIsSuccess(false)}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm shadow-md"
          >
            Book Another Interview
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Slot Duration Switch (30 mins vs 1 Hour) */}
          <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-2">
              Step 1: Select Interview Duration
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => { setDuration('30 Minutes'); setSelectedSlot('08:30 AM - 09:00 AM'); }}
                className={`py-3 px-4 rounded-xl text-xs font-bold transition-all border text-center flex flex-col items-center justify-center ${
                  duration === '30 Minutes'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/25 ring-2 ring-blue-300'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span className="text-sm font-extrabold">30 Minutes</span>
                <span className="text-[10px] opacity-80 mt-0.5">Quick Evaluation Round</span>
              </button>

              <button
                type="button"
                onClick={() => { setDuration('1 Hour'); setSelectedSlot('08:00 AM - 09:00 AM'); }}
                className={`py-3 px-4 rounded-xl text-xs font-bold transition-all border text-center flex flex-col items-center justify-center ${
                  duration === '1 Hour'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/25 ring-2 ring-blue-300'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span className="text-sm font-extrabold">1 Hour (Full Round)</span>
                <span className="text-[10px] opacity-80 mt-0.5">In-depth Technical Assessment</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Round Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Interview Round</label>
              <select
                value={round}
                onChange={(e) => setRound(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white dark:bg-slate-800"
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
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Technology</label>
              <select
                value={selectedTech}
                onChange={(e) => setSelectedTech(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white dark:bg-slate-800"
              >
                {technologies.map(t => (
                  <option key={t.id} value={t.name}>{t.name} ({t.category})</option>
                ))}
              </select>
            </div>

            {/* Interviewer */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Interviewer</label>
              <select
                value={selectedInterviewer}
                onChange={(e) => setSelectedInterviewer(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white dark:bg-slate-800"
              >
                {interviewers.map(i => (
                  <option key={i.id} value={i.name}>{i.name} ({i.role})</option>
                ))}
              </select>
            </div>

            {/* Cabin */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Cabin Location</label>
              <select
                value={selectedCabin}
                onChange={(e) => setSelectedCabin(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white dark:bg-slate-800"
              >
                {cabins.map(c => (
                  <option key={c.id} value={c.name}>{c.name} - {c.floor}</option>
                ))}
              </select>
            </div>

            {/* Select Date */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Select Interview Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white dark:bg-slate-800"
              />
            </div>

          </div>

          {/* Select Time Slot Chips */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">
                Step 2: Select Time Slot ({duration})
              </label>
              <span className="text-[11px] text-slate-500">
                Cabin: <strong>{selectedCabin}</strong> | Date: <strong>{selectedDate}</strong>
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {currentSlots.map((slot, idx) => {
                const isFilled = occupiedSlots.includes(slot);
                const isDisabled = disabledSlots.includes(slot);
                const isSelected = selectedSlot === slot;

                let chipState = 'available';
                if (isDisabled) chipState = 'disabled';
                else if (isFilled) chipState = 'filled';

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={chipState !== 'available'}
                    onClick={() => setSelectedSlot(slot)}
                    className={`p-3 rounded-2xl text-xs font-bold transition-all flex flex-col items-center justify-center border ${
                      chipState === 'filled'
                        ? 'bg-rose-50 text-rose-500 border-rose-200 cursor-not-allowed'
                        : (chipState === 'disabled'
                            ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                            : (isSelected
                                ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/30 ring-2 ring-blue-300'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-blue-50 hover:border-blue-300'))
                    }`}
                  >
                    <span>{slot}</span>
                    <span className={`text-[10px] font-bold mt-1 uppercase ${
                      chipState === 'filled'
                        ? 'text-rose-600'
                        : (chipState === 'disabled'
                            ? 'text-slate-400'
                            : (isSelected ? 'text-blue-100' : 'text-emerald-600'))
                    }`}>
                      {chipState === 'filled' ? 'Filled / Booked' : (chipState === 'disabled' ? 'Disabled by Admin' : (isSelected ? 'Selected' : 'Available'))}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-2xl text-sm transition-all shadow-lg shadow-blue-500/25"
          >
            Submit Interview Booking Request
          </button>

        </form>
      )}

    </div>
  );
};
