import React, { createContext, useContext, useState, useEffect } from 'react';

export interface LocationState {
  latitude: number;
  longitude: number;
  addressName: string;
  isDetecting: boolean;
  radiusKm: number;
}

interface LocationContextType {
  location: LocationState;
  detectLocation: () => void;
  setManualLocation: (name: string, lat: number, lng: number) => void;
  calculateDistance: (lat: number, lng: number) => number;
  isNearby: (lat: number, lng: number) => boolean;
}

// Default central reference coordinates matching Android LocationUtils.kt
const DEFAULT_LAT = 28.6139;
const DEFAULT_LNG = 77.2090;
const MAX_RADIUS_KM = 5.0;

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const LocationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [location, setLocation] = useState<LocationState>({
    latitude: DEFAULT_LAT,
    longitude: DEFAULT_LNG,
    addressName: 'Sector 12, Main Market (Default)',
    isDetecting: false,
    radiusKm: MAX_RADIUS_KM
  });

  const detectLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    setLocation(prev => ({ ...prev, isDetecting: true }));

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          addressName: 'Current Detected Location',
          isDetecting: false,
          radiusKm: MAX_RADIUS_KM
        });
      },
      (error) => {
        console.warn('Geolocation error:', error.message);
        setLocation(prev => ({
          ...prev,
          isDetecting: false,
          addressName: 'Sector 12, Central (Fallback)'
        }));
      },
      { timeout: 8000, enableHighAccuracy: true }
    );
  };

  const setManualLocation = (name: string, lat: number, lng: number) => {
    setLocation({
      latitude: lat,
      longitude: lng,
      addressName: name,
      isDetecting: false,
      radiusKm: MAX_RADIUS_KM
    });
  };

  // Great-circle Haversine distance formula (in Kilometers)
  const calculateDistance = (lat: number, lng: number): number => {
    const R = 6371; // Earth radius in km
    const dLat = ((lat - location.latitude) * Math.PI) / 180;
    const dLon = ((lng - location.longitude) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((location.latitude * Math.PI) / 180) *
        Math.cos((lat * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c;
    return Math.round(d * 10) / 10;
  };

  const isNearby = (lat: number, lng: number): boolean => {
    return calculateDistance(lat, lng) <= MAX_RADIUS_KM;
  };

  return (
    <LocationContext.Provider
      value={{
        location,
        detectLocation,
        setManualLocation,
        calculateDistance,
        isNearby
      }}
    >
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
};
