export interface WeatherData {
  city: string;
  temp: number;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  forecast: ForecastDay[];
}

export interface ForecastDay {
  date: string;
  temp: number;
  icon: string;
  description: string;
}

export interface Attraction {
  id: string;
  name: string;
  description: string;
  rating?: number;
  imageUrl?: string;
  category: string;
}

export interface Trip {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget: number;
  notes: string;
  createdAt: string;
  lat?: number;
  lng?: number;
}
