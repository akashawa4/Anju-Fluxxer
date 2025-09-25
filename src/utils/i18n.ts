import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      // Navigation
      dashboard: 'Dashboard',
      alerts: 'Alerts',
      maps: 'Emergency Maps',
      lostFound: 'Lost & Found',
      resources: 'Resources',
      contacts: 'Emergency Contacts',
      
      // Dashboard
      welcome: 'Welcome to Fluxer',
      subtitle: 'Your Emergency Management Command Center',
      currentAlerts: 'Current Alerts',
      weatherConditions: 'Weather Conditions',
      activeReliefCenters: 'Active Relief Centers',
      recentLostFound: 'Recent Lost & Found',
      
      // Alerts
      disasterAlerts: 'Disaster Alerts',
      severity: 'Severity',
      location: 'Location',
      instructions: 'Instructions',
      affectedAreas: 'Affected Areas',
      
      // Maps
      emergencyMaps: 'Emergency Maps',
      reliefCenters: 'Relief Centers',
      disasterZones: 'Disaster Zones',
      evacuationRoutes: 'Evacuation Routes',
      
      // Lost & Found
      lostFoundPortal: 'Lost & Found Portal',
      reportMissing: 'Report Missing',
      searchFound: 'Search Found',
      missing: 'Missing',
      found: 'Found',
      safe: 'Safe',
      
      // Resources
      emergencyResources: 'Emergency Resources',
      preparation: 'Preparation',
      emergency: 'Emergency',
      recovery: 'Recovery',
      
      // Common
      viewDetails: 'View Details',
      contact: 'Contact',
      address: 'Address',
      capacity: 'Capacity',
      occupancy: 'Occupancy',
      services: 'Services',
      status: 'Status',
      active: 'Active',
      inactive: 'Inactive',
      temperature: 'Temperature',
      humidity: 'Humidity',
      windSpeed: 'Wind Speed',
      pressure: 'Pressure',
      visibility: 'Visibility'
    }
  },
  hi: {
    translation: {
      // Navigation
      dashboard: 'डैशबोर्ड',
      alerts: 'अलर्ट',
      maps: 'आपातकालीन मानचित्र',
      lostFound: 'खोया और मिला',
      resources: 'संसाधन',
      contacts: 'आपातकालीन संपर्क',
      
      // Dashboard
      welcome: 'फ्लक्सर में आपका स्वागत है',
      subtitle: 'आपका आपातकालीन प्रबंधन कमांड सेंटर',
      currentAlerts: 'वर्तमान अलर्ट',
      weatherConditions: 'मौसम की स्थिति',
      activeReliefCenters: 'सक्रिय राहत केंद्र',
      recentLostFound: 'हाल ही में खोया और मिला',
      
      // Alerts
      disasterAlerts: 'आपदा अलर्ट',
      severity: 'गंभीरता',
      location: 'स्थान',
      instructions: 'निर्देश',
      affectedAreas: 'प्रभावित क्षेत्र',
      
      // Maps
      emergencyMaps: 'आपातकालीन मानचित्र',
      reliefCenters: 'राहत केंद्र',
      disasterZones: 'आपदा क्षेत्र',
      evacuationRoutes: 'निकासी मार्ग',
      
      // Lost & Found
      lostFoundPortal: 'खोया और मिला पोर्टल',
      reportMissing: 'लापता की रिपोर्ट करें',
      searchFound: 'मिले हुए की खोज करें',
      missing: 'लापता',
      found: 'मिला',
      safe: 'सुरक्षित',
      
      // Resources
      emergencyResources: 'आपातकालीन संसाधन',
      preparation: 'तैयारी',
      emergency: 'आपातकाल',
      recovery: 'रिकवरी',
      
      // Common
      viewDetails: 'विवरण देखें',
      contact: 'संपर्क',
      address: 'पता',
      capacity: 'क्षमता',
      occupancy: 'अधिभोग',
      services: 'सेवाएं',
      status: 'स्थिति',
      active: 'सक्रिय',
      inactive: 'निष्क्रिय',
      temperature: 'तापमान',
      humidity: 'आर्द्रता',
      windSpeed: 'हवा की गति',
      pressure: 'दबाव',
      visibility: 'दृश्यता'
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;