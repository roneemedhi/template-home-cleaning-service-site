import { MapContainer, TileLayer, Polygon, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import { Check } from 'lucide-react';
import {
  mapCenter,
  mapZoom,
  serviceAreaPolygon,
  suburbs,
} from '@/data/coverage';
import { company } from '@/data/content';

// Leaflet's default marker images don't resolve under a bundler, so we point
// the icon at the imported asset URLs explicitly.
const markerIconInstance = new Icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function Coverage() {
  return (
    <section id="coverage" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl text-forest sm:text-4xl">Where we clean</h2>
          <p className="mt-4 text-forest/70">
            We proudly serve {company.serviceAreaLabel}. Explore the map to see
            if your neighborhood is in our service area.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {/* Interactive OpenStreetMap — no API key required. */}
          <div className="overflow-hidden rounded-2xl shadow-sm ring-1 ring-forest/10 lg:col-span-2">
            <MapContainer
              center={mapCenter}
              zoom={mapZoom}
              scrollWheelZoom={false}
              className="h-[420px] w-full"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Polygon
                positions={serviceAreaPolygon}
                pathOptions={{
                  color: '#8FA68E',
                  fillColor: '#8FA68E',
                  fillOpacity: 0.25,
                  weight: 2,
                }}
              />
              {suburbs.map((suburb) => (
                <Marker
                  key={suburb.name}
                  position={suburb.position}
                  icon={markerIconInstance}
                >
                  <Popup>{suburb.name}</Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {/* Same suburbs as a simple checklist. */}
          <div className="rounded-2xl bg-cream p-6">
            <h3 className="text-xl text-forest">Areas we serve</h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {suburbs.map((suburb) => (
                <li key={suburb.name} className="flex items-center gap-2 text-forest/80">
                  <Check className="h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                  <span>{suburb.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
