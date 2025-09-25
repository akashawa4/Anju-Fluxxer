import React from 'react';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, MapPin, Users, FileText, Thermometer, Droplets, Wind } from 'lucide-react';
import { mockDisasterAlerts, mockWeatherData, mockReliefCenters, mockLostItems } from '../data/mockData';

const Dashboard: React.FC = () => {
  const { t } = useTranslation();

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-600 text-white';
      case 'high': return 'bg-orange-500 text-white';
      case 'medium': return 'bg-yellow-500 text-white';
      default: return 'bg-blue-500 text-white';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'missing': return 'text-red-600';
      case 'found': return 'text-green-600';
      case 'safe': return 'text-blue-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{t('welcome')}</h1>
        <p className="text-lg text-gray-600 mt-2">{t('subtitle')}</p>
      </div>

      {/* Current Weather */}
      <div className="mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold mb-2">{t('weatherConditions')}</h2>
              <p className="text-3xl font-bold">{mockWeatherData.temperature}°F</p>
              <p className="text-lg">{mockWeatherData.condition}</p>
              <p className="text-sm opacity-90">{mockWeatherData.location}</p>
            </div>
            <div className="grid grid-cols-2 gap-4 text-right">
              <div className="flex items-center">
                <Droplets className="w-4 h-4 mr-2" />
                <span className="text-sm">{t('humidity')}: {mockWeatherData.humidity}%</span>
              </div>
              <div className="flex items-center">
                <Wind className="w-4 h-4 mr-2" />
                <span className="text-sm">{t('windSpeed')}: {mockWeatherData.windSpeed} mph</span>
              </div>
              <div className="flex items-center">
                <Thermometer className="w-4 h-4 mr-2" />
                <span className="text-sm">{t('pressure')}: {mockWeatherData.pressure}"</span>
              </div>
              <div className="flex items-center">
                <span className="text-sm">{t('visibility')}: {mockWeatherData.visibility} mi</span>
              </div>
            </div>
          </div>
          {mockWeatherData.alerts.length > 0 && (
            <div className="mt-4 p-3 bg-red-500 bg-opacity-20 rounded-lg">
              <p className="font-semibold mb-1">Active Weather Alerts:</p>
              {mockWeatherData.alerts.map((alert, index) => (
                <p key={index} className="text-sm">• {alert}</p>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-red-50 p-6 rounded-lg border border-red-200">
          <div className="flex items-center">
            <AlertTriangle className="w-8 h-8 text-red-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-red-600">Active Alerts</p>
              <p className="text-2xl font-bold text-red-900">{mockDisasterAlerts.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
          <div className="flex items-center">
            <MapPin className="w-8 h-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-blue-600">Relief Centers</p>
              <p className="text-2xl font-bold text-blue-900">{mockReliefCenters.filter(c => c.isActive).length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
          <div className="flex items-center">
            <Users className="w-8 h-8 text-yellow-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-yellow-600">Missing Persons</p>
              <p className="text-2xl font-bold text-yellow-900">
                {mockLostItems.filter(item => item.type === 'person' && item.status === 'missing').length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-green-50 p-6 rounded-lg border border-green-200">
          <div className="flex items-center">
            <FileText className="w-8 h-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-green-600">Resources Available</p>
              <p className="text-2xl font-bold text-green-900">24</p>
            </div>
          </div>
        </div>
      </div>

      {/* Current Alerts */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">{t('currentAlerts')}</h2>
        <div className="space-y-4">
          {mockDisasterAlerts.map((alert) => (
            <div key={alert.id} className="bg-white rounded-lg shadow-md border-l-4 border-red-600 p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getSeverityColor(alert.severity)}`}>
                      {alert.severity.toUpperCase()}
                    </span>
                    <span className="text-sm text-gray-500">{alert.type.toUpperCase()}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{alert.title}</h3>
                  <p className="text-gray-700 mb-2">{alert.description}</p>
                  <p className="text-sm text-gray-600">📍 {alert.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">
                    {new Date(alert.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Active Relief Centers */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">{t('activeReliefCenters')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mockReliefCenters.filter(center => center.isActive).map((center) => (
            <div key={center.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-900">{center.name}</h3>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">
                  {center.type.toUpperCase()}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-2">📍 {center.address}</p>
              <p className="text-gray-600 text-sm mb-3">📞 {center.contact}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  {t('occupancy')}: {center.currentOccupancy}/{center.capacity}
                </span>
                <div className="w-20 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${(center.currentOccupancy / center.capacity) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Lost & Found */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">{t('recentLostFound')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockLostItems.slice(0, 6).map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                <span className={`text-xs font-semibold ${getStatusColor(item.status)}`}>
                  {item.status.toUpperCase()}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-2">{item.description}</p>
              <p className="text-gray-600 text-sm">📍 {item.lastSeen.location}</p>
              <p className="text-gray-500 text-xs mt-2">
                {new Date(item.lastSeen.date).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;