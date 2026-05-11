import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MapPin, Calendar, Wallet, FileText, AlertCircle, Loader2, Trash2, ArrowLeft, Sparkles } from 'lucide-react';
import { useTrips } from '../context/TripContext';
import { weatherService } from '../services/weatherService';
import { aiService } from '../services/aiService';
import { WeatherData, Attraction, Trip } from '../types';
import WeatherDisplay from '../components/WeatherDisplay';
import CityMap from '../components/CityMap';
import { cn } from '../lib/utils';

const TripDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTrip, removeTrip } = useTrips();
  
  const [trip, setTrip] = useState<Trip | undefined>();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [attractions, setAttractions] = useState<Attraction[]>([]);
  const [tips, setTips] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const data = getTrip(id!);
    if (!data) {
      setError('Sayohat topilmadi.');
      setIsLoading(false);
      return;
    }
    setTrip(data);
    fetchDetails(data);
  }, [id, getTrip]);

  const fetchDetails = async (tripData: Trip) => {
    try {
      setIsLoading(true);
      
      // If we don't have lat/lon, try to fetch it first
      let lat = tripData.lat;
      let lng = tripData.lng;
      
      if (!lat || !lng) {
        const cities = await weatherService.searchCity(tripData.destination);
        if (cities && cities.length > 0) {
          lat = cities[0].lat;
          lng = cities[0].lon;
        }
      }

      if (lat && lng) {
        const weatherData = await weatherService.getWeather(lat, lng);
        setWeather(weatherData);
        
        // Parallel fetch for AI data
        const [attractionList, travelTips] = await Promise.all([
          aiService.getRecommendations(tripData.destination),
          aiService.getTravelTips(tripData.destination)
        ]);
        
        setAttractions(attractionList);
        setTips(travelTips);
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Ma\'lumotlarni yuklashda xatolik.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = () => {
    if (window.confirm('Haqiqatan ham ushbu rejani o\'chirib tashlamoqchimisiz?')) {
      removeTrip(id!);
      navigate('/saved');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6">
        <Loader2 className="w-16 h-16 text-orange-400 animate-spin" />
        <p className="text-white/60 font-black font-mono text-sm uppercase tracking-[0.3em] animate-pulse">Ma'lumotlar yuklanmoqda...</p>
      </div>
    );
  }

  if (error || !trip) {
    return (
      <div className="min-h-[40vh] flex flex-col items-center justify-center gap-8 glass rounded-[3rem] p-16 text-center">
        <AlertCircle size={64} className="text-orange-400" />
        <div>
          <h3 className="text-4xl font-black mb-4 uppercase italic tracking-tighter">Xatolik!</h3>
          <p className="text-white/60 text-lg">{error}</p>
        </div>
        <button 
          onClick={() => navigate('/')}
          className="bg-white text-indigo-700 px-10 py-4 rounded-2xl font-black uppercase tracking-widest shadow-2xl hover:bg-orange-500 hover:text-white transition-all transform hover:scale-105"
        >
          Bosh sahifaga qaytish
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-24">
      {/* Header */}
      <section className="flex flex-col md:flex-row justify-between items-start gap-6 pt-4">
        <div className="space-y-4">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-white/50 hover:text-white transition-colors font-black text-xs uppercase tracking-[0.2em]"
          >
            <ArrowLeft size={16} /> Orqaga qaytish
          </button>
          <div className="flex items-center gap-6">
             <div className="w-20 h-20 bg-orange-500 rounded-[2rem] flex items-center justify-center shadow-2xl rotate-3">
               <MapPin className="text-white" size={40} />
             </div>
             <div>
               <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic">{trip.destination}</h1>
               <div className="flex items-center gap-6 text-white/60 text-sm font-bold uppercase tracking-widest">
                 <span className="flex items-center gap-2"><Calendar size={14} className="text-orange-400" /> {new Date(trip.startDate).toLocaleDateString('uz-UZ')} - {new Date(trip.endDate).toLocaleDateString('uz-UZ')}</span>
                 <span className="flex items-center gap-2"><Wallet size={14} className="text-orange-400" /> ${trip.budget}</span>
               </div>
             </div>
          </div>
        </div>
        <button 
          onClick={handleDelete}
          className="p-5 bg-white/10 backdrop-blur-md text-white/60 rounded-2xl hover:bg-red-500/80 hover:text-white transition-all shadow-xl hover:scale-110 active:scale-95 border border-white/10"
          title="Rejani o'chirish"
        >
          <Trash2 size={24} />
        </button>
      </section>

      {/* Weather Section */}
      {weather && (
        <section className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight">Ob-havo ma'lumotlari</h2>
          <WeatherDisplay data={weather} />
        </section>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Column: Map and Attractions */}
        <div className="lg:col-span-2 space-y-10">
          {/* Map */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight">Shahar xaritasi</h2>
            {(trip.lat && trip.lng) || (weather) ? (
              <CityMap 
                lat={trip.lat || 0} 
                lng={trip.lng || 0} 
                city={trip.destination} 
              />
            ) : (
              <div className="bg-gray-100 h-[400px] rounded-3xl flex items-center justify-center text-gray-400">Map unavailable</div>
            )}
          </section>

          {/* Attractions */}
          <section className="space-y-6">
             <div className="flex items-center justify-between">
                <h2 className="text-3xl font-black uppercase tracking-tighter">Diqqatga sazovor joylar</h2>
                <span className="bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border border-orange-500/20">AI tomonidan Tavsiya etilgan</span>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {attractions.length > 0 ? attractions.map((attr, idx) => (
                 <motion.div 
                   key={idx}
                   whileHover={{ scale: 1.02, y: -4 }}
                   className="glass p-8 rounded-[2.5rem] flex flex-col gap-6 hover:bg-white/20 transition-all shadow-2xl"
                 >
                    <div className="flex justify-between items-start">
                      <div className="bg-white/10 text-[10px] uppercase font-bold text-white/50 tracking-widest px-4 py-2 rounded-full border border-white/5">
                        {attr.category}
                      </div>
                      <Sparkles className="text-orange-400" size={18} />
                    </div>
                    <h4 className="text-2xl font-black uppercase tracking-tight">{attr.name}</h4>
                    <p className="text-white/60 text-sm leading-relaxed">{attr.description}</p>
                 </motion.div>
                )) : (
                 <div className="col-span-full p-16 text-center glass rounded-[2.5rem] text-white/40 italic">Tavsiyalar yuklanmadi.</div>
               )}
             </div>
          </section>
        </div>

        {/* Right Column: Notes and AI Tips */}
        <div className="space-y-10">
           {/* Travel Notes */}
           <section className="glass p-8 rounded-[3rem] shadow-2xl flex flex-col gap-6" id="notes-section">
              <div className="bg-white/5 p-6 rounded-[2rem] border border-white/5 min-h-[150px]">
                <p className="text-white/70 italic whitespace-pre-wrap leading-relaxed">
                  {trip.notes || "Hozircha hech qanday eslatma qo'shilmagan."}
                </p>
              </div>
           </section>

           {/* AI Travel Tips */}
           <section className="bg-orange-500/20 backdrop-blur-xl border border-orange-400/30 p-8 rounded-[3rem] shadow-2xl flex flex-col gap-6 relative overflow-hidden group">
              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-3">
                  <Sparkles className="text-yellow-700" />
                  <h3 className="text-xl font-bold text-yellow-900">AI Maslahatlari</h3>
                </div>
                <div className="text-yellow-800/80 prose prose-sm leading-relaxed">
                   {tips ? tips : "Maslahat olinmoqda..."}
                </div>
              </div>
              {/* Background accent */}
              <div className="absolute -right-4 -top-4 text-90 text-yellow-600/5 rotate-12 scale-150 select-none pointer-events-none font-black italic">
                TIPS
              </div>
           </section>

           {/* Budget Calculator Placeholder */}
           <section className="glass p-8 rounded-[3rem] shadow-2xl flex flex-col gap-6" id="budget-section">
              <h3 className="text-2xl font-black uppercase tracking-tight">Budjet</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-white/50 font-bold uppercase tracking-widest text-[10px]">Jami budjet</span>
                  <span className="font-bold">${trip.budget}</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[#F27D26] w-[10%]" />
                </div>
                <p className="text-[10px] text-white/30 text-center uppercase tracking-[0.2em] font-black">Tez kunda: Xarajatlarni kuzatib borish</p>
              </div>
           </section>
        </div>
      </div>
    </div>
  );
};

export default TripDetails;
