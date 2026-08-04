import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext(null);

const DEFAULT_TECHNOLOGIES = [
  { id: 'tech_1', name: 'Python', category: 'Backend & Data', count: 20 },
  { id: 'tech_2', name: 'Java', category: 'Enterprise Backend', count: 10 },
  { id: 'tech_3', name: 'Selenium', category: 'Quality Assurance', count: 5 },
  { id: 'tech_4', name: 'AWS', category: 'Cloud Infrastructure', count: 5 },
  { id: 'tech_5', name: 'React.js', category: 'Frontend Web', count: 8 },
  { id: 'tech_6', name: 'DevOps', category: 'Infrastructure & CI/CD', count: 6 },
  { id: 'tech_7', name: 'Data Science', category: 'AI & Analytics', count: 7 },
  { id: 'tech_8', name: 'Node.js', category: 'Fullstack & Backend', count: 9 },
  { id: 'tech_9', name: 'Cyber Security', category: 'Security & Compliance', count: 4 }
];

const DEFAULT_INTERVIEWERS = [
  { id: 'int_1', name: 'Amit Verma', role: 'Python Developer', tech: 'Python', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150' },
  { id: 'int_2', name: 'Neha Singh', role: 'Senior Java Lead', tech: 'Java', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150' },
  { id: 'int_3', name: 'Rohit Kumar', role: 'Principal Architect', tech: 'Python', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150' },
  { id: 'int_4', name: 'Priya HR', role: 'Talent Acquisition HR', tech: 'HR', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150' },
  { id: 'int_5', name: 'Sanjay Manager', role: 'Engineering Director', tech: 'Management', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150' }
];

const DEFAULT_CABINS = [
  { id: 'cab_1', name: 'Cabin 1', capacity: 4, floor: '2nd Floor' },
  { id: 'cab_2', name: 'Cabin 2', capacity: 6, floor: '2nd Floor' },
  { id: 'cab_3', name: 'Cabin 3', capacity: 4, floor: '3rd Floor' },
  { id: 'cab_4', name: 'Executive Suite', capacity: 8, floor: '4th Floor' }
];

const DEFAULT_TIME_SLOTS = [
  '08:00 AM - 08:30 AM',
  '08:30 AM - 09:00 AM',
  '09:00 AM - 09:30 AM',
  '09:30 AM - 10:00 AM',
  '10:00 AM - 10:30 AM',
  '10:30 AM - 11:00 AM',
  '02:00 PM - 02:30 PM',
  '03:00 PM - 03:30 PM'
];

const DEFAULT_INTERVIEWS = [
  {
    id: 'intv_1',
    studentId: 'usr_student_1',
    studentName: 'Rahul Sharma',
    studentEmail: 'rahul@gmail.com',
    round: 'L1 Technical',
    technology: 'Python',
    interviewer: 'Amit Verma',
    cabin: 'Cabin 1',
    date: '2026-05-09',
    timeSlot: '09:00 AM - 09:30 AM',
    status: 'Completed',
    meetingLink: 'https://meet.jit.si/placement-portal-l1-python'
  },
  {
    id: 'intv_2',
    studentId: 'usr_student_1',
    studentName: 'Rahul Sharma',
    studentEmail: 'rahul@gmail.com',
    round: 'L2 Technical',
    technology: 'Python',
    interviewer: 'Neha Singh',
    cabin: 'Cabin 2',
    date: '2026-05-10',
    timeSlot: '10:00 AM - 10:30 AM',
    status: 'Scheduled',
    meetingLink: 'https://meet.jit.si/placement-portal-l2-python'
  },
  {
    id: 'intv_3',
    studentId: 'usr_student_1',
    studentName: 'Rahul Sharma',
    studentEmail: 'rahul@gmail.com',
    round: 'L3 Technical',
    technology: 'Python',
    interviewer: 'Rohit Kumar',
    cabin: 'Cabin 1',
    date: '2026-05-11',
    timeSlot: '11:00 AM - 11:30 AM',
    status: 'Pending',
    meetingLink: 'https://meet.jit.si/placement-portal-l3-python'
  },
  {
    id: 'intv_4',
    studentId: 'usr_student_1',
    studentName: 'Rahul Sharma',
    studentEmail: 'rahul@gmail.com',
    round: 'HR Round',
    technology: 'HR & Communication',
    interviewer: 'Priya HR',
    cabin: 'Cabin 1',
    date: '2026-05-12',
    timeSlot: '02:00 PM - 02:30 PM',
    status: 'Pending',
    meetingLink: null
  },
  {
    id: 'intv_5',
    studentId: 'usr_student_1',
    studentName: 'Rahul Sharma',
    studentEmail: 'rahul@gmail.com',
    round: 'Manager Round',
    technology: 'Leadership & Fitment',
    interviewer: 'Sanjay Manager',
    cabin: 'Cabin 2',
    date: '2026-05-13',
    timeSlot: '03:00 PM - 03:30 PM',
    status: 'Pending',
    meetingLink: null
  },
  {
    id: 'intv_6',
    studentId: 'usr_student_2',
    studentName: 'Priya Patel',
    studentEmail: 'priya@gmail.com',
    round: 'L1 Technical',
    technology: 'Java',
    interviewer: 'Neha Singh',
    cabin: 'Cabin 3',
    date: '2026-05-09',
    timeSlot: '10:30 AM - 11:00 AM',
    status: 'Completed',
    meetingLink: null
  }
];

const DEFAULT_ANNOUNCEMENTS = [
  {
    id: 'ann_1',
    title: 'Mock Interview Session',
    content: 'Mock interviews are scheduled from 15th May. All registered final year students must participate.',
    date: '09 May 2026',
    badge: 'Important',
    color: 'emerald'
  },
  {
    id: 'ann_2',
    title: 'Placement Drive Update',
    content: 'New company XYZ Corp is visiting on 20th May for full-stack developer placements.',
    date: '09 May 2026',
    badge: 'Update',
    color: 'blue'
  },
  {
    id: 'ann_3',
    title: 'Aptitude Test',
    content: 'Online aptitude test will be conducted on 12th May. Prepare quantitative & logical reasoning.',
    date: '07 May 2026',
    badge: 'Assessment',
    color: 'amber'
  }
];

const DEFAULT_FEEDBACKS = [
  {
    id: 'fb_1',
    interviewId: 'intv_1',
    studentName: 'Rahul Sharma',
    round: 'L1 Technical',
    communicationScore: 4,
    technicalScore: 4,
    confidenceScore: 3,
    remarks: 'Good technical knowledge and solid problem solving skills in Python object-oriented programming.'
  }
];

const DEFAULT_AUDIT_LOGS = [
  { id: 'log_1', text: 'Admin User logged in', time: '09 May 2026, 10:30 AM', icon: 'login' },
  { id: 'log_2', text: "Technology 'DevOps' added", time: '09 May 2026, 10:15 AM', icon: 'plus' },
  { id: 'log_3', text: 'Student Rahul Sharma booked interview', time: '09 May 2026, 09:45 AM', icon: 'calendar' },
  { id: 'log_4', text: 'Interview status updated to Completed', time: '09 May 2026, 09:30 AM', icon: 'check' }
];

export const DataProvider = ({ children }) => {
  const [interviews, setInterviews] = useState(() => {
    const saved = localStorage.getItem('placement_interviews');
    return saved ? JSON.parse(saved) : DEFAULT_INTERVIEWS;
  });

  const [technologies, setTechnologies] = useState(() => {
    const saved = localStorage.getItem('placement_techs');
    return saved ? JSON.parse(saved) : DEFAULT_TECHNOLOGIES;
  });

  const [interviewers, setInterviewers] = useState(() => {
    const saved = localStorage.getItem('placement_interviewers');
    return saved ? JSON.parse(saved) : DEFAULT_INTERVIEWERS;
  });

  const [cabins, setCabins] = useState(DEFAULT_CABINS);
  const [timeSlots, setTimeSlots] = useState(DEFAULT_TIME_SLOTS);
  
  const [announcements, setAnnouncements] = useState(() => {
    const saved = localStorage.getItem('placement_announcements');
    return saved ? JSON.parse(saved) : DEFAULT_ANNOUNCEMENTS;
  });

  const [feedbacks, setFeedbacks] = useState(() => {
    const saved = localStorage.getItem('placement_feedbacks');
    return saved ? JSON.parse(saved) : DEFAULT_FEEDBACKS;
  });

  const [auditLogs, setAuditLogs] = useState(() => {
    const saved = localStorage.getItem('placement_logs');
    return saved ? JSON.parse(saved) : DEFAULT_AUDIT_LOGS;
  });

  useEffect(() => {
    localStorage.setItem('placement_interviews', JSON.stringify(interviews));
  }, [interviews]);

  useEffect(() => {
    localStorage.setItem('placement_techs', JSON.stringify(technologies));
  }, [technologies]);

  useEffect(() => {
    localStorage.setItem('placement_announcements', JSON.stringify(announcements));
  }, [announcements]);

  useEffect(() => {
    localStorage.setItem('placement_feedbacks', JSON.stringify(feedbacks));
  }, [feedbacks]);

  useEffect(() => {
    localStorage.setItem('placement_logs', JSON.stringify(auditLogs));
  }, [auditLogs]);

  const addAuditLog = (text, icon = 'info') => {
    const newLog = {
      id: `log_${Date.now()}`,
      text,
      time: new Date().toLocaleString('en-US', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      icon
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const bookInterview = (bookingData) => {
    const newInterview = {
      id: `intv_${Date.now()}`,
      ...bookingData,
      status: 'Scheduled',
      meetingLink: `https://meet.jit.si/placement-portal-${bookingData.round.toLowerCase().replace(/\s+/g, '-')}`
    };

    setInterviews(prev => [newInterview, ...prev]);
    addAuditLog(`Student ${bookingData.studentName} booked ${bookingData.round} interview`, 'calendar');
    return newInterview;
  };

  const updateInterviewStatus = (id, newStatus) => {
    setInterviews(prev => prev.map(i => i.id === id ? { ...i, status: newStatus } : i));
    addAuditLog(`Interview #${id.slice(-4)} status updated to ${newStatus}`, 'check');
  };

  const addFeedback = (feedbackData) => {
    const newFb = {
      id: `fb_${Date.now()}`,
      ...feedbackData
    };
    setFeedbacks(prev => [newFb, ...prev]);

    // Update interview status to Completed
    if (feedbackData.interviewId) {
      updateInterviewStatus(feedbackData.interviewId, 'Completed');
    }
    addAuditLog(`Feedback added for student ${feedbackData.studentName}`, 'star');
    return newFb;
  };

  const addAnnouncement = (title, content, badge = 'Notice') => {
    const newAnn = {
      id: `ann_${Date.now()}`,
      title,
      content,
      date: new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }),
      badge,
      color: 'blue'
    };
    setAnnouncements(prev => [newAnn, ...prev]);
    addAuditLog(`New Announcement posted: "${title}"`, 'megaphone');
    return newAnn;
  };

  const addTechnology = (name, category) => {
    const newTech = {
      id: `tech_${Date.now()}`,
      name,
      category,
      count: 0
    };
    setTechnologies(prev => [...prev, newTech]);
    addAuditLog(`Technology '${name}' added`, 'plus');
  };

  return (
    <DataContext.Provider value={{
      interviews,
      technologies,
      interviewers,
      cabins,
      timeSlots,
      announcements,
      feedbacks,
      auditLogs,
      bookInterview,
      updateInterviewStatus,
      addFeedback,
      addAnnouncement,
      addTechnology,
      addAuditLog
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
