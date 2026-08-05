import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const DEFAULT_ACCOUNTS = [
  {
    id: 'usr_super_1',
    name: 'Super Admin',
    email: 'saideeppv02@gmail.com',
    password: 'Saideeppv02@',
    role: 'superadmin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    phone: '9876543210',
    status: 'active'
  },
  {
    id: 'usr_admin_1',
    name: 'Placement Admin',
    email: 'admin@portal.com',
    password: 'Admin123!',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    phone: '9876543200',
    status: 'active'
  }
];

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('placement_users_v5');
    return saved ? JSON.parse(saved) : DEFAULT_ACCOUNTS;
  });

  // STRICTLY INITIALIZE TO NULL: Never auto-login from localStorage so opening site ALWAYS asks for Email & Password
  const [currentUser, setCurrentUser] = useState(null);

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('placement_notifications_v5');
    return saved ? JSON.parse(saved) : [];
  });

  const [otpRequest, setOtpRequest] = useState(null);

  useEffect(() => {
    localStorage.setItem('placement_users_v5', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('placement_notifications_v5', JSON.stringify(notifications));
  }, [notifications]);

  // Clear any existing stored current_user sessions so page reload forces login
  useEffect(() => {
    localStorage.removeItem('placement_current_user_v5');
    localStorage.removeItem('placement_current_user_v4');
    localStorage.removeItem('placement_current_user_v3');
    localStorage.removeItem('placement_current_user_v2');
    localStorage.removeItem('placement_current_user');
  }, []);

  const login = (email, password) => {
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (found) {
      if (found.status === 'inactive') {
        throw new Error('Your account has been disabled by the Administrator. Please contact support.');
      }
      setCurrentUser(found);
      return found;
    } else {
      throw new Error('Invalid email address or password. Please check your credentials.');
    }
  };

  const quickLoginAs = (role) => {
    let account;
    if (role === 'superadmin') {
      account = users.find(u => u.email === 'saideeppv02@gmail.com') || DEFAULT_ACCOUNTS[0];
    } else if (role === 'admin') {
      account = users.find(u => u.role === 'admin') || DEFAULT_ACCOUNTS[1];
    } else {
      account = users.find(u => u.role === 'student');
      if (!account) {
        account = {
          id: `usr_student_demo`,
          name: 'Student Candidate',
          email: 'student@gmail.com',
          password: 'student123',
          role: 'student',
          avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250',
          phone: '9876543210',
          status: 'active',
          degree: 'B.Sc Computer Science'
        };
        setUsers(prev => [...prev, account]);
      }
    }
    setCurrentUser(account);
    return account;
  };

  const registerStudent = (name, email, password, phone, degree) => {
    const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      throw new Error('An account with this email address already exists.');
    }

    const newUser = {
      id: `usr_student_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      name,
      email,
      password,
      role: 'student',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
      phone: phone || '9876543210',
      status: 'active',
      degree: degree || 'B.Sc Computer Science',
      passingYear: '2025',
      resumeUrl: null
    };

    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    return newUser;
  };

  const changeUserPassword = (currentPassword, newPassword) => {
    if (!currentUser) throw new Error('No user logged in.');
    if (currentUser.password !== currentPassword) {
      throw new Error('Current password entered is incorrect.');
    }
    if (newPassword.length < 6) {
      throw new Error('New password must be at least 6 characters.');
    }

    setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, password: newPassword } : u));
    setCurrentUser(prev => ({ ...prev, password: newPassword }));
    return true;
  };

  const addNotification = (userEmail, message) => {
    const newNotif = {
      id: `notif_${Date.now()}`,
      userEmail,
      message,
      date: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const requestPasswordReset = (email) => {
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!found) {
      throw new Error('No user account found with that email address.');
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const reqData = {
      email,
      code,
      expiresAt: Date.now() + 10 * 60 * 1000
    };
    setOtpRequest(reqData);
    return reqData;
  };

  const resetPasswordWithOtp = (email, code, newPassword) => {
    if (!otpRequest || otpRequest.email.toLowerCase() !== email.toLowerCase()) {
      throw new Error('No password reset requested for this email.');
    }
    if (otpRequest.code !== code) {
      throw new Error('Invalid verification code entered.');
    }
    if (Date.now() > otpRequest.expiresAt) {
      throw new Error('Verification code has expired. Please request a new one.');
    }

    setUsers(prev => prev.map(u => {
      if (u.email.toLowerCase() === email.toLowerCase()) {
        return { ...u, password: newPassword };
      }
      return u;
    }));

    setOtpRequest(null);
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateUserProfile = (updatedData) => {
    setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, ...updatedData } : u));
    setCurrentUser(prev => ({ ...prev, ...updatedData }));
  };

  const toggleUserStatus = (id) => {
    setUsers(prev => prev.map(u => {
      if (u.id === id) {
        return { ...u, status: u.status === 'active' ? 'inactive' : 'active' };
      }
      return u;
    }));
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      users,
      setUsers,
      login,
      quickLoginAs,
      registerStudent,
      changeUserPassword,
      requestPasswordReset,
      resetPasswordWithOtp,
      logout,
      updateUserProfile,
      toggleUserStatus,
      notifications,
      addNotification,
      otpRequest,
      setOtpRequest
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
