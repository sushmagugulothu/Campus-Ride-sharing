import { GoogleMap, useLoadScript, Marker } from '@react-google-maps/api';
import { useMemo } from 'react';

// FIX: Define libraries outside to prevent unintentional re-renders
const LIBRARIES = ['places'];
const mapStyle = { width: '100%', height: '400px', borderRadius: '20px' };

const MapContainer = ({ rides = [] }) => {
  const { isLoaded, loadError } = useLoadScript({
    // Ensure this matches your .env variable name exactly
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: LIBRARIES
  });

  // Default center (Hyderabad)
  const center = useMemo(() => ({ lat: 17.385, lng: 78.486 }), []);

  // Show specific error message if API key is wrong or API not enabled
  if (loadError) return (
    <div className="h-[400px] flex flex-col items-center justify-center bg-red-50 text-red-600 rounded-2xl p-4 border-2 border-red-100">
      <p className="font-bold">Google Maps Error</p>
      <p className="text-sm text-center">Check if "Maps JavaScript API" is enabled in Google Console and your API Key is correct.</p>
    </div>
  );

  if (!isLoaded) return <div className="h-[400px] flex items-center justify-center bg-blue-50 text-blue-600 animate-pulse rounded-2xl">Loading Maps...</div>;

  return (
    <GoogleMap 
      zoom={11} 
      center={center} 
      mapContainerStyle={mapStyle}
      options={{
        streetViewControl: false,
        mapTypeControl: false,
        fullscreenControl: false
      }}
    >
      {rides.map(ride => {
        // Validation check for coordinates to prevent crash
        const coords = ride.origin?.location?.coordinates;
        if (!coords || coords.length < 2) return null;

        return (
          <Marker 
            key={ride._id} 
            position={{ 
              lat: coords[1], // Latitude is second in GeoJSON
              lng: coords[0]  // Longitude is first in GeoJSON
            }} 
            title={ride.origin.address}
          />
        );
      })}
    </GoogleMap>
  );
};

export default MapContainer;