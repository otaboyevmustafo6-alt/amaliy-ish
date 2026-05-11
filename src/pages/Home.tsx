import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, MapPin, TrendingUp, ArrowRight, Cloud } from 'lucide-react';
import { motion } from 'motion/react';
import { weatherService } from '../services/weatherService';
import { useTrips } from '../context/TripContext';
import { cn } from '../lib/utils';

const Home: React.FC = () => {
  const [search, setSearch] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { trips } = useTrips();

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (search.trim().length > 2) {
        setIsLoading(true);
        setError(null);
        try {
          const cities = await weatherService.searchCity(search);
          setResults(cities);
        } catch (err: any) {
          console.error(err);
          setError(err.message || "Xatolik yuz berdi");
          setResults([]);
        } finally {
          setIsLoading(false);
        }
      } else {
        setResults([]);
        setError(null);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const handleSelectCity = (city: any) => {
    // Navigate to plan with specific city info
    navigate('/plan', { 
      state: { 
        city: city.name, 
        country: city.country,
        lat: city.lat,
        lon: city.lon
      } 
    });
  };

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-[3rem] glass py-20 px-8 text-white">
        <div className="relative z-10 max-w-2xl">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl md:text-7xl font-black leading-tight tracking-tight mb-6"
          >
            Keyingi sarguzashtingizni <span className="text-orange-400">rejalashtiring</span>.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/60 mb-10 max-w-lg"
          >
            Ob-havo, diqqatga sazovor joylar va AI tavsiyalari bilan dunyoni kashf eting. Biz sizga mukammal sayohatni tashkil qilishda yordam beramiz.
          </motion.p>

          {/* Search bar */}
          <div className="relative">
            <div className="flex items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-2 shadow-2xl focus-within:bg-white/20 transition-all">
              <Search className="ml-4 text-white/50" size={24} />
              <input 
                type="text" 
                placeholder="Shahar yoki mamlakat nomi..." 
                className="w-full px-4 py-3 bg-transparent text-white focus:outline-none placeholder:text-white/40"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {isLoading && (
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                   <div className="w-5 h-5 border-2 border-orange-400 border-t-transparent rounded-full animate-spin"></div>
                </div>
              )}
            </div>

            {/* Search Results Dropdown */}
            {(results.length > 0 || error) && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full left-0 right-0 mt-2 glass rounded-2xl overflow-hidden z-50 divide-y divide-white/10"
              >
                {error && (
                  <div className="px-6 py-4 text-orange-400 text-sm font-bold bg-red-500/10 backdrop-blur-md">
                    {error}
                  </div>
                )}
                {results.map((city, idx) => (
                  <button 
                    key={idx}
                    onClick={() => handleSelectCity(city)}
                    className="w-full px-6 py-4 text-left flex items-center gap-4 hover:bg-white/10 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-orange-400">
                      <MapPin size={20} className="text-white/70 group-hover:text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">{city.name}</div>
                      <div className="text-sm text-white/50">{city.state ? `${city.state}, ` : ''}{city.country}</div>
                    </div>
                  </button>
                ))}
              </motion.div>
            )}
          </div>
        </div>

        {/* Decorative background element */}
        <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-orange-400 rounded-full blur-[120px] opacity-30 pointer-events-none" />
      </section>

      {/* Featured/Popular Destinations */}
      <section>
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-black tracking-tighter mb-2 uppercase">Ommabop shaharlar</h2>
            <p className="text-white/60">Sayohat uchun eng ko'p tanlangan yo'nalishlar</p>
          </div>
          <TrendingUp className="text-orange-400" size={28} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'Toshkent', country: 'O\'zbekiston', icon: '🏛️' },
            { name: 'Parij', country: 'Fransiya', icon: '🗼' },
            { name: 'Tokio', country: 'Yaponiya', icon: '🍣' }
          ].map((city, idx) => (
            <motion.div 
              key={city.name}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group cursor-pointer glass p-8 rounded-[2.5rem] flex flex-col justify-between h-56 hover:bg-white/20 transition-all shadow-2xl"
            >
              <div className="flex justify-between items-start">
                <span className="text-5xl">{city.icon}</span>
                <span className="bg-white/10 text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full group-hover:bg-orange-500 transition-colors">Yangi</span>
              </div>
              <div>
                <h3 className="text-2xl font-black text-white uppercase">{city.name}</h3>
                <div className="flex justify-between items-center">
                  <p className="text-white/50 text-sm font-medium">{city.country}</p>
                  <ArrowRight size={20} className="text-orange-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recent Trips Section */}
      {trips.length > 0 && (
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-black tracking-tighter uppercase">Sizning safarlaringiz</h2>
            <Link to="/saved" className="text-orange-400 font-bold flex items-center gap-1 hover:underline underline-offset-4">
              Barchasini ko'rish <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trips.slice(0, 4).map((trip) => (
              <Link 
                key={trip.id} 
                to={`/trip/${trip.id}`}
                className="glass p-6 rounded-3xl hover:bg-white/20 transition-all space-y-4 hover:scale-105"
              >
                <div className="flex justify-between items-center">
                  <div className="w-10 h-10 bg-white/10 rounded-2xl flex items-center justify-center">
                    <MapPin className="text-orange-400" size={20} />
                  </div>
                  <div className="text-[10px] font-bold text-white/40 uppercase tracking-tighter font-mono">
                    {new Date(trip.startDate).toLocaleDateString('uz-UZ')}
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-lg truncate text-white">{trip.destination}</h4>
                  <p className="text-xs text-white/50 line-clamp-1">{trip.notes || 'Rejalar mavjud'}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Benefits Selection */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10 py-16 border-t border-white/10">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 bg-orange-400/20 text-orange-400 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
            Xususiyatlar
          </div>
          <h2 className="text-4xl font-black tracking-tighter leading-none uppercase">Nega SayohatUz ni tanlashadi?</h2>
          <p className="text-white/60 max-w-md">
            Bizning ilovamiz yordamida sayohatingizni boshidanoq oxirigacha rejalashtirish oson va qiziqarli.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
           <div className="space-y-3">
             <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center shadow-md">
               <Cloud className="text-orange-400" size={24} />
             </div>
             <h4 className="font-bold uppercase tracking-wider text-sm">Jonli ob-havo</h4>
             <p className="text-sm text-white/50">Istalgan shahar uchun aniq va batafsil ob-havo ma'lumotlari.</p>
           </div>
           <div className="space-y-3">
             <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center shadow-md">
               <div className="text-xl">✨</div>
             </div>
             <h4 className="font-bold uppercase tracking-wider text-sm">AI Tavsiyalar</h4>
             <p className="text-sm text-white/50">Gemini sun'iy intellekti tomonidan tanlangan eng yaxshi joylar.</p>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
