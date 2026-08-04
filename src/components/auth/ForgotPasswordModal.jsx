import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { KeyRound, Mail, ShieldCheck, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';

export const ForgotPasswordModal = ({ isOpen, onClose, onBackToLogin }) => {
  const { requestPasswordReset, resetPasswordWithOtp } = useAuth();

  const [step, setStep] = useState('request'); // 'request' | 'verify' | 'success'
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [simulatedEmail, setSimulatedEmail] = useState(null);

  if (!isOpen) return null;

  const handleRequestOtp = (e) => {
    e.preventDefault();
    setError('');
    try {
      const result = requestPasswordReset(email);
      setSimulatedEmail(result);
      setStep('verify');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    setError('');
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    try {
      resetPasswordWithOtp(email, otp, newPassword);
      setStep('success');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 transition-all">
        
        {step === 'request' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <KeyRound className="w-5 h-5" />
              </div>
              <button 
                onClick={onClose} 
                className="text-slate-400 hover:text-slate-600 text-sm font-semibold"
              >
                ✕
              </button>
            </div>
            
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Reset Password</h3>
            <p className="text-sm text-slate-500 mt-1 mb-6">
              Enter your registered email address to receive a password reset verification code.
            </p>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleRequestOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.com"
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg text-sm transition-colors shadow-md shadow-blue-500/20"
              >
                Send Recovery Code
              </button>
            </form>

            <button
              type="button"
              onClick={onBackToLogin}
              className="w-full mt-4 flex items-center justify-center gap-2 text-sm text-slate-600 hover:text-slate-900 font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Login
            </button>
          </div>
        )}

        {step === 'verify' && (
          <div>
            {/* Simulated Email Toast Banner */}
            {simulatedEmail && (
              <div className="mb-4 p-3.5 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 rounded-xl text-xs text-blue-900 dark:text-blue-200 animate-bounce">
                <div className="font-semibold flex items-center gap-1.5 mb-1">
                  <Mail className="w-3.5 h-3.5 text-blue-600" />
                  Simulated Inbox Email Received!
                </div>
                <div>Your OTP Verification Code for <strong>{simulatedEmail.email}</strong> is:</div>
                <div className="text-lg font-mono font-extrabold text-blue-600 tracking-wider my-1 bg-white dark:bg-slate-800 px-3 py-1 rounded border inline-block">
                  {simulatedEmail.code}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <button onClick={onClose} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Verify Code & Set New Password</h3>
            <p className="text-sm text-slate-500 mt-1 mb-4">
              Enter the OTP sent to <strong>{email}</strong> and create your new password.
            </p>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleResetPassword} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">6-Digit Verification Code</label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="e.g. 123456"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-center text-lg font-mono tracking-widest focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">New Password</label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Confirm New Password</label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat new password"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg text-sm transition-colors shadow-md shadow-emerald-500/20"
              >
                Update Password
              </button>
            </form>
          </div>
        )}

        {step === 'success' && (
          <div className="text-center py-4">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Password Reset Successful!</h3>
            <p className="text-sm text-slate-500 mt-2 mb-6">
              Your password has been updated successfully. You can now log in with your new credentials.
            </p>
            <button
              onClick={() => {
                onClose();
                onBackToLogin();
              }}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm shadow-md"
            >
              Continue to Login
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
