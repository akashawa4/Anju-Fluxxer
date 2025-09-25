import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FileText, AlertTriangle, Shield, RefreshCw, Search, Tag, ChevronDown, ChevronRight } from 'lucide-react';
import { mockResources } from '../data/mockData';

const Resources: React.FC = () => {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedResource, setExpandedResource] = useState<string | null>(null);

  const categoryIcons = {
    emergency: AlertTriangle,
    preparation: Shield,
    recovery: RefreshCw,
    contacts: FileText,
  };

  const categoryColors = {
    emergency: 'bg-red-50 border-red-200 text-red-700',
    preparation: 'bg-blue-50 border-blue-200 text-blue-700',
    recovery: 'bg-green-50 border-green-200 text-green-700',
    contacts: 'bg-purple-50 border-purple-200 text-purple-700',
  };

  const priorityColors = {
    high: 'bg-red-100 text-red-800',
    medium: 'bg-yellow-100 text-yellow-800',
    low: 'bg-green-100 text-green-800',
  };

  const filteredResources = mockResources.filter(resource => {
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  const categoryCounts = {
    all: mockResources.length,
    emergency: mockResources.filter(r => r.category === 'emergency').length,
    preparation: mockResources.filter(r => r.category === 'preparation').length,
    recovery: mockResources.filter(r => r.category === 'recovery').length,
    contacts: mockResources.filter(r => r.category === 'contacts').length,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{t('emergencyResources')}</h1>
        <p className="text-lg text-gray-600 mt-2">Essential guides and information for emergency preparedness and response</p>
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search resources by title, content, or tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="bg-white rounded-lg shadow-md mb-6">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6 overflow-x-auto">
            {Object.entries(categoryCounts).map(([category, count]) => {
              const IconComponent = category !== 'all' ? categoryIcons[category as keyof typeof categoryIcons] : FileText;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap flex items-center space-x-2 ${
                    selectedCategory === category
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                  <span>
                    {category === 'all' ? 'All Resources' : t(category)} ({count})
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Resources List */}
      <div className="space-y-6">
        {filteredResources.map((resource) => {
          const IconComponent = categoryIcons[resource.category as keyof typeof categoryIcons];
          const isExpanded = expandedResource === resource.id;
          
          return (
            <div key={resource.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className={`p-2 rounded-lg border ${categoryColors[resource.category as keyof typeof categoryColors]}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-xl font-semibold text-gray-900 mb-2">{resource.title}</h2>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${priorityColors[resource.priority as keyof typeof priorityColors]}`}>
                          {resource.priority.toUpperCase()} PRIORITY
                        </span>
                        <span className="text-sm text-gray-600 capitalize">
                          {resource.category}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1 mb-4">
                        {resource.tags.map((tag, index) => (
                          <span key={index} className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                            <Tag className="w-3 h-3 mr-1" />
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setExpandedResource(isExpanded ? null : resource.id)}
                    className="ml-4 p-2 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    {isExpanded ? (
                      <ChevronDown className="w-5 h-5" />
                    ) : (
                      <ChevronRight className="w-5 h-5" />
                    )}
                  </button>
                </div>

                {isExpanded && (
                  <div className="border-t border-gray-200 pt-4">
                    <div className="prose max-w-none">
                      <div className="whitespace-pre-line text-gray-700 text-sm leading-relaxed">
                        {resource.content}
                      </div>
                    </div>
                    <div className="flex space-x-3 mt-6">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                        Download PDF
                      </button>
                      <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                        Share Resource
                      </button>
                      <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                        Print Guide
                      </button>
                    </div>
                  </div>
                )}

                {!isExpanded && (
                  <div className="flex justify-between items-center">
                    <p className="text-sm text-gray-600 line-clamp-2">
                      Click to view detailed {resource.category} information and instructions...
                    </p>
                    <button
                      onClick={() => setExpandedResource(resource.id)}
                      className="text-blue-600 text-sm font-medium hover:text-blue-700 transition-colors"
                    >
                      Read More
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📚</div>
          <h3 className="text-xl font-medium text-gray-900 mb-2">No resources found</h3>
          <p className="text-gray-600">Try adjusting your search criteria or category filter</p>
        </div>
      )}

      {/* Quick Action Resources */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-red-50 p-6 rounded-lg border border-red-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold text-red-800">Emergency Contacts</h3>
          </div>
          <div className="space-y-2 text-sm text-red-700">
            <p><strong>Emergency Services:</strong> 911</p>
            <p><strong>Poison Control:</strong> 1-800-222-1222</p>
            <p><strong>Red Cross:</strong> 1-800-RED-CROSS</p>
          </div>
        </div>

        <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Shield className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-blue-800">Quick Preparedness</h3>
          </div>
          <div className="space-y-2 text-sm text-blue-700">
            <p>✓ Emergency Kit Ready</p>
            <p>✓ Family Communication Plan</p>
            <p>✓ Important Documents Secured</p>
          </div>
        </div>

        <div className="bg-green-50 p-6 rounded-lg border border-green-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <RefreshCw className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-green-800">Recovery Resources</h3>
          </div>
          <div className="space-y-2 text-sm text-green-700">
            <p><strong>FEMA:</strong> 1-800-621-3362</p>
            <p><strong>Insurance Claims:</strong> Document everything</p>
            <p><strong>Mental Health:</strong> Support available</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;