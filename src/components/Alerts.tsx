import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, MapPin, Clock, Users } from 'lucide-react';
import { mockDisasterAlerts } from '../data/mockData';

const Alerts: React.FC = () => {
  const { t } = useTranslation();
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'border-red-600 bg-red-50';
      case 'high': return 'border-orange-500 bg-orange-50';
      case 'medium': return 'border-yellow-500 bg-yellow-50';
      default: return 'border-blue-500 bg-blue-50';
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-600 text-white';
      case 'high': return 'bg-orange-500 text-white';
      case 'medium': return 'bg-yellow-500 text-white';
      default: return 'bg-blue-500 text-white';
    }
  };

  const getDisasterIcon = (type: string) => {
    const iconClass = "w-6 h-6";
    switch (type) {
      case 'hurricane': return '🌪️';
      case 'earthquake': return '🌍';
      case 'flood': return '🌊';
      case 'fire': return '🔥';
      case 'tornado': return '🌪️';
      case 'tsunami': return '🌊';
      default: return '⚠️';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{t('disasterAlerts')}</h1>
        <p className="text-lg text-gray-600 mt-2">Monitor active emergency situations and receive critical updates</p>
      </div>

      <div className="space-y-6">
        {mockDisasterAlerts.map((alert) => (
          <div
            key={alert.id}
            className={`bg-white rounded-lg shadow-lg border-l-4 ${getSeverityColor(alert.severity)} transition-all duration-200 hover:shadow-xl`}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{getDisasterIcon(alert.type)}</span>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{alert.title}</h2>
                    <div className="flex items-center space-x-4 mt-1">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getSeverityBadge(alert.severity)}`}>
                        {alert.severity.toUpperCase()}
                      </span>
                      <span className="text-sm text-gray-600">{alert.type.toUpperCase()}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right text-sm text-gray-500">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {new Date(alert.timestamp).toLocaleString()}
                  </div>
                </div>
              </div>

              <p className="text-gray-700 text-lg mb-4">{alert.description}</p>

              <div className="flex items-center text-gray-600 mb-4">
                <MapPin className="w-5 h-5 mr-2" />
                <span className="font-medium">{alert.location}</span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                    <Users className="w-5 h-5 mr-2" />
                    {t('affectedAreas')}
                  </h3>
                  <div className="space-y-1">
                    {alert.affectedAreas.map((area, index) => (
                      <span key={index} className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm mr-2 mb-1">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2" />
                    {t('instructions')}
                  </h3>
                  <div className="space-y-2">
                    {alert.instructions.slice(0, selectedAlert === alert.id ? alert.instructions.length : 3).map((instruction, index) => (
                      <div key={index} className="flex items-start">
                        <span className="inline-block w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span className="text-sm text-gray-700">{instruction}</span>
                      </div>
                    ))}
                  </div>
                  {alert.instructions.length > 3 && (
                    <button
                      onClick={() => setSelectedAlert(selectedAlert === alert.id ? null : alert.id)}
                      className="mt-2 text-red-600 text-sm font-medium hover:text-red-700 transition-colors"
                    >
                      {selectedAlert === alert.id ? 'Show Less' : `Show ${alert.instructions.length - 3} More Instructions`}
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200">
                <button className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors">
                  Emergency Response
                </button>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                  View on Map
                </button>
                <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                  Share Alert
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Alert Statistics */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-red-50 p-6 rounded-lg border border-red-200">
          <div className="text-center">
            <div className="text-3xl font-bold text-red-600">
              {mockDisasterAlerts.filter(a => a.severity === 'critical').length}
            </div>
            <div className="text-sm text-red-700 font-medium">Critical Alerts</div>
          </div>
        </div>
        <div className="bg-orange-50 p-6 rounded-lg border border-orange-200">
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600">
              {mockDisasterAlerts.filter(a => a.severity === 'high').length}
            </div>
            <div className="text-sm text-orange-700 font-medium">High Priority</div>
          </div>
        </div>
        <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-600">
              {mockDisasterAlerts.filter(a => a.severity === 'medium').length}
            </div>
            <div className="text-sm text-yellow-700 font-medium">Medium Priority</div>
          </div>
        </div>
        <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">
              {new Set(mockDisasterAlerts.flatMap(a => a.affectedAreas)).size}
            </div>
            <div className="text-sm text-blue-700 font-medium">Affected Areas</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alerts;