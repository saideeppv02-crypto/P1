import React from 'react';
import { useData } from '../../context/DataContext';
import { Clock, ShieldAlert, ToggleLeft, ToggleRight, CheckCircle2 } from 'lucide-react';

export const TimeSlotsManagement = () => {
  const { slots30Min, slots1Hour, disabledSlots, toggleSlotDisabled } = useData();

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
      
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Time Slots Configuration</h2>
          <p className="text-xs text-slate-500">Enable or disable specific 30-minute and 1-hour interview slots.</p>
        </div>
        <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
          <Clock className="w-5 h-5" />
        </div>
      </div>

      {/* 30-Min Slots Grid */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">30-Minute Interview Slots</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {slots30Min.map((slot) => {
            const isDisabled = disabledSlots.includes(slot);
            return (
              <div
                key={slot}
                className={`p-3.5 rounded-2xl border flex items-center justify-between transition-all ${
                  isDisabled ? 'bg-rose-50 border-rose-200 text-rose-800' : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              >
                <div>
                  <div className="font-bold text-xs">{slot}</div>
                  <span className={`text-[10px] font-bold ${isDisabled ? 'text-rose-600' : 'text-emerald-600'}`}>
                    {isDisabled ? 'Disabled by Admin' : 'Active / Available'}
                  </span>
                </div>
                <button
                  onClick={() => toggleSlotDisabled(slot)}
                  className="p-1 rounded-lg hover:bg-white/50"
                  title={isDisabled ? 'Enable Slot' : 'Disable Slot'}
                >
                  {isDisabled ? <ToggleLeft className="w-6 h-6 text-rose-500" /> : <ToggleRight className="w-6 h-6 text-emerald-600" />}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 1-Hour Slots Grid */}
      <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">1-Hour Interview Slots</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {slots1Hour.map((slot) => {
            const isDisabled = disabledSlots.includes(slot);
            return (
              <div
                key={slot}
                className={`p-3.5 rounded-2xl border flex items-center justify-between transition-all ${
                  isDisabled ? 'bg-rose-50 border-rose-200 text-rose-800' : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              >
                <div>
                  <div className="font-bold text-xs">{slot}</div>
                  <span className={`text-[10px] font-bold ${isDisabled ? 'text-rose-600' : 'text-emerald-600'}`}>
                    {isDisabled ? 'Disabled by Admin' : 'Active / Available'}
                  </span>
                </div>
                <button
                  onClick={() => toggleSlotDisabled(slot)}
                  className="p-1 rounded-lg hover:bg-white/50"
                  title={isDisabled ? 'Enable Slot' : 'Disable Slot'}
                >
                  {isDisabled ? <ToggleLeft className="w-6 h-6 text-rose-500" /> : <ToggleRight className="w-6 h-6 text-emerald-600" />}
                </button>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
