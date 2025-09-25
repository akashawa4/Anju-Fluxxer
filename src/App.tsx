import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Alerts from './components/Alerts';
import EmergencyMap from './components/EmergencyMap';
import LostFound from './components/LostFound';
import Resources from './components/Resources';
import Contacts from './components/Contacts';
import './utils/i18n';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { ready } = useTranslation();

  if (!ready) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Fluxer...</p>
        </div>
      </div>
    );
  }

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'alerts':
        return <Alerts />;
      case 'maps':
        return <EmergencyMap />;
      case 'lostFound':
        return <LostFound />;
      case 'resources':
        return <Resources />;
      case 'contacts':
        return <Contacts />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main>
        {renderActiveComponent()}
      </main>
    </div>
  );
}

export default App;