import React from 'react';
import Map, { Marker, NavigationControl } from 'react-map-gl';

// Simple county centroids for Kenya
const COUNTY_COORDS = {
  Nairobi: { lat: -1.286389, lng: 36.817223 },
  Nakuru: { lat: -0.303099, lng: 36.080026 },
  Kiambu: { lat: -1.1714, lng: 36.8356 },
  Meru: { lat: 0.3556, lng: 37.8088 },
  Nyandarua: { lat: -0.185, lng: 36.557 },
  Nyeri: { lat: -0.4201, lng: 36.9510 },
  Kisumu: { lat: -0.0917, lng: 34.7680 },
  Mombasa: { lat: -4.0435, lng: 39.6682 }
};

const MapPanel = ({ farmers = [] }) => {
  const token = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;
  const style = import.meta.env.VITE_MAPBOX_STYLE || 'mapbox://styles/mapbox/streets-v11';

  // Prepare markers by mapping farmer.region to county centroid
  const markers = farmers
    .map(f => {
      const region = (f.region || f.location || '').trim();
      const county = Object.keys(COUNTY_COORDS).find(c => region.toLowerCase().includes(c.toLowerCase())) || null;
      if (!county) return null;
      const { lat, lng } = COUNTY_COORDS[county];
      return { id: f._id || f.id || `${region}-${Math.random()}`, lat, lng, name: `${f.firstName || ''} ${f.lastName || ''}`.trim() || 'Farmer', county };
    })
    .filter(Boolean);

  if (!token) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
        <div className="font-semibold text-yellow-800 mb-1">Map not configured</div>
        <div className="text-sm text-yellow-800">Set VITE_MAPBOX_ACCESS_TOKEN in frontend/.env to display farmer locations.</div>
      </div>
    );
  }

  return (
    <div className="rounded-xl overflow-hidden border">
      <div className="p-3 bg-gray-50 border-b">
        <div className="font-semibold text-gray-900">Farmer Locations</div>
        <div className="text-xs text-gray-600">Markers by county based on farmer.region</div>
      </div>
      <div style={{ height: 360 }}>
        <Map
          mapboxAccessToken={token}
          initialViewState={{ latitude: -0.0236, longitude: 37.9062, zoom: 5.2 }}
          mapStyle={style}
        >
          <NavigationControl position="top-left" />
          {markers.map(m => (
            <Marker key={m.id} latitude={m.lat} longitude={m.lng} anchor="bottom">
              <div className="bg-green-600 text-white text-[10px] px-2 py-1 rounded shadow">
                {m.county}
              </div>
            </Marker>
          ))}
        </Map>
      </div>
    </div>
  );
};

export default MapPanel;
