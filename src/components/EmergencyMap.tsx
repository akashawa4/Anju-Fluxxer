import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import { useTranslation } from 'react-i18next';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { mockDisasterAlerts, mockReliefCenters } from '../data/mockData';

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons
const disasterIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml;base64,' + btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#DC2626" width="32" height="32">
      <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
    </svg>
  `),
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

const reliefIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml;base64,' + btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#16A34A" width="32" height="32">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  `),
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

const EmergencyMap: React.FC = () => {
  const { t } = useTranslation();
  const [showDisasters, setShowDisasters] = useState(true);
  const [showReliefCenters, setShowReliefCenters] = useState(true);
  const [selectedType, setSelectedType] = useState<string>('all');

  // Center on Miami by default
  const mapCenter: [number, number] = [19.0760, 72.8777]; // Mumbai coordinates

  const getDisasterColor = (severity: string) => {
    switch (severity) {
      case 'critical': return '#DC2626';
      case 'high': return '#EA580C';
      case 'medium': return '#EAB308';
      default: return '#3B82F6';
    }
  };

  const filteredReliefCenters = selectedType === 'all' 
    ? mockReliefCenters 
    : mockReliefCenters.filter(center => center.type === selectedType);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{t('emergencyMaps')}</h1>
        <p className="text-lg text-gray-600 mt-2">Real-time emergency situation mapping and relief center locations</p>
      </div>

      {/* Map Controls */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={showDisasters}
                onChange={(e) => setShowDisasters(e.target.checked)}
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <span className="text-sm font-medium text-gray-700">{t('disasterZones')}</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={showReliefCenters}
                onChange={(e) => setShowReliefCenters(e.target.checked)}
                className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
              />
              <span className="text-sm font-medium text-gray-700">{t('reliefCenters')}</span>
            </label>
          </div>

          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Filter Centers:</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Types</option>
              <option value="shelter">Shelters</option>
              <option value="hospital">Hospitals</option>
              <option value="supplies">Supply Centers</option>
              <option value="evacuation">Evacuation Points</option>
            </select>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div style={{ height: '600px', width: '100%' }}>
          <MapContainer
            center={mapCenter}
            zoom={11}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            
            {/* Disaster Zones */}
            {showDisasters && mockDisasterAlerts.map((alert) => (
              <React.Fragment key={alert.id}>
                <Marker position={alert.coordinates} icon={disasterIcon}>
                  <Popup>
                    <div className="p-2">
                      <h3 className="font-bold text-red-600 mb-2">{alert.title}</h3>
                      <p className="text-sm mb-2">{alert.description}</p>
                      <p className="text-xs text-gray-600">
                        <strong>Severity:</strong> {alert.severity.toUpperCase()}
                      </p>
                      <p className="text-xs text-gray-600">
                        <strong>Type:</strong> {alert.type.toUpperCase()}
                      </p>
                      <p className="text-xs text-gray-600">
                        <strong>Time:</strong> {new Date(alert.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </Popup>
                </Marker>
                <Circle
                  center={alert.coordinates}
                  radius={alert.severity === 'critical' ? 5000 : alert.severity === 'high' ? 3000 : 2000}
                  color={getDisasterColor(alert.severity)}
                  fillColor={getDisasterColor(alert.severity)}
                  fillOpacity={0.2}
                />
              </React.Fragment>
            ))}

            {/* Relief Centers */}
            {showReliefCenters && filteredReliefCenters.map((center) => (
              <Marker key={center.id} position={center.coordinates} icon={reliefIcon}>
                <Popup>
                  <div className="p-2">
                    <h3 className="font-bold text-green-600 mb-2">{center.name}</h3>
                    <p className="text-sm mb-2">{center.address}</p>
                    <p className="text-xs text-gray-600 mb-1">
                      <strong>Type:</strong> {center.type.toUpperCase()}
                    </p>
                    <p className="text-xs text-gray-600 mb-1">
                      <strong>Contact:</strong> {center.contact}
                    </p>
                    <p className="text-xs text-gray-600 mb-1">
                      <strong>Capacity:</strong> {center.currentOccupancy}/{center.capacity}
                    </p>
                    <div className="text-xs text-gray-600">
                      <strong>Services:</strong>
                      <ul className="list-disc list-inside mt-1">
                        {center.services.map((service, index) => (
                          <li key={index}>{service}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Map Legend</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <h4 className="font-medium text-red-600 mb-2">Disaster Zones</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-red-600 rounded-full"></div>
                <span className="text-sm text-gray-700">Critical - Immediate evacuation</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                <span className="text-sm text-gray-700">High - Prepare to evacuate</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                <span className="text-sm text-gray-700">Medium - Monitor closely</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-medium text-green-600 mb-2">Relief Centers</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-green-600 rounded-full"></div>
                <span className="text-sm text-gray-700">Emergency Shelters</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
                <span className="text-sm text-gray-700">Medical Centers</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-purple-600 rounded-full"></div>
                <span className="text-sm text-gray-700">Supply Distribution</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-700 mb-2">Quick Actions</h4>
            <div className="space-y-2">
              <button className="w-full bg-red-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors">
                Report Emergency
              </button>
              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                Request Assistance
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyMap;