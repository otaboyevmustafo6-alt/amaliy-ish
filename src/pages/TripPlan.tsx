import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, MapPin, Calendar, Wallet, FileText, Check, Plane } from 'lucide-react';
import { useTrips } from '../context/TripContext';
import { Trip } from '../types';
import { cn } from '../lib/utils';

const TripPlan: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { addTrip } = useTrips();
  
  const cityData = location.state || {};
  
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    destination: cityData.city || '',
    startDate: '',
    endDate: '',
    budget: 0,
    notes: '',
    lat: cityData.lat,
    lon: cityData.lon
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTrip: Trip = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      createdAt: new Date().toISOString(),
      lat: formData.lat,
      lng: formData.lon // Align with types interface
    };
    addTrip(newTrip);
    navigate(`/trip/${newTrip.id}`);
  };

  const steps = [
    { title: 'Yo\'nalish', icon: MapPin },
    { title: 'Sanalar', icon: Calendar },
    { title: 'Budjet', icon: Wallet },
    { title: 'Eslatmalar', icon: FileText }
  ];

  return (
    <div className="max-w-2xl mx-auto py-10">
      {/* Progress Stepper */}
      <div className="flex justify-between items-center mb-16 relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[1px] bg-white/20 -z-10" />
        {steps.map((s, idx) => (
          <div key={idx} className="flex flex-col items-center gap-2">
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500",
              step > idx + 1 ? "bg-orange-500 text-white shadow-lg" : 
              step === idx + 1 ? "bg-white text-indigo-700 scale-125 shadow-2xl" : "bg-white/10 text-white/40 border border-white/10 backdrop-blur-md"
            )}>
              {step > idx + 1 ? <Check size={20} /> : <s.icon size={20} />}
            </div>
            <span className={cn(
              "text-[10px] font-black uppercase tracking-[0.2em]",
              step === idx + 1 ? "text-white" : "text-white/40"
            )}>
              {s.title}
            </span>
          </div>
        ))}
      </div>

      <motion.form 
        onSubmit={handleSubmit}
        className="glass rounded-[3rem] p-12 space-y-10"
      >
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <h2 className="text-4xl font-black tracking-tighter uppercase italic">Qayerga bormoqchisiz?</h2>
                <p className="text-white/60">Ilovamiz siz uchun hamma narsani tayyorlaydi.</p>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-white/50 tracking-widest ml-4">Shahar nomi</label>
                <input 
                  type="text" 
                  required
                  placeholder="Masalan: Samarqand"
                  className="w-full bg-white/10 border border-white/20 rounded-2xl px-8 py-5 focus:bg-white/20 focus:ring-4 focus:ring-white/10 transition-all outline-none text-white placeholder:text-white/30"
                  value={formData.destination}
                  onChange={e => setFormData({...formData, destination: e.target.value})}
                />
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <h2 className="text-4xl font-black tracking-tighter uppercase italic">Safaringiz qachon?</h2>
                <p className="text-white/60">Siz tanlagan sanangizdagi ob-havoni ko'rsatamiz.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-white/50 tracking-widest ml-4">Boshlanish sanasi</label>
                  <input 
                    type="date" 
                    required
                    className="w-full bg-white/10 border border-white/20 rounded-2xl px-8 py-5 focus:bg-white/20 transition-all outline-none text-white [color-scheme:dark]"
                    value={formData.startDate}
                    onChange={e => setFormData({...formData, startDate: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-white/50 tracking-widest ml-4">Tugash sanasi</label>
                  <input 
                    type="date" 
                    required
                    className="w-full bg-white/10 border border-white/20 rounded-2xl px-8 py-5 focus:bg-white/20 transition-all outline-none text-white [color-scheme:dark]"
                    value={formData.endDate}
                    onChange={e => setFormData({...formData, endDate: e.target.value})}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <h2 className="text-4xl font-black tracking-tighter uppercase italic">Qancha budjet ajratdingiz?</h2>
                <p className="text-white/60">Bu sizga mos joylarni topishimizga yordam beradi.</p>
              </div>
              <div className="space-y-2 relative">
                <label className="text-[10px] font-black uppercase text-white/50 tracking-widest ml-4">Summa (USD)</label>
                <div className="relative">
                  <input 
                    type="number" 
                    placeholder="0"
                    className="w-full bg-white/10 border border-white/20 rounded-2xl px-8 py-5 focus:bg-white/20 transition-all outline-none pl-14 text-white placeholder:text-white/30"
                    value={formData.budget || ''}
                    onChange={e => setFormData({...formData, budget: Number(e.target.value)})}
                  />
                  <Wallet className="absolute left-6 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                </div>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <h2 className="text-4xl font-black tracking-tighter uppercase italic">Qo'shimcha eslatmalar</h2>
                <p className="text-white/60">Hech narsani unutib qoldirmaslik uchun.</p>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-white/50 tracking-widest ml-4">Eslatma...</label>
                <textarea 
                  rows={4}
                  placeholder="Mehmonxona bron qilish, muzey chiptalari va h.k."
                  className="w-full bg-white/10 border border-white/20 rounded-2xl px-8 py-5 focus:bg-white/20 transition-all outline-none text-white placeholder:text-white/30"
                  value={formData.notes}
                  onChange={e => setFormData({...formData, notes: e.target.value})}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-between pt-10">
          {step > 1 ? (
            <button 
              type="button"
              onClick={prevStep}
              className="flex items-center gap-2 text-white/60 font-black uppercase tracking-widest hover:text-white transition-colors"
            >
              <ChevronLeft size={20} /> Orqaga
            </button>
          ) : <div />}

          {step < 4 ? (
            <button 
              type="button"
              onClick={nextStep}
              className="bg-white text-indigo-700 px-10 py-4 rounded-2xl font-black uppercase tracking-widest flex items-center gap-2 hover:bg-orange-500 hover:text-white transition-all shadow-2xl scale-100 hover:scale-105 active:scale-95"
            >
              Keyingisi <ChevronRight size={20} />
            </button>
          ) : (
            <button 
              type="submit"
              className="bg-orange-500 text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest flex items-center gap-2 hover:bg-white hover:text-indigo-700 transition-all shadow-2xl scale-100 hover:scale-105 active:scale-95 border border-white/20"
            >
              Rejani saqlash <Plane size={20} />
            </button>
          )}
        </div>
      </motion.form>
    </div>
  );
};

export default TripPlan;
