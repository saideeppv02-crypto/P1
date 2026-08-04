import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Star, CheckCircle2, MessageSquare } from 'lucide-react';

export const AddFeedback = () => {
  const { interviews, addFeedback } = useData();

  const [selectedInterviewId, setSelectedInterviewId] = useState(interviews[0]?.id || '');
  const [commScore, setCommScore] = useState(4);
  const [techScore, setTechScore] = useState(4);
  const [confScore, setConfScore] = useState(3);
  const [remarks, setRemarks] = useState('Good technical knowledge and communication skills.');
  const [submitted, setSubmitted] = useState(false);

  const selectedIntv = interviews.find(i => i.id === selectedInterviewId) || interviews[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    addFeedback({
      interviewId: selectedIntv?.id,
      studentName: selectedIntv?.studentName || 'Rahul Sharma',
      round: selectedIntv?.round || 'L1 Technical',
      communicationScore: commScore,
      technicalScore: techScore,
      confidenceScore: confScore,
      remarks
    });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const renderStars = (score, setScore) => (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => setScore(star)}
          className="p-1 text-amber-400 hover:scale-110 transition-transform"
        >
          <Star className={`w-5 h-5 ${star <= score ? 'fill-amber-400 text-amber-400' : 'text-slate-200 dark:text-slate-700'}`} />
        </button>
      ))}
    </div>
  );

  return (
    <div className="max-w-xl mx-auto bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
      <div>
        <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Add Feedback</h3>
        <p className="text-xs text-slate-500">Dashboard / Interviews / Add Feedback</p>
      </div>

      {submitted && (
        <div className="p-3 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Feedback submitted successfully!</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Interview Candidate</label>
          <select
            value={selectedInterviewId}
            onChange={(e) => setSelectedInterviewId(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white dark:bg-slate-800"
          >
            {interviews.map(i => (
              <option key={i.id} value={i.id}>{i.studentName} - {i.round} ({i.technology})</option>
            ))}
          </select>
        </div>

        {/* Communication Score */}
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Communication Score</label>
          {renderStars(commScore, setCommScore)}
        </div>

        {/* Technical Score */}
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Technical Score</label>
          {renderStars(techScore, setTechScore)}
        </div>

        {/* Confidence Score */}
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Confidence Score</label>
          {renderStars(confScore, setConfScore)}
        </div>

        {/* Remarks */}
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Remarks / Qualitative Evaluation</label>
          <textarea
            rows={3}
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            placeholder="Good technical knowledge and communication skills..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white dark:bg-slate-800"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all shadow-md shadow-blue-500/20"
        >
          Submit Feedback
        </button>
      </form>
    </div>
  );
};
