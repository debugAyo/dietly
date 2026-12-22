import React, { useState } from 'react';
import { X, Calendar, Clock, Video, CheckCircle2 } from 'lucide-react';
import { Dietitian } from '../types';

interface TelehealthModalProps {
  dietitian: Dietitian | null;
  onClose: () => void;
  onSuccess: () => void;
}

export const TelehealthModal: React.FC<TelehealthModalProps> = ({ dietitian, onClose, onSuccess }) => {
  const [selectedDate, setSelectedDate] = useState('2026-11-01');
  const [selectedTime, setSelectedTime] = useState('14:00');
  const [reason, setReason] = useState('Blood sugar management and Nigerian meal planning');
  const [isBooked, setIsBooked] = useState(false);

  if (!dietitian) return null;

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBooked(true);
    setTimeout(() => {
      onSuccess();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl relative border border-slate-200">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {isBooked ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Consultation Booked!</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Your video consultation with {dietitian.name} is confirmed for {selectedDate} at {selectedTime}. A calendar invite and secure video link have been sent to your email.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{dietitian.image}</span>
              <div>
                <h3 className="font-bold text-slate-900">{dietitian.name}</h3>
                <p className="text-xs text-emerald-700 font-medium">{dietitian.specialty}</p>
              </div>
            </div>

            <form onSubmit={handleBooking} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Select Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Select Time Slot
                </label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600 bg-white"
                >
                  <option value="10:00">10:00 AM WAT</option>
                  <option value="14:00">02:00 PM WAT</option>
                  <option value="16:30">04:30 PM WAT</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Health Discussion Focus
                </label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  rows={3}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center gap-2"
              >
                <Video className="w-4 h-4" />
                <span>Confirm Video Booking (₦5,000)</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
