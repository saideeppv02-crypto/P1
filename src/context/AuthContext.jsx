import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const DEFAULT_ACCOUNTS = [
  {
    id: 'usr_admin_1',
    name: 'Saideep (Admin)',
    email: 'saideeppv02@gmail.com',
    password: 'Saideeppv02@',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    phone: '9876543210',
    status: 'active'
  },
  {
    id: 'usr_super_1',
    name: 'Super Admin User',
    email: 'superadmin@portal.com',
    password: 'SuperAdmin123!',
    role: 'superadmin',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    phone: '9876543200',
    status: 'active'
  },
  {
    id: 'usr_student_1',
    name: 'Rahul Sharma',
    email: 'rahul@gmail.com',
    password: 'student123',
    role: 'student',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250',
    phone: '9876543210',
    status: 'active',
    degree: 'B.Tech Computer Science',
    passingYear: '2025',
    resumeUrl: 'Rahul_Sharma_Resume.pdf'
  },
  {
    id: 'usr_student_2',
    name: 'Priya Patel',
    email: 'priya@gmail.com',
    password: 'student123',
    role: 'student',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250',
    phone: '9876543211',
    status: 'active',
    degree: 'M.Tech Software Eng',
    passingYear: '2025'
  },
  {
    id: 'usr_student_3',
    name: 'Ankit Verma',
    email: 'ankit@gmail.com',
    password: 'student123',
    role: 'student',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
    phone: '9876543212',
    status: 'inactive',
    degree: 'B.Tech Information Tech',
    passingYear: '2024'
  }
];

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('placement_users');
    return saved ? JSON.parse(saved) : DEFAULT_ACCOUNTS;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('placement_current_user');
    return saved ? JSON.parse(saved) : DEFAULT_ACCOUNTS[0]; // Default to Admin
  });

  const [otpRequest, setOtpRequest] = useState(null); // { email, code, expiresAt }

  useEffect(() => {
    localStorage.setItem('placement_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('placement_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('placement_current_user');
    }
  }, [currentUser]);

  const login = (email, password) => {
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (found) {
      if (found.status === 'inactive') {
        throw new Error('Your account is currently inactive. Please contact system administrator.');
      }
      setCurrentUser(found);
      return found;
    } else {
      throw new Error('Invalid email or password credentials.');
    }
  };

  const quickLoginAs = (role) => {
    let account;
    if (role === 'admin') {
      account = users.find(u => u.email === 'saideeppv02@gmail.com') || DEFAULT_ACCOUNTS[0];
    } else if (role === 'superadmin') {
      account = users.find(u => u.role === 'superadmin') || DEFAULT_ACCOUNTS[1];
    } else {
      account = users.find(u => u.role === 'student') || DEFAULT_ACCOUNTS[2];
    }
    setCurrentUser(account);
    return account;
  };

  const registerStudent = (name, email, password, phone, degree) => {
    const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      throw new Error('An account with this email already exists.');
    }

    const newUser = {
      id: `usr_student_${Date.now()}`,
      name,
      email,
      password,
      role: 'student',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
      phone: phone || '9876543210',
      status: 'active',
      degree: degree || 'B.Tech Computer Science',
      passingYear: '2025',
      resumeUrl: null
    };

    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    return newUser;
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

  return (
    <AuthContext.Provider value={{
      currentUser,
      users,
      setUsers,
      login,
      quickLoginAs,
      registerStudent,
      requestPasswordReset,
      resetPasswordWithOtp,
      logout,
      updateUserProfile,
      otpRequest,
      setOtpRequest
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
