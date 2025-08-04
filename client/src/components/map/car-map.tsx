import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Car } from '@shared/schema';
import { useTranslation } from 'react-i18next';

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface CarMapProps {
  cars: Car[];
  height?: string;
}

export function CarMap({ cars, height = "h-96" }: CarMapProps) {
  const { t } = useTranslation();
  const mapRef = useRef<L.Map | null>(null);

  // Filter cars that have valid coordinates
  const carsWithLocation = cars.filter(
    car => car.latitude && car.longitude && 
           !isNaN(parseFloat(car.latitude)) && 
           !isNaN(parseFloat(car.longitude))
  );

  // Default center (Tashkent)
  const defaultCenter: [number, number] = [41.2995, 69.2401];
  
  // Calculate center based on car locations
  const getMapCenter = (): [number, number] => {
    if (carsWithLocation.length === 0) return defaultCenter;
    
    const avgLat = carsWithLocation.reduce((sum, car) => sum + parseFloat(car.latitude!), 0) / carsWithLocation.length;
    const avgLng = carsWithLocation.reduce((sum, car) => sum + parseFloat(car.longitude!), 0) / carsWithLocation.length;
    
    return [avgLat, avgLng];
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'green';
      case 'maintenance':
        return 'orange';
      case 'inactive':
        return 'red';
      default:
        return 'gray';
    }
  };

  const createCustomIcon = (status: string) => {
    const color = getStatusColor(status);
    return L.divIcon({
      html: `<div style="background-color: ${color}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 1px 3px rgba(0,0,0,0.3);"></div>`,
      iconSize: [16, 16],
      iconAnchor: [8, 8],
      className: 'custom-car-marker'
    });
  };

  useEffect(() => {
    // Fit map to show all markers
    if (mapRef.current && carsWithLocation.length > 1) {
      const bounds = L.latLngBounds(
        carsWithLocation.map(car => [parseFloat(car.latitude!), parseFloat(car.longitude!)])
      );
      mapRef.current.fitBounds(bounds, { padding: [20, 20] });
    }
  }, [carsWithLocation]);

  if (carsWithLocation.length === 0) {
    return (
      <div className={`${height} bg-slate-100 rounded-lg flex items-center justify-center`}>
        <div className="text-center">
          <div className="text-4xl text-slate-400 mb-4">🗺️</div>
          <p className="text-slate-600" data-testid="text-no-locations">
            {t('mapPlaceholder')}
          </p>
          <p className="text-sm text-slate-500 mt-2">
            No cars with valid GPS coordinates found
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={height} data-testid="car-map">
      <MapContainer
        center={getMapCenter()}
        zoom={10}
        style={{ height: '100%', width: '100%' }}
        ref={mapRef}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {carsWithLocation.map((car) => (
          <Marker
            key={car.id}
            position={[parseFloat(car.latitude!), parseFloat(car.longitude!)]}
            icon={createCustomIcon(car.status)}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-semibold text-sm" data-testid={`popup-title-${car.id}`}>
                  {car.make} {car.model}
                </h3>
                <p className="text-xs text-gray-600" data-testid={`popup-plate-${car.id}`}>
                  {car.plateNumber}
                </p>
                <p className="text-xs mt-1">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                    car.status === 'active' ? 'bg-green-100 text-green-800' :
                    car.status === 'maintenance' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`} data-testid={`popup-status-${car.id}`}>
                    {t(car.status)}
                  </span>
                </p>
                {car.location && (
                  <p className="text-xs text-gray-600 mt-1" data-testid={`popup-location-${car.id}`}>
                    📍 {car.location}
                  </p>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
