import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Phone, MapPin, Clock, Search, Filter, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { mockEmergencyContacts } from '../data/mockData';

const Contacts: React.FC = () => {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState('all');

  const serviceTypes = [
    'Emergency Coordination',
    'Evacuation Information', 
    'Shelter Information',
    'Volunteer Services'
  ];

  const filteredContacts = mockEmergencyContacts.filter(contact => {
    const matchesSearch = searchQuery === '' || 
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.area.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesService = selectedService === 'all' || contact.service === selectedService;
    
    return matchesSearch && matchesService;
  });

  const availableContacts = mockEmergencyContacts.filter(c => c.isAvailable).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{t('contacts')}</h1>
        <p className="text-lg text-gray-600 mt-2">Essential emergency contact information and services</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-green-50 p-6 rounded-lg border border-green-200">
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-sm font-medium text-green-600">Services Available</p>
              <p className="text-2xl font-bold text-green-900">{availableContacts}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
          <div className="flex items-center space-x-3">
            <Phone className="w-8 h-8 text-blue-600" />
            <div>
              <p className="text-sm font-medium text-blue-600">Total Contacts</p>
              <p className="text-2xl font-bold text-blue-900">{mockEmergencyContacts.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
          <div className="flex items-center space-x-3">
            <MapPin className="w-8 h-8 text-purple-600" />
            <div>
              <p className="text-sm font-medium text-purple-600">Coverage Areas</p>
              <p className="text-2xl font-bold text-purple-900">
                {new Set(mockEmergencyContacts.map(c => c.area)).size}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex-1 min-w-64">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search contacts by name, service, or area..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-500" />
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Services</option>
              {serviceTypes.map(service => (
                <option key={service} value={service}>{service}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Emergency Contacts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {filteredContacts.map((contact) => (
          <div key={contact.id} className="bg-white rounded-lg shadow-md border hover:shadow-lg transition-shadow">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{contact.name}</h3>
                  <p className="text-blue-600 font-medium text-sm mb-2">{contact.service}</p>
                </div>
                <div className="flex items-center space-x-1">
                  {contact.isAvailable ? (
                    <>
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-xs text-green-600 font-medium">Available</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-red-500" />
                      <span className="text-xs text-red-600 font-medium">Unavailable</span>
                    </>
                  )}
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-gray-500" />
                  <span className="text-lg font-mono font-semibold text-gray-900">{contact.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-gray-500" />
                  <span className="text-gray-600">{contact.area}</span>
                </div>
              </div>

              <div className="flex space-x-3">
                <a
                  href={`tel:${contact.phone.replace(/[^\d]/g, '')}`}
                  className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium text-center transition-colors ${
                    contact.isAvailable
                      ? 'bg-green-600 text-white hover:bg-green-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Call Now
                </a>
                <button className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                  More Info
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredContacts.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📞</div>
          <h3 className="text-xl font-medium text-gray-900 mb-2">No contacts found</h3>
          <p className="text-gray-600">Try adjusting your search criteria or filters</p>
        </div>
      )}

      {/* Critical Emergency Numbers */}
      <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6">
        <h2 className="text-xl font-bold text-red-800 mb-4 flex items-center">
          <AlertTriangle className="w-6 h-6 mr-2" />
          Critical Indian Emergency Numbers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-red-600 mb-1">112</div>
            <div className="text-sm text-red-700 font-medium">National Emergency</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-red-600 mb-1">100</div>
            <div className="text-sm text-red-700 font-medium">Police</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-red-600 mb-1">108</div>
            <div className="text-sm text-red-700 font-medium">Ambulance</div>
          </div>
        </div>
      </div>

      {/* Additional Resources */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow border">
          <h4 className="font-semibold text-gray-900 mb-2">Fire Emergency</h4>
          <p className="text-lg font-mono text-blue-600">101</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border">
          <h4 className="font-semibold text-gray-900 mb-2">Disaster Management</h4>
          <p className="text-lg font-mono text-blue-600">1078</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border">
          <h4 className="font-semibold text-gray-900 mb-2">Women Helpline</h4>
          <p className="text-lg font-mono text-blue-600">1091</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border">
          <h4 className="font-semibold text-gray-900 mb-2">Child Helpline</h4>
          <p className="text-lg font-mono text-blue-600">1098</p>
        </div>
      </div>
    </div>
  );
};

export default Contacts;