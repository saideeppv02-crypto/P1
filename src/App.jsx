import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider, useData } from './context/DataContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { AuthModal } from './components/auth/AuthModal';

// Student Components
import { StudentDashboard } from './components/student/StudentDashboard';
import { BookInterview } from './components/student/BookInterview';
import { MyInterviews } from './components/student/MyInterviews';
import { StudentProfile } from './components/student/StudentProfile';

// Admin Components
import { AdminDashboard } from './components/admin/AdminDashboard';
import { StudentsManagement } from './components/admin/StudentsManagement';
import { TimeSlotsManagement } from './components/admin/TimeSlotsManagement';
import { ScheduleInterview } from './components/admin/ScheduleInterview';
import { AddFeedback } from './components/admin/AddFeedback';
import { ReportsView } from './components/admin/ReportsView';

// Super Admin Components
import { SuperAdminDashboard } from './components/superadmin/SuperAdminDashboard';
import { AdminsManagement } from './components/superadmin/AdminsManagement';
import { AuditLogsView } from './components/superadmin/AuditLogsView';
import { SystemSettings } from './components/superadmin/SystemSettings';

import { Shield, LogIn, UserPlus, Sparkles, KeyRound, Lock, GraduationCap } from 'lucide-react';

const LoginGateScreen = ({ onOpenAuth }) => {
  const { login, quickLoginAs } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    try {
      login(email, password);
    } catch (err) {
      setError(err.message);
    }
  };

  const fillSuperAdmin = () => {
    setEmail('saideeppv02@gmail.com');
    setPassword('Saideeppv02@');
  };

  const fillAdmin = () => {
    setEmail('admin@portal.com');
    setPassword('Admin123!');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Gradient Accents */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="bg-slate-900/90 border border-slate-800 backdrop-blur-xl rounded-3xl p-8 max-w-md w-full shadow-2xl relative z-10 space-y-6">
        
        {/* Brand Logo */}
        <div className="text-center">
          <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center font-black text-2xl text-white mx-auto shadow-lg shadow-blue-500/30 mb-3">
            P
          </div>
          <h1 className="text-2xl font-extrabold text-white">Placement Portal</h1>
          <p className="text-xs text-slate-400 mt-1">Please enter your Email Address and Password to log in.</p>
        </div>

        {/* Demo Auto-fill Quick Buttons */}
        <div className="p-3.5 bg-slate-800/60 rounded-2xl border border-slate-700/80 space-y-2">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Quick Auto-Fill Account Credentials:
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={fillSuperAdmin}
              className="p-2 rounded-xl bg-purple-950/60 border border-purple-800 hover:bg-purple-900/80 text-purple-200 text-xs font-bold text-left flex items-center gap-1.5 transition-all"
            >
              <Shield className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <span>Super Admin Mail</span>
            </button>
            <button
              type="button"
              onClick={fillAdmin}
              className="p-2 rounded-xl bg-blue-950/60 border border-blue-800 hover:bg-blue-900/80 text-blue-200 text-xs font-bold text-left flex items-center gap-1.5 transition-all"
            >
              <Lock className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span>Admin Mail</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="p-3 bg-rose-950/50 border border-rose-800 text-rose-200 text-xs font-semibold rounded-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Email ID</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. saideeppv02@gmail.com"
              className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl text-sm transition-all shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2"
          >
            <LogIn className="w-4 h-4" />
            Log In to Portal
          </button>
        </form>

        <div className="pt-4 border-t border-slate-800 text-center">
          <p className="text-xs text-slate-400 mb-2">Are you a candidate looking to register?</p>
          <button
            type="button"
            onClick={onOpenAuth}
            className="px-4 py-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 mx-auto"
          >
            <UserPlus className="w-4 h-4" />
            New Student Register
          </button>
        </div>

      </div>
    </div>
  );
};

const AppContent = () => {
  const { currentUser } = useAuth();
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // If no user is logged in, show Login Gate Screen
  if (!currentUser) {
    return (
      <>
        <LoginGateScreen onOpenAuth={() => setIsAuthModalOpen(true)} />
        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
        />
      </>
    );
  }

  const role = currentUser.role || 'student';

  const renderTabContent = () => {
    // STUDENT ROLE VIEWS
    if (role === 'student') {
      switch (currentTab) {
        case 'dashboard':
          return <StudentDashboard onNavigate={setCurrentTab} />;
        case 'book':
          return <BookInterview onBookSuccess={() => setCurrentTab('my-interviews')} />;
        case 'my-interviews':
          return <MyInterviews />;
        case 'profile':
          return <StudentProfile />;
        default:
          return <StudentDashboard onNavigate={setCurrentTab} />;
      }
    }

    // ADMIN ROLE VIEWS
    if (role === 'admin') {
      switch (currentTab) {
        case 'dashboard':
          return <AdminDashboard />;
        case 'students':
          return <StudentsManagement />;
        case 'time-slots':
          return <TimeSlotsManagement />;
        case 'interviews':
          return (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ScheduleInterview />
              <AddFeedback />
            </div>
          );
        case 'reports':
          return <ReportsView />;
        case 'audit-logs':
          return <AuditLogsView />;
        default:
          return <AdminDashboard />;
      }
    }

    // SUPER ADMIN ROLE VIEWS
    if (role === 'superadmin') {
      switch (currentTab) {
        case 'dashboard':
          return <SuperAdminDashboard />;
        case 'students':
          return <StudentsManagement />;
        case 'time-slots':
          return <TimeSlotsManagement />;
        case 'admins':
          return <AdminsManagement />;
        case 'settings':
          return <SystemSettings />;
        case 'audit-logs':
          return <AuditLogsView />;
        default:
          return <SuperAdminDashboard />;
      }
    }

    return <StudentDashboard onNavigate={setCurrentTab} />;
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100">
      {/* Sidebar Navigation */}
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header currentTab={currentTab} onOpenAuth={() => setIsAuthModalOpen(true)} />
        
        <main className="p-6 flex-1 overflow-y-auto">
          {renderTabContent()}
        </main>
      </div>

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <AppContent />
      </DataProvider>
    </AuthProvider>
  );
}
