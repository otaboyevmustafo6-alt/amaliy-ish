import axios from 'axios';
import { WeatherData, ForecastDay } from '../types';

/** @ts-ignore */
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const weatherService = {
  getWeather: async (lat: number, lon: number): Promise<WeatherData> => {
    if (!API_KEY || API_KEY === 'YOUR_OPENWEATHER_API_KEY') {
      throw new Error("Iltimos, OpenWeather API kalitini kiriting.");
    }

    try {
      // Current weather
      const currentRes = await axios.get(`${BASE_URL}/weather`, {
        params: {
          lat,
          lon,
          appid: API_KEY,
          units: 'metric',
          lang: 'uz',
        },
      });

      // Forecast (5 days / 3 hours)
      const forecastRes = await axios.get(`${BASE_URL}/forecast`, {
        params: {
          lat,
          lon,
          appid: API_KEY,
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
      throw error;
    }
  },

  searchCity: async (query: string) => {
    try {
      const res = await axios.get('https://api.openweathermap.org/geo/1.0/direct', {
        params: {
          q: query,
          limit: 5,
          appid: API_KEY,
        },
      });
      return res.data;
    } catch (error) {
      console.error('City search error:', error);
      throw error;
    }
  }
};
