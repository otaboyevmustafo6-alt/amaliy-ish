import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Trip } from '../types';

interface TripContextType {
  trips: Trip[];
  addTrip: (trip: Trip) => void;
  removeTrip: (id: string) => void;
  getTrip: (id: string) => Trip | undefined;
}

const TripContext = createContext<TripContextType | undefined>(undefined);

export const TripProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [trips, setTrips] = useState<Trip[]>([]);

  useEffect(() => {
    const savedTrips = localStorage.getItem('sayohat_trips');
    if (savedTrips) {
      try {
        setTrips(JSON.parse(savedTrips));
      } catch (e) {
        console.error('Failed to parse saved trips', e);
      }
    }
  }, []);

  const addTrip = (trip: Trip) => {
    const updatedTrips = [trip, ...trips];
    setTrips(updatedTrips);
    localStorage.setItem('sayohat_trips', JSON.stringify(updatedTrips));
  };

  const removeTrip = (id: string) => {
    const updatedTrips = trips.filter(t => t.id !== id);
    setTrips(updatedTrips);
    localStorage.setItem('sayohat_trips', JSON.stringify(updatedTrips));
  };

  const getTrip = (id: string) => {
    return trips.find(t => t.id === id);
  };

  return (
    <TripContext.Provider value={{ trips, addTrip, removeTrip, getTrip }}>
      {children}
    </TripContext.Provider>
  );
};

export const useTrips = () => {
  const context = useContext(TripContext);
  if (!context) {
    throw new Error('useTrips must be used within a TripProvider');
  }
  return context;
};
