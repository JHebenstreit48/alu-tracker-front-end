import Map, { NavigationControl } from 'react-map-gl';
import { LngLatBounds } from 'mapbox-gl';

import { useRef, useEffect, useState, useCallback, useMemo } from 'react';
import MapPin from '@/components/Brands/Map/MapPin';

import type { Brand } from '@/types/Brands';

import 'mapbox-gl/dist/mapbox-gl.css';

import '@/scss/brands/map/brandMap.scss';

interface MapDisplayProps {
  manufacturers: Brand[];
}

type LocatedBrand = Brand & { location: { lat: number; lng: number } };

/* Placeholder brands can have no location yet; keep them off the map. */
const hasLocation = (m: Brand): m is LocatedBrand =>
  m.location != null &&
  Number.isFinite(m.location.lat) &&
  Number.isFinite(m.location.lng);

/* Touch screens (phones/tablets) only: one finger scrolls the page,
   two fingers move the map. Mouse/desktop behaves as before. */
const IS_TOUCH_SCREEN =
  typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

export default function MapDisplay({ manufacturers }: MapDisplayProps) {
  const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;
  const MAPBOX_STYLE_URL = import.meta.env.VITE_MAPBOX_STYLE_URL;

  const mapRef = useRef<InstanceType<typeof Map> | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  const located = useMemo(() => manufacturers.filter(hasLocation), [manufacturers]);

  const handleMapLoad = useCallback(() => {
    setMapLoaded(true);
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded || located.length === 0) return;

    if (located.length === 1) {
      const { lat, lng } = located[0].location;
      map.flyTo({ center: [lng, lat], zoom: 5, duration: 1000 });
    } else {
      const bounds = new LngLatBounds();
      located.forEach(({ location }) => bounds.extend([location.lng, location.lat]));
      map.fitBounds(bounds, { padding: 80, duration: 1000 });
    }
  }, [located, mapLoaded]);

  if (!MAPBOX_TOKEN || !MAPBOX_STYLE_URL) {
    return <div className="error-message">Map configuration missing.</div>;
  }

  return (
    <div className="map-wrapper">
      <div className="map-container">
        <Map
          ref={mapRef}
          mapboxAccessToken={MAPBOX_TOKEN}
          mapStyle={MAPBOX_STYLE_URL}
          initialViewState={{
            latitude: 20,
            longitude: 0,
            zoom: 2,
          }}
          onLoad={handleMapLoad}
          style={{ width: '100%', height: '100%' }}
          maxBounds={[-180, -85, 180, 85]}
          attributionControl={true}
          cooperativeGestures={IS_TOUCH_SCREEN}
        >
          <NavigationControl position="top-left" />
          {located.map((m) => (
            <MapPin
              key={m.slug}
              manufacturer={m}
            />
          ))}
        </Map>
      </div>
    </div>
  );
}