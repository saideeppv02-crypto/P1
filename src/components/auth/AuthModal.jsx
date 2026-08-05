import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { ForgotPasswordModal } from './ForgotPasswordModal';
import { LogIn, UserPlus, Shield, GraduationCap, UserCheck, KeyRound, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react';

export const DEGREE_OPTIONS = [
  // B.Sc Degrees
  "B.Sc Computer Science",
  "B.Sc Information Technology (IT)",
  "B.Sc Artificial Intelligence & Data Science",
  "B.Sc Data Analytics",
  "B.Sc Cybersecurity",
  "B.Sc Software Engineering",
  "B.Sc Mathematics",
  "B.Sc Physics",
  "B.Sc Chemistry",
  "B.Sc Biotechnology",
  "B.Sc Electronics",
  "B.Sc Statistics",
  // Engineering & Tech
  "B.Tech Computer Science",
  "B.Tech Information Technology",
  "B.Tech Artificial Intelligence & Machine Learning",
  "B.Tech Electronics & Communication",
  // Postgrad & Applications
  "BCA (Bachelor of Computer Applications)",
  "MCA (Master of Computer Applications)",
  "M.Sc Computer Science",
  "M.Sc Data Science",
  "M.Tech Software Engineering"
];

export const AuthModal = ({ isOpen, onClose }) => {
  const { login, registerStudent, quickLoginAs } = useAuth();

  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [isForgotOpen, setIsForgotOpen] = useState(false);

  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Registration specific
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [degree, setDegree] = useState('B.Sc Computer Science');

  const [error, setError] = useState('');
  const [regSuccess, setRegSuccess] = useState('');

  if (!isOpen && !isForgotOpen) return null;

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setError('');
    try {
      login(email, password);
      onClose();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!name || !email || !password) {
      setError('Please fill in all required fields.');
      return;
    }
    try {
      registerStudent(name, email, password, phone, degree);
      setRegSuccess(`Welcome, ${name}! Your student account has been created successfully.`);
      setTimeout(() => {
        setRegSuccess('');
        onClose();
      }, 1500);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleQuickLogin = (role) => {
    quickLoginAs(role);
    onClose();
  };

  const fillSuperAdminCredentials = () => {
    setEmail('saideeppv02@gmail.com');
    setPassword('Saideeppv02@');
  };

  return (
    <>
      {isOpen && !isForgotOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md">
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200 dark:border-slate-800 transition-all">
            
            {/* Header Tabs */}
            <div className="bg-slate-900 text-white p-6 relative overflow-hidden">
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-blue-600/20 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-black text-white shadow-lg shadow-blue-500/30">
                    P
                  </div>
                  <div>
                    <h2 className="font-bold text-lg leading-none">Placement Portal</h2>
                    <span className="text-[10px] text-blue-400 font-semibold uppercase tracking-wider">Student Registration</span>
                  </div>
                </div>
                <button onClick={onClose} className="text-slate-400 hover:text-white text-lg font-bold">✕</button>
              </div>

              <div className="flex bg-slate-800/80 p-1 rounded-xl gap-1">
                <button
                  type="button"
                  onClick={() => { setMode('login'); setError(''); setRegSuccess(''); }}
                  className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                    mode === 'login' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <LogIn className="w-3.5 h-3.5" />
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => { setMode('register'); setError(''); setRegSuccess(''); }}
                  className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                    mode === 'register' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  Student Register
                </button>
              </div>
            </div>

            {/* Content Area */}
            <div className="p-6">
              
              {/* Quick Preset Accounts bar */}
              <div className="mb-5 p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-500" />
                  Quick Demo Login Accounts:
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleQuickLogin('superadmin')}
                    className="px-2 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-800 text-[11px] font-semibold flex items-center justify-center gap-1 transition-all"
                    title="saideeppv02@gmail.com"
                  >
                    <Shield className="w-3 h-3 text-purple-600" />
                    Super Admin
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickLogin('admin')}
                    className="px-2 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-800 text-[11px] font-semibold flex items-center justify-center gap-1 transition-all"
                  >
                    <UserCheck className="w-3 h-3 text-blue-600" />
                    Admin
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickLogin('student')}
                    className="px-2 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-[11px] font-semibold flex items-center justify-center gap-1 transition-all"
                  >
                    <GraduationCap className="w-3 h-3 text-emerald-600" />
                    Student
                  </button>
                </div>
              </div>

              {error && (
                <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                  <span>{error}</span>
                </div>
              )}

              {regSuccess && (
                <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                  <span>{regSuccess}</span>
                </div>
              )}

              {mode === 'login' ? (
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-xs font-bold text-slate-700">Email Address</label>
                      <button 
                        type="button" 
                        onClick={fillSuperAdminCredentials} 
                        className="text-[10px] font-semibold text-blue-600 hover:underline"
                      >
                        Auto-fill Super Admin Mail
                      </button>
                    </div>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. saideeppv02@gmail.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-xs font-bold text-slate-700">Password</label>
                      <button
                        type="button"
                        onClick={() => { setIsForgotOpen(true); setError(''); }}
                        className="text-xs text-blue-600 hover:underline font-semibold"
                      >
                        Forgot Password?
                      </button>
                    </div>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-colors shadow-lg shadow-blue-500/25 mt-2"
                  >
                    Log In to Portal
                  </button>
                </form>
              ) : (
                <form onSubmit={handleRegisterSubmit} className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Student Full Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Candidate Name"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Student Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="student@gmail.com"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Phone</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="9876543210"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>

                  {/* Degree / Branch Dropdown with B.Sc streams */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Degree / Branch / Field of Study</label>
                    <select
                      value={degree}
                      onChange={(e) => setDegree(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white font-medium"
                    >
                      <optgroup label="B.Sc (Bachelor of Science) Degrees">
                        <option value="B.Sc Computer Science">B.Sc Computer Science</option>
                        <option value="B.Sc Information Technology (IT)">B.Sc Information Technology (IT)</option>
                        <option value="B.Sc Artificial Intelligence & Data Science">B.Sc Artificial Intelligence & Data Science</option>
                        <option value="B.Sc Data Analytics">B.Sc Data Analytics</option>
                        <option value="B.Sc Cybersecurity">B.Sc Cybersecurity</option>
                        <option value="B.Sc Software Engineering">B.Sc Software Engineering</option>
                        <option value="B.Sc Mathematics">B.Sc Mathematics</option>
                        <option value="B.Sc Physics">B.Sc Physics</option>
                        <option value="B.Sc Chemistry">B.Sc Chemistry</option>
                        <option value="B.Sc Biotechnology">B.Sc Biotechnology</option>
                        <option value="B.Sc Electronics">B.Sc Electronics</option>
                        <option value="B.Sc Statistics">B.Sc Statistics</option>
                      </optgroup>

                      <optgroup label="Engineering & Other Degrees">
                        <option value="B.Tech Computer Science">B.Tech Computer Science</option>
                        <option value="B.Tech Information Technology">B.Tech Information Technology</option>
                        <option value="B.Tech AI & ML">B.Tech AI & Machine Learning</option>
                        <option value="BCA (Bachelor of Computer Applications)">BCA (Bachelor of Computer Applications)</option>
                        <option value="MCA (Master of Computer Applications)">MCA (Master of Computer Applications)</option>
                        <option value="M.Sc Computer Science">M.Sc Computer Science</option>
                        <option value="M.Sc Data Science">M.Sc Data Science</option>
                        <option value="M.Tech Software Engineering">M.Tech Software Engineering</option>
                      </optgroup>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Set Password</label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-sm transition-colors shadow-lg shadow-emerald-500/25 mt-2"
                  >
                    Register & Start Booking
                  </button>
                </form>
              )}

            </div>
          </div>
        </div>
      )}

      <ForgotPasswordModal
        isOpen={isForgotOpen}
        onClose={() => setIsForgotOpen(false)}
        onBackToLogin={() => setIsForgotOpen(false)}
      />
    </>
  );
};
