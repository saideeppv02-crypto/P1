import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Upload, CheckCircle2, FileText, Phone, Mail, GraduationCap } from 'lucide-react';

export const StudentProfile = () => {
  const { currentUser, updateUserProfile } = useAuth();
  
  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '9876543210');
  const [degree, setDegree] = useState(currentUser?.degree || 'B.Sc Computer Science');
  const [passingYear, setPassingYear] = useState(currentUser?.passingYear || '2025');
  const [resumeFile, setResumeFile] = useState(currentUser?.resumeUrl || null);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateUserProfile({
      name,
      phone,
      degree,
      passingYear,
      resumeUrl: resumeFile
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleFileUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      setResumeFile(e.target.files[0].name);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Profile Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-5 border-b border-slate-100 dark:border-slate-800 pb-6 mb-6">
          <img
            src={currentUser?.avatar}
            alt={name}
            className="w-20 h-20 rounded-2xl object-cover ring-4 ring-blue-500/20 shadow-md"
          />
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">{currentUser?.name}</h2>
            <p className="text-xs text-slate-500">{currentUser?.email}</p>
            <span className="inline-block px-3 py-0.5 rounded-full bg-blue-50 text-blue-600 text-xs font-bold mt-2">
              Degree: {currentUser?.degree || 'B.Sc Computer Science'}
            </span>
          </div>
        </div>

        {savedSuccess && (
          <div className="mb-6 p-3 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Profile and Degree details updated successfully!</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-600 mb-1">Degree & Branch</label>
              <select
                value={degree}
                onChange={(e) => setDegree(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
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
              <label className="block text-xs font-bold text-slate-600 mb-1">Passing Year</label>
              <input
                type="text"
                value={passingYear}
                onChange={(e) => setPassingYear(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Resume Upload Area */}
          <div className="pt-4">
            <label className="block text-xs font-bold text-slate-600 mb-2">Resume / CV Upload</label>
            <div className="border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-all rounded-2xl p-6 text-center bg-slate-50 dark:bg-slate-800/50">
              <Upload className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
                Drag and drop your PDF resume here, or <span className="text-blue-600 underline">browse</span>
              </p>
              <p className="text-[11px] text-slate-400 mt-1">Supports PDF, DOCX (Max size 5MB)</p>
              <input
                type="file"
                accept=".pdf,.docx"
                onChange={handleFileUpload}
                className="hidden"
                id="resume-file-input"
              />
              <label
                htmlFor="resume-file-input"
                className="mt-3 inline-block px-4 py-1.5 bg-blue-50 text-blue-600 text-xs font-bold rounded-lg cursor-pointer hover:bg-blue-100"
              >
                Choose File
              </label>

              {resumeFile && (
                <div className="mt-4 p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-blue-600" />
                    <span className="font-bold text-slate-800 dark:text-slate-200">{resumeFile}</span>
                  </div>
                  <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded font-bold">Uploaded</span>
                </div>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all shadow-md shadow-blue-500/20"
          >
            Save Profile & Degree Changes
          </button>
        </form>
      </div>

    </div>
  );
};
