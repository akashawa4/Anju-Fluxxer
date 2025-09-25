import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, User, Package, Phone, MapPin, Calendar, Plus, Filter } from 'lucide-react';
import { mockLostItems } from '../data/mockData';

const LostFound: React.FC = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'all' | 'missing' | 'found' | 'safe'>('all');
  const [itemType, setItemType] = useState<'all' | 'person' | 'item'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showReportModal, setShowReportModal] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'missing': return 'bg-red-100 text-red-800 border-red-200';
      case 'found': return 'bg-green-100 text-green-800 border-green-200';
      case 'safe': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'missing': return '❌';
      case 'found': return '✅';
      case 'safe': return '🔵';
      default: return '⚪';
    }
  };

  const filteredItems = mockLostItems.filter(item => {
    const matchesTab = activeTab === 'all' || item.status === activeTab;
    const matchesType = itemType === 'all' || item.type === itemType;
    const matchesSearch = searchQuery === '' || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.lastSeen.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesTab && matchesType && matchesSearch;
  });

  const getItemIcon = (type: string) => {
    return type === 'person' ? <User className="w-5 h-5" /> : <Package className="w-5 h-5" />;
  };

  const statusCounts = {
    all: mockLostItems.length,
    missing: mockLostItems.filter(item => item.status === 'missing').length,
    found: mockLostItems.filter(item => item.status === 'found').length,
    safe: mockLostItems.filter(item => item.status === 'safe').length,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{t('lostFoundPortal')}</h1>
        <p className="text-lg text-gray-600 mt-2">Help reunite people and recover lost items during emergencies</p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4 mb-6">
        <button
          onClick={() => setShowReportModal(true)}
          className="bg-red-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>{t('reportMissing')}</span>
        </button>
        <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center space-x-2">
          <Search className="w-5 h-5" />
          <span>{t('searchFound')}</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex flex-wrap gap-4 items-center justify-between">
          <div className="flex-1 min-w-64">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, description, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={itemType}
              onChange={(e) => setItemType(e.target.value as any)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Types</option>
              <option value="person">People</option>
              <option value="item">Items</option>
            </select>
          </div>
        </div>
      </div>

      {/* Status Tabs */}
      <div className="bg-white rounded-lg shadow-md mb-6">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {Object.entries(statusCounts).map(([status, count]) => (
              <button
                key={status}
                onClick={() => setActiveTab(status as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === status
                    ? 'border-red-600 text-red-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)} ({count})
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    {getItemIcon(item.type)}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                    <span className="text-sm text-gray-600">{item.type}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="text-lg">{getStatusIcon(item.status)}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${getStatusColor(item.status)}`}>
                    {item.status.toUpperCase()}
                  </span>
                </div>
              </div>

              <p className="text-gray-700 text-sm mb-4 line-clamp-3">{item.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">{item.lastSeen.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-gray-500 flex-shrink-0" />
                  <span className="text-sm text-gray-600">
                    {new Date(item.lastSeen.date).toLocaleDateString()} at {new Date(item.lastSeen.date).toLocaleTimeString()}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-gray-500 flex-shrink-0" />
                  <span className="text-sm text-gray-600">{item.contact}</span>
                </div>
              </div>

              <div className="flex space-x-2">
                <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                  {t('viewDetails')}
                </button>
                <button className="flex-1 bg-gray-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors">
                  {t('contact')}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-medium text-gray-900 mb-2">No items found</h3>
          <p className="text-gray-600">Try adjusting your search criteria or filters</p>
        </div>
      )}

      {/* Statistics */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-red-50 p-6 rounded-lg border border-red-200">
          <div className="text-center">
            <div className="text-3xl font-bold text-red-600">
              {mockLostItems.filter(item => item.status === 'missing').length}
            </div>
            <div className="text-sm text-red-700 font-medium">Currently Missing</div>
          </div>
        </div>
        <div className="bg-green-50 p-6 rounded-lg border border-green-200">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">
              {mockLostItems.filter(item => item.status === 'found').length}
            </div>
            <div className="text-sm text-green-700 font-medium">Found & Recovered</div>
          </div>
        </div>
        <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">
              {mockLostItems.filter(item => item.type === 'person').length}
            </div>
            <div className="text-sm text-blue-700 font-medium">People Reports</div>
          </div>
        </div>
        <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600">
              {mockLostItems.filter(item => item.type === 'item').length}
            </div>
            <div className="text-sm text-purple-700 font-medium">Item Reports</div>
          </div>
        </div>
      </div>

      {/* Report Modal (Simple placeholder) */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Report Missing Person/Item</h2>
            <p className="text-gray-600 mb-6">This would open a detailed form to report missing persons or items. In a real implementation, this would collect comprehensive information and photos.</p>
            <div className="flex space-x-4">
              <button
                onClick={() => setShowReportModal(false)}
                className="flex-1 bg-gray-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowReportModal(false)}
                className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-red-700 transition-colors"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LostFound;