import React from 'react';
import { Cloud, Droplets, Wind, Thermometer, Calendar as CalendarIcon } from 'lucide-react';
import { WeatherData } from '../types';

interface WeatherDisplayProps {
  data: WeatherData;
}

const WeatherDisplay: React.FC<WeatherDisplayProps> = ({ data }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Main Current Weather */}
      <div className="md:col-span-1 glass p-8 rounded-[3rem] flex flex-col justify-between shadow-2xl">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-[10px] font-black uppercase text-white/50 tracking-[0.2em] mb-1">Hozirgi harorat</h3>
            <div className="text-6xl font-black text-white">{data.temp}°</div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-orange-400/20 blur-xl rounded-full" />
            <img 
              src={`https://openweathermap.org/img/wn/${data.icon}@2x.png`} 
              alt={data.description}
              className="w-20 h-20 relative z-10"
            />
          </div>
        </div>
        
        <div className="space-y-6">
           <div className="text-xl font-bold capitalize text-orange-400 italic">{data.description}</div>
           <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
             <div className="flex items-center gap-2">
               <Droplets size={16} className="text-cyan-400" />
               <span className="text-xs font-bold text-white/60 tracking-wider uppercase">{data.humidity}% namlik</span>
             </div>
             <div className="flex items-center gap-2">
               <Wind size={16} className="text-white/40" />
               <span className="text-xs font-bold text-white/60 tracking-wider uppercase">{data.windSpeed} km/s</span>
             </div>
           </div>
        </div>
      </div>

      {/* 5-Day Forecast */}
      <div className="md:col-span-2 glass p-8 rounded-[3rem] shadow-2xl overflow-hidden relative group">
        <div className="flex justify-between items-center mb-8">
          <h3 className="font-black tracking-[0.2em] uppercase text-[10px] text-white/50">Kelgusi kunlar</h3>
          <CalendarIcon size={16} className="text-orange-400" />
        </div>
        <div className="flex justify-between overflow-x-auto gap-8 no-scrollbar pb-2">
          {data.forecast.map((day, idx) => (
            <div key={idx} className="flex flex-col items-center gap-6 min-w-[90px] group/item">
              <span className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">
                {new Date(day.date).toLocaleDateString('uz-UZ', { weekday: 'short' })}
              </span>
              <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center border border-white/5 group-hover/item:bg-white/10 transition-colors shadow-inner">
                 <img src={`https://openweathermap.org/img/wn/${day.icon}.png`} alt="weather" className="w-10 h-10" />
              </div>
              <div className="text-2xl font-black text-white">{day.temp}°</div>
            </div>
          ))}
        </div>
        {/* Subtle background glow */}
        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-indigo-500 opacity-10 blur-[100px] pointer-events-none" />
      </div>
    </div>
  );
};

export default WeatherDisplay;
