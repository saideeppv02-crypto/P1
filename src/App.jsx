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

const AppContent = () => {
  const { currentUser } = useAuth();
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const role = currentUser?.role || 'student';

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
