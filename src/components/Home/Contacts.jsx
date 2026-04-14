import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Clock, Mail, MessageSquare, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';

const Contacts = () => {
  const [step, setStep] = useState(0); // 0: Date, 1: Time, 2: Form, 3: Success
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [isPM, setIsPM] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ email: '', description: '' });

  // Web3Forms integration - REPLACE WITH YOUR ACTUAL KEY
  const ACCESS_KEY = "YOUR_ACCESS_KEY_HERE";

  // Calendar Logic
  const daysInMonth = (date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = (date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const isPastDate = (day) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const checkDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return checkDate < today;
  };

  const isToday = (day) => {
    const today = new Date();
    return today.getDate() === day &&
      today.getMonth() === currentMonth.getMonth() &&
      today.getFullYear() === currentMonth.getFullYear();
  };

  const handleDaySelect = (day) => {
    if (isPastDate(day)) return;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    setSelectedDate(date);
    setStep(1);
  };

  const handleTimeSelect = (time) => {
    setSelectedTime(time);
    setStep(2);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const fullTime = `${selectedTime} ${isPM ? 'PM' : 'AM'}`;
    const formattedDate = selectedDate.toLocaleDateString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    const body = {
      access_key: ACCESS_KEY,
      subject: `New Private Consultation Enquiry: ${formattedDate}`,
      date: formattedDate,
      time: fullTime,
      email: formData.email,
      message: formData.description,
      from_name: "Orion Portfolio Website"
    };

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });

      if (res.ok) {
        setStep(3);
      } else {
        alert("Submission failed. Please try again or contact us directly.");
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const nextMonth = () => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() + 1)));
  const prevMonth = () => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() - 1)));

  const timeSlots = ["09:00", "10:00", "11:00", "01:00", "02:00", "03:00", "04:00", "05:00"];

  return (
    <section id="contact" className="bg-[#f0f4f8] py-32 px-8 border-t border-black/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">

        {/* Left Column: Context */}
        <div className="lg:col-span-5 space-y-10">
          <div className="space-y-6">
            <h2 className="text-5xl  font-bold text-[#001c3b] leading-tight">
              Secure Your Private Consultation
            </h2>
            <p className="text-lg  text-slate-600 leading-relaxed max-w-md">
              Access our global advisory network. Schedule a discreet evaluation of your capital structure with our senior partners.
            </p>
          </div>

          <div className="grid gap-8">
            <div className="flex gap-5 items-center p-4 bg-white rounded-2xl shadow-sm border border-black/5 transition-transform hover:scale-[1.02]">
              <div className="w-12 h-12 rounded-full bg-[#001c3b] flex items-center justify-center text-white">
                <Mail size={22} />
              </div>
              <div>
                <h4 className="font-bold text-[#001c3b]">Global Reach</h4>
                <p className="text-sm text-slate-500">Zurich | Singapore | London | NY</p>
              </div>
            </div>
            <div className="flex gap-5 items-center p-4 bg-white rounded-2xl shadow-sm border border-black/5 transition-transform hover:scale-[1.02]">
              <div className="w-12 h-12 rounded-full bg-[#001c3b] flex items-center justify-center text-white">
                <CheckCircle size={22} />
              </div>
              <div>
                <h4 className="font-bold text-[#001c3b]">Absolute Privacy</h4>
                <p className="text-sm text-slate-500">End-to-end institutional discretion</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Multi-step Form */}
        <div className="lg:col-span-7">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] border border-black/[0.03] min-h-[480px] flex flex-col">

            {/* Step 0: Calendar */}
            {step === 0 && (
              <div className="animate-in fade-in duration-500">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="text-xl  font-bold text-[#001c3b]">
                      {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">Select an available date for your evaluation</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={prevMonth} className="p-2 rounded-xl hover:bg-slate-50 text-[#001c3b] border border-slate-100 transition-colors">
                      <ChevronLeft size={18} />
                    </button>
                    <button onClick={nextMonth} className="p-2 rounded-xl hover:bg-slate-50 text-[#001c3b] border border-slate-100 transition-colors">
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-2 mb-4">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                    <div key={d} className="text-center text-[10px] font-bold text-slate-300 uppercase tracking-[0.2em] py-1">{d}</div>
                  ))}
                  {[...Array(firstDayOfMonth(currentMonth))].map((_, i) => (
                    <div key={`empty-${i}`} className="h-10"></div>
                  ))}
                  {[...Array(daysInMonth(currentMonth))].map((_, i) => {
                    const day = i + 1;
                    const past = isPastDate(day);
                    const today = isToday(day);
                    return (
                      <button
                        key={day}
                        disabled={past}
                        onClick={() => handleDaySelect(day)}
                        className={`
                          h-10 w-full flex items-center justify-center rounded-xl text-sm font-semibold transition-all
                          ${past ? 'text-slate-200 cursor-not-allowed' : 'hover:bg-[#001c3b] hover:text-white text-[#001c3b]'}
                          ${today ? 'border-2 border-[#001c3b]/10' : ''}
                        `}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 1: Time Selection */}
            {step === 1 && (
              <div className="animate-in fade-in duration-500 space-y-6 flex-grow">
                <div className="flex items-center gap-4 mb-2">
                  <button onClick={() => setStep(0)} className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 transition-colors">
                    <ChevronLeft size={20} />
                  </button>
                  <div>
                    <h3 className="text-2xl  font-bold text-[#001c3b]">Preferred Time</h3>
                    <p className="text-sm text-slate-400 font-medium">Coordinate with our Zurich time gateway</p>
                  </div>
                </div>

                <div className="flex bg-slate-100 p-1 rounded-xl w-fit mx-auto">
                  <button
                    onClick={() => setIsPM(false)}
                    className={`px-8 py-2 rounded-lg text-sm font-bold transition-all ${!isPM ? 'bg-white text-[#001c3b] shadow-sm' : 'text-slate-500'}`}
                  >
                    AM
                  </button>
                  <button
                    onClick={() => setIsPM(true)}
                    className={`px-8 py-2 rounded-lg text-sm font-bold transition-all ${isPM ? 'bg-white text-[#001c3b] shadow-sm' : 'text-slate-500'}`}
                  >
                    PM
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {timeSlots.map(time => (
                    <button
                      key={time}
                      onClick={() => handleTimeSelect(time)}
                      className="py-4 px-2 rounded-2xl border border-slate-100 text-[#001c3b] font-bold hover:blue-900 transition-all hover:border-[#001c3b] hover:bg-slate-50 text-center"
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Form Details */}
            {step === 2 && (
              <div className="animate-in fade-in duration-500 space-y-8 flex-grow">
                <div className="flex items-center gap-4">
                  <button onClick={() => setStep(1)} className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 transition-colors">
                    <ChevronLeft size={20} />
                  </button>
                  <div>
                    <h3 className="text-2xl font-bold text-[#001c3b]">Final Details</h3>
                    <p className="text-sm text-slate-400 font-medium">Briefly outline your portfolio requirements</p>
                  </div>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                    <input
                      required
                      type="email"
                      placeholder="name@institutional.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-[#001c3b]/10 transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Description</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Outline your inquiry (discreet)..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-[#001c3b]/10 transition-all font-medium resize-none"
                    ></textarea>
                  </div>
                  <button
                    disabled={loading}
                    className="w-full bg-[#001c3b] text-white py-5 rounded-2xl font-bold hover:opacity-90 transition-all shadow-xl shadow-[#001c3b]/20 disabled:opacity-70 flex items-center justify-center gap-3"
                  >
                    {loading ? "Processing Institutional Request..." : "Submit Consultation Request"}
                  </button>
                </form>
              </div>
            )}

            {/* Step 3: Success */}
            {step === 3 && (
              <div className="animate-in zoom-in duration-700 flex flex-col items-center justify-center space-y-8 py-10 flex-grow">
                <div className="w-24 h-24 rounded-full bg-slate-50 flex items-center justify-center text-[#001c3b] border border-black/5 animate-bounce">
                  <CheckCircle size={48} />
                </div>
                <div className="text-center space-y-4">
                  <h3 className="text-3xl  font-bold text-[#001c3b]">Request Received</h3>
                  <p className="text-slate-500 max-w-sm mx-auto font-medium">
                    Your enquiry has been securely transmitted. A senior partner will contact you within 24 business hours for a discreet evaluation.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setStep(0);
                    setFormData({ email: '', description: '' });
                    setSelectedDate(null);
                    setSelectedTime(null);
                  }}
                  className="px-10 py-4 rounded-2xl border border-slate-200 text-[#001c3b] font-bold hover:bg-slate-50 transition-all"
                >
                  Schedule Another Window
                </button>
              </div>
            )}

            {/* Global Footer in Modal */}
            {step < 3 && (
              <div className="mt-10 pt-6 border-t border-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-black/5">
                    <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3JEtl2HTDLfy9LMacVE9_k91SfaeRlWTTD8718CWBGfs6dXov5xy8vsw2hl0iCnfYvWKvG3BTjaMpihQnoWcQw5pbx-sLwH9DLZ0CkO25t7eCnooFeUgkJ5DM8pZcJkQMiXdBjjosEbXL0_H2iNbAGQ2dEW0bNiqkHLHakEhgWoS3gETwKn0vpVyOXIL3ZN_tI9H1sYbbBmhaoUSgXfFBaWtmGGuv4-AFcokV2-pGct9ijtMhFo2s7hirde7fy6ruq5Q1AsTfR3s" alt="Advisor" />
                  </div>
                  <span className="text-xs font-bold text-[#001c3b]">Consultation with Alistair Vance</span>
                </div>
                <div className="flex gap-1">
                  {[0, 1, 2].map(s => (
                    <div key={s} className={`h-1 rounded-full transition-all ${step >= s ? 'w-6 bg-[#001c3b]' : 'w-2 bg-slate-100'}`}></div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacts;