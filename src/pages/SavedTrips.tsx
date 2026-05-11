import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MapPin, Calendar, Wallet, Trash2, ArrowRight, Bookmark } from 'lucide-react';
import { useTrips } from '../context/TripContext';

const SavedTrips: React.FC = () => {
  const { trips, removeTrip } = useTrips();

  if (trips.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-10 text-center">
        <motion.div 
          initial={{ rotate: -10, scale: 0.9 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="w-32 h-32 glass rounded-[3rem] flex items-center justify-center shadow-2xl mb-4 relative"
        >
           <Bookmark className="text-white/20" size={64} />
           <div className="absolute -right-4 -top-4 w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center shadow-xl">
             <MapPin size={24} className="text-white" />
           </div>
        </motion.div>
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4 uppercase italic">Sizda hali saqlangan safarlar yo'q</h2>
          <p className="text-white/50 max-w-sm mx-auto font-bold uppercase tracking-widest text-xs leading-loose">Dunyoni kashf qilishni boshlang va birinchi safaringizni rejalashtiring.</p>
        </div>
        <Link 
          to="/plan" 
          className="bg-white text-indigo-700 px-12 py-5 rounded-[2rem] font-black uppercase tracking-widest hover:bg-orange-500 hover:text-white transition-all shadow-2xl hover:scale-105 active:scale-95"
        >
          Hoziroq boshlash
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-16">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div>
          <h1 className="text-6xl md:text-8xl font-black tracking-[ -0.05em] uppercase italic leading-none">Saqlanganlar</h1>
          <p className="text-white/50 mt-4 font-black uppercase tracking-[0.3em] text-[10px]">Barcha rejalashtirilgan sayohatlaringiz bir joyda</p>
        </div>
        <div className="px-8 py-5 glass rounded-[2.5rem] border border-white/20 flex items-center gap-6 shadow-2xl">
           <span className="text-5xl font-black text-orange-400 leading-none">{trips.length}</span>
           <span className="text-[10px] font-black uppercase text-white/40 leading-tight tracking-widest">Jami<br/>Safarlar</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pb-20">
        {trips.map((trip) => (
          <motion.div
            key={trip.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8 }}
            className="group relative glass rounded-[3rem] p-10 shadow-2xl border border-white/20 hover:bg-white/20 transition-all duration-500 overflow-hidden"
          >
            <div className="flex justify-between items-start mb-10 relative z-10">
               <div className="w-16 h-16 bg-white/5 rounded-[2rem] flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-all shadow-inner border border-white/5 group-hover:rotate-12">
                 <MapPin size={32} className="text-white/60 group-hover:text-white" />
               </div>
               <button 
                 onClick={() => removeTrip(trip.id)}
                 className="p-4 text-white/20 hover:text-red-400 transition-all hover:bg-red-400/10 rounded-2xl"
                 title="O'chirish"
               >
                 <Trash2 size={24} />
               </button>
            </div>

            <div className="space-y-6 relative z-10">
              <h3 className="text-3xl font-black truncate uppercase tracking-tight">{trip.destination}</h3>
              
              <div className="flex flex-wrap gap-6 text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">
                <div className="flex items-center gap-2"><Calendar size={14} className="text-orange-400"/> {new Date(trip.startDate).toLocaleDateString('uz-UZ')}</div>
                <div className="flex items-center gap-2"><Wallet size={14} className="text-orange-400"/> ${trip.budget}</div>
              </div>

              <div className="pt-8 flex justify-between items-center border-t border-white/10">
                <Link 
                  to={`/trip/${trip.id}`}
                  className="text-white font-black text-[10px] uppercase tracking-[0.3em] hover:text-orange-400 transition-all flex items-center gap-2 group/btn"
                >
                  Tafsilotlar <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform" />
                </Link>
                <span className="text-[10px] text-white/20 font-black uppercase font-mono">#{trip.id.slice(0, 5)}</span>
              </div>
            </div>

            {/* Background pattern */}
            <div className="absolute right-0 bottom-0 text-[10rem] font-black text-white/5 select-none pointer-events-none translate-x-1/4 translate-y-1/4 italic leading-none uppercase">
              {trip.destination.slice(0, 3)}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SavedTrips;
