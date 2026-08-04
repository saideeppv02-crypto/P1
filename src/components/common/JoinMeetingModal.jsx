import React, { useState } from 'react';
import { Video, Mic, MicOff, VideoOff, PhoneOff, Monitor, Users, MessageSquare, ShieldCheck } from 'lucide-react';

export const JoinMeetingModal = ({ isOpen, onClose, interview }) => {
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);

  if (!isOpen || !interview) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 text-white rounded-3xl shadow-2xl max-w-4xl w-full overflow-hidden border border-slate-800 flex flex-col h-[650px]">
        
        {/* Header */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white text-sm">
              HD
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">{interview.round} - {interview.technology}</h3>
              <p className="text-[11px] text-slate-400">Interviewer: {interview.interviewer} | Cabin: {interview.cabin}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Room Active
            </span>
          </div>
        </div>

        {/* Video Grid */}
        <div className="flex-1 bg-slate-950 p-4 grid grid-cols-1 md:grid-cols-2 gap-4 relative overflow-hidden">
          
          {/* Main Participant Video (Interviewer) */}
          <div className="bg-slate-800/90 rounded-2xl relative overflow-hidden border border-slate-700 flex flex-col items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600"
              alt="Interviewer"
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-lg border border-slate-700 flex items-center gap-2 text-xs font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              <span>{interview.interviewer} (Interviewer)</span>
            </div>
          </div>

          {/* Student Self Camera */}
          <div className="bg-slate-900 rounded-2xl relative overflow-hidden border border-slate-800 flex flex-col items-center justify-center">
            {isVideoOn ? (
              <img
                src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=600"
                alt="Student Camera"
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center text-slate-500">
                <VideoOff className="w-12 h-12 mb-2" />
                <span className="text-xs">Camera Turned Off</span>
              </div>
            )}
            <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-lg border border-slate-700 flex items-center gap-2 text-xs font-medium">
              <span>{interview.studentName} (You)</span>
              {!isMicOn && <MicOff className="w-3 h-3 text-rose-500" />}
            </div>
          </div>

          {/* Screen Share Overlay Indicator */}
          {isScreenSharing && (
            <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-blue-600/90 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg backdrop-blur-md flex items-center gap-2">
              <Monitor className="w-4 h-4" />
              Sharing your screen with interviewer
            </div>
          )}
        </div>

        {/* Meeting Controls Bar */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
            <span>00:14:22</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMicOn(!isMicOn)}
              className={`p-3 rounded-2xl transition-all ${
                isMicOn ? 'bg-slate-800 text-slate-200 hover:bg-slate-700' : 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
              }`}
            >
              {isMicOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setIsVideoOn(!isVideoOn)}
              className={`p-3 rounded-2xl transition-all ${
                isVideoOn ? 'bg-slate-800 text-slate-200 hover:bg-slate-700' : 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
              }`}
            >
              {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setIsScreenSharing(!isScreenSharing)}
              className={`p-3 rounded-2xl transition-all ${
                isScreenSharing ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`}
            >
              <Monitor className="w-5 h-5" />
            </button>

            <button
              onClick={onClose}
              className="p-3 bg-rose-600 hover:bg-rose-700 text-white rounded-2xl transition-all shadow-lg shadow-rose-600/30 px-6 font-bold flex items-center gap-2 text-sm"
            >
              <PhoneOff className="w-5 h-5" />
              Leave Room
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300">
              <Users className="w-4 h-4" />
            </button>
            <button className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300">
              <MessageSquare className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
