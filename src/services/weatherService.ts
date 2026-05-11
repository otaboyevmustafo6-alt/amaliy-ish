import axios from 'axios';
import { WeatherData, ForecastDay } from '../types';

const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const handleApiError = (error: any) => {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 401) {
      throw new Error("OpenWeather API kaliti noto'g'ri yoki hali faollashmagan. Agar yangi kalit yaratgan bo'lsangiz, u 1-2 soatdan keyin ishga tushishi mumkin. Iltimos, Sozlamalar (Secrets) bo'limida VITE_OPENWEATHER_API_KEY ni tekshiring.");
    }
    if (error.response?.status === 429) {
      throw new Error("API so'rovlar limiti tugadi (Free plan).");
    }
  }
  throw error;
};

export const weatherService = {
  getWeather: async (lat: number, lon: number): Promise<WeatherData> => {
    /** @ts-ignore */
    const key = import.meta.env.VITE_OPENWEATHER_API_KEY;
    if (!key || key === 'YOUR_OPENWEATHER_API_KEY' || key.trim() === '') {
      throw new Error("OpenWeather API kaliti topilmadi. Iltimos, Sozlamalar (Secrets) menyusidan VITE_OPENWEATHER_API_KEY ni qo'shing.");
    }

    try {
      // Current weather
      const currentRes = await axios.get(`${BASE_URL}/weather`, {
        params: {
          lat,
          lon,
          appid: key,
          units: 'metric',
          lang: 'uz',
        },
      });

      // Forecast (5 days / 3 hours)
      const forecastRes = await axios.get(`${BASE_URL}/forecast`, {
        params: {
          lat,
          lon,
          appid: key,
          units: 'metric',
          lang: 'uz',
        },
      });

      const current = currentRes.data;
      const forecastList = forecastRes.data.list;

      // Filter to get roughly one forecast per day (e.g., at 12:00:00)
      const dailyForecasts: ForecastDay[] = forecastList
        .filter((item: any) => item.dt_txt.includes('12:00:00'))
        .map((item: any) => ({
          date: item.dt_txt,
          temp: Math.round(item.main.temp),
          icon: item.weather[0].icon,
          description: item.weather[0].description,
        }));

      return {
        city: current.name,
        temp: Math.round(current.main.temp),
        description: current.weather[0].description,
        icon: current.weather[0].icon,
        humidity: current.main.humidity,
        windSpeed: current.wind.speed,
        forecast: dailyForecasts,
      };
    } catch (error) {
      console.error('Weather fetch error:', error);
      return handleApiError(error);
    }
  },

  searchCity: async (query: string) => {
    /** @ts-ignore */
    const key = import.meta.env.VITE_OPENWEATHER_API_KEY;
    if (!key || key === 'YOUR_OPENWEATHER_API_KEY' || key.trim() === '') {
      throw new Error("OpenWeather API kaliti kiritilmagan.");
    }

    try {
      const res = await axios.get('https://api.openweathermap.org/geo/1.0/direct', {
        params: {
          q: query,
          limit: 5,
          appid: key,
        },
      });
      return res.data;
    } catch (error) {
      console.error('City search error:', error);
      return handleApiError(error);
    }
  }
};
