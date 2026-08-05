import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext(null);

const DEFAULT_TECHNOLOGIES = [
  { id: 'tech_1', name: 'Python', category: 'Backend & Data Science' },
  { id: 'tech_2', name: 'Java', category: 'Enterprise Backend' },
  { id: 'tech_3', name: 'Selenium', category: 'Quality Assurance' },
  { id: 'tech_4', name: 'AWS Cloud', category: 'Infrastructure & DevOps' },
  { id: 'tech_5', name: 'React.js', category: 'Frontend Web' },
  { id: 'tech_6', name: 'Node.js', category: 'Backend JavaScript' },
  { id: 'tech_7', name: 'Data Engineering', category: 'Big Data & Pipelines' }
];

const DEFAULT_INTERVIEWERS = [
  { id: 'int_1', name: 'Amit Verma', role: 'Python Lead Developer', tech: 'Python' },
  { id: 'int_2', name: 'Neha Singh', role: 'Senior Java Architect', tech: 'Java' },
  { id: 'int_3', name: 'Rohit Kumar', role: 'Principal Cloud Engineer', tech: 'AWS Cloud' },
  { id: 'int_4', name: 'Priya HR', role: 'Talent Acquisition HR', tech: 'HR' },
  { id: 'int_5', name: 'Sanjay Manager', role: 'Engineering Director', tech: 'Management' }
];

const DEFAULT_CABINS = [
  { id: 'cab_1', name: 'Cabin 1', capacity: 4, floor: '2nd Floor' },
  { id: 'cab_2', name: 'Cabin 2', capacity: 6, floor: '2nd Floor' },
  { id: 'cab_3', name: 'Cabin 3', capacity: 4, floor: '3rd Floor' },
  { id: 'cab_4', name: 'Executive Suite', capacity: 8, floor: '4th Floor' }
];

// Operating Hours: Morning 09:00 AM to 11:00 PM Night (30 min slots)
const SLOTS_30_MIN = [
  '09:00 AM - 09:30 AM',
  '09:30 AM - 10:00 AM',
  '10:00 AM - 10:30 AM',
  '10:30 AM - 11:00 AM',
  '11:00 AM - 11:30 AM',
  '11:30 AM - 12:00 PM',
  '12:00 PM - 12:30 PM',
  '12:30 PM - 01:00 PM',
  '01:00 PM - 01:30 PM',
  '01:30 PM - 02:00 PM',
  '02:00 PM - 02:30 PM',
  '02:30 PM - 03:00 PM',
  '03:00 PM - 03:30 PM',
  '03:30 PM - 04:00 PM',
  '04:00 PM - 04:30 PM',
  '04:30 PM - 05:00 PM',
  '05:00 PM - 05:30 PM',
  '05:30 PM - 06:00 PM',
  '06:00 PM - 06:30 PM',
  '06:30 PM - 07:00 PM',
  '07:00 PM - 07:30 PM',
  '07:30 PM - 08:00 PM',
  '08:00 PM - 08:30 PM',
  '08:30 PM - 09:00 PM',
  '09:00 PM - 09:30 PM',
  '09:30 PM - 10:00 PM',
  '10:00 PM - 10:30 PM',
  '10:30 PM - 11:00 PM'
];

// Operating Hours: Morning 09:00 AM to 11:00 PM Night (1 hour slots)
const SLOTS_1_HOUR = [
  '09:00 AM - 10:00 AM',
  '10:00 AM - 11:00 AM',
  '11:00 AM - 12:00 PM',
  '12:00 PM - 01:00 PM',
  '01:00 PM - 02:00 PM',
  '02:00 PM - 03:00 PM',
  '03:00 PM - 04:00 PM',
  '04:00 PM - 05:00 PM',
  '05:00 PM - 06:00 PM',
  '06:00 PM - 07:00 PM',
  '07:00 PM - 08:00 PM',
  '08:00 PM - 09:00 PM',
  '09:00 PM - 10:00 PM',
  '10:00 PM - 11:00 PM'
];

const DEFAULT_ANNOUNCEMENTS = [
  {
    id: 'ann_1',
    title: 'Placement Drive Operating Hours Notice',
    content: 'Interview booking slots are open daily from 09:00 AM in the morning until 11:00 PM at night. Select your slot and submit for approval.',
    date: '06 Aug 2026',
    badge: 'Notice'
  }
];

export const DataProvider = ({ children }) => {
  const [interviews, setInterviews] = useState(() => {
    const saved = localStorage.getItem('placement_interviews_v3');
    return saved ? JSON.parse(saved) : [];
  });

  const [disabledSlots, setDisabledSlots] = useState(() => {
    const saved = localStorage.getItem('placement_disabled_slots_v3');
    return saved ? JSON.parse(saved) : [];
  });

  const [technologies, setTechnologies] = useState(DEFAULT_TECHNOLOGIES);
  const [interviewers, setInterviewers] = useState(DEFAULT_INTERVIEWERS);
  const [cabins, setCabins] = useState(DEFAULT_CABINS);
  const [announcements, setAnnouncements] = useState(DEFAULT_ANNOUNCEMENTS);
  const [feedbacks, setFeedbacks] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);

  useEffect(() => {
    localStorage.setItem('placement_interviews_v3', JSON.stringify(interviews));
  }, [interviews]);

  useEffect(() => {
    localStorage.setItem('placement_disabled_slots_v3', JSON.stringify(disabledSlots));
  }, [disabledSlots]);

  const addAuditLog = (text) => {
    const newLog = {
      id: `log_${Date.now()}`,
      text,
      time: new Date().toLocaleString('en-US', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const bookInterview = (bookingData) => {
    // Check if slot is already occupied on same date & cabin
    const conflict = interviews.find(
      i => i.date === bookingData.date &&
           i.cabin === bookingData.cabin &&
           i.timeSlot === bookingData.timeSlot &&
           i.status !== 'Rejected'
    );

    if (conflict) {
      throw new Error(`The slot "${bookingData.timeSlot}" in ${bookingData.cabin} on ${bookingData.date} is already filled.`);
    }

    const newInterview = {
      id: `intv_${Date.now()}`,
      ...bookingData,
      duration: bookingData.duration || '30 Minutes',
      status: 'Pending Approval'
    };

    setInterviews(prev => [newInterview, ...prev]);
    addAuditLog(`Student ${bookingData.studentName} requested interview booking for ${bookingData.technology} on ${bookingData.date} (${bookingData.timeSlot})`);
    return newInterview;
  };

  const approveInterview = (id, addNotificationCallback) => {
    setInterviews(prev => prev.map(i => {
      if (i.id === id) {
        const updated = { ...i, status: 'Approved' };
        if (addNotificationCallback) {
          addNotificationCallback(
            i.studentEmail,
            `Hey ${i.studentName}, your ${i.round} interview for ${i.technology} on ${i.date} at ${i.timeSlot} has been APPROVED by Administrator. Please be on time!`
          );
        }
        addAuditLog(`Admin APPROVED interview #${id.slice(-4)} for ${i.studentName}`);
        return updated;
      }
      return i;
    }));
  };

  const rejectInterview = (id, reason = '', addNotificationCallback) => {
    setInterviews(prev => prev.map(i => {
      if (i.id === id) {
        const updated = { ...i, status: 'Rejected' };
        if (addNotificationCallback) {
          addNotificationCallback(
            i.studentEmail,
            `Notice: Your ${i.round} interview request for ${i.date} at ${i.timeSlot} was not approved. ${reason || 'Please select an alternate available slot.'}`
          );
        }
        addAuditLog(`Admin REJECTED interview #${id.slice(-4)} for ${i.studentName}`);
        return updated;
      }
      return i;
    }));
  };

  const toggleSlotDisabled = (slotName) => {
    setDisabledSlots(prev => {
      const exists = prev.includes(slotName);
      if (exists) {
        addAuditLog(`Admin ENABLED slot "${slotName}"`);
        return prev.filter(s => s !== slotName);
      } else {
        addAuditLog(`Admin DISABLED slot "${slotName}"`);
        return [...prev, slotName];
      }
    });
  };

  const addFeedback = (feedbackData) => {
    const newFb = {
      id: `fb_${Date.now()}`,
      ...feedbackData
    };
    setFeedbacks(prev => [newFb, ...prev]);

    if (feedbackData.interviewId) {
      setInterviews(prev => prev.map(i => i.id === feedbackData.interviewId ? { ...i, status: 'Completed' } : i));
    }
    addAuditLog(`Feedback submitted for candidate ${feedbackData.studentName}`);
    return newFb;
  };

  return (
    <DataContext.Provider value={{
      interviews,
      disabledSlots,
      technologies,
      interviewers,
      cabins,
      slots30Min: SLOTS_30_MIN,
      slots1Hour: SLOTS_1_HOUR,
      announcements,
      feedbacks,
      auditLogs,
      bookInterview,
      approveInterview,
      rejectInterview,
      toggleSlotDisabled,
      addFeedback,
      addAuditLog
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
