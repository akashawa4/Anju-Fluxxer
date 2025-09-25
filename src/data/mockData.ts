import { DisasterAlert, WeatherData, ReliefCenter, LostItem, Resource, EmergencyContact } from '../types';

export const mockDisasterAlerts: DisasterAlert[] = [
  {
    id: '1',
    type: 'flood',
    severity: 'critical',
    title: 'Severe Flooding in Mumbai',
    description: 'Heavy monsoon rains causing severe flooding in low-lying areas',
    location: 'Mumbai, Maharashtra',
    coordinates: [19.0760, 72.8777],
    timestamp: '2025-01-05T10:30:00Z',
    affectedAreas: ['Bandra', 'Andheri', 'Kurla', 'Sion'],
    instructions: [
      'Move to higher floors immediately',
      'Avoid walking or driving through flooded areas',
      'Keep emergency supplies ready',
      'Stay tuned to local news and weather updates',
      'Contact local authorities if trapped'
    ]
  },
  {
    id: '2',
    type: 'earthquake',
    severity: 'high',
    title: 'M5.8 Earthquake in Delhi NCR',
    description: 'Strong earthquake felt across Delhi and surrounding areas',
    location: 'Delhi NCR',
    coordinates: [28.6139, 77.2090],
    timestamp: '2025-01-05T08:45:00Z',
    affectedAreas: ['New Delhi', 'Gurgaon', 'Noida', 'Faridabad'],
    instructions: [
      'Drop, cover, and hold on',
      'Stay away from tall buildings',
      'Check for gas leaks and electrical damage',
      'Be prepared for aftershocks',
      'Avoid using elevators'
    ]
  },
  {
    id: '3',
    type: 'fire',
    severity: 'medium',
    title: 'Forest Fire in Uttarakhand',
    description: 'Wildfire spreading in forest areas near hill stations',
    location: 'Uttarakhand',
    coordinates: [30.0668, 79.0193],
    timestamp: '2025-01-05T06:15:00Z',
    affectedAreas: ['Nainital', 'Almora', 'Pithoragarh', 'Chamoli'],
    instructions: [
      'Evacuate if advised by authorities',
      'Keep windows and doors closed',
      'Avoid outdoor activities',
      'Have emergency evacuation plan ready',
      'Monitor air quality updates'
    ]
  }
];

export const mockWeatherData: WeatherData = {
  location: 'Mumbai, Maharashtra',
  temperature: 32,
  condition: 'Heavy Rain',
  humidity: 85,
  windSpeed: 25,
  pressure: 1008,
  visibility: 1.5,
  alerts: ['Heavy Rain Warning', 'Flood Alert', 'Traffic Advisory']
};

export const mockReliefCenters: ReliefCenter[] = [
  {
    id: '1',
    name: 'NSCI Dome Relief Center',
    type: 'shelter',
    coordinates: [19.0896, 72.8656],
    address: 'NSCI Complex, Worli, Mumbai, Maharashtra 400018',
    capacity: 2500,
    currentOccupancy: 1875,
    contact: '+91-22-2496-4676',
    services: ['Emergency Housing', 'Meals', 'Medical Care', 'Child Care'],
    isActive: true
  },
  {
    id: '2',
    name: 'King Edward Memorial Hospital',
    type: 'hospital',
    coordinates: [18.9894, 72.8313],
    address: 'Acharya Donde Marg, Parel, Mumbai, Maharashtra 400012',
    capacity: 1500,
    currentOccupancy: 1200,
    contact: '+91-22-2410-7000',
    services: ['Emergency Medicine', 'Trauma Care', 'Surgery', 'ICU'],
    isActive: true
  },
  {
    id: '3',
    name: 'Shivaji Park Distribution Center',
    type: 'supplies',
    coordinates: [19.0330, 72.8397],
    address: 'Shivaji Park, Dadar, Mumbai, Maharashtra 400028',
    capacity: 500,
    currentOccupancy: 245,
    contact: '+91-22-2444-9200',
    services: ['Water Distribution', 'Food Packages', 'Emergency Supplies', 'Medication'],
    isActive: true
  },
  {
    id: '4',
    name: 'Oval Maidan Evacuation Point',
    type: 'evacuation',
    coordinates: [18.9298, 72.8205],
    address: 'Oval Maidan, Churchgate, Mumbai, Maharashtra 400020',
    capacity: 3000,
    currentOccupancy: 750,
    contact: '+91-22-2266-0502',
    services: ['Transportation Hub', 'Temporary Shelter', 'Information Center'],
    isActive: true
  }
];

export const mockLostItems: LostItem[] = [
  {
    id: '1',
    type: 'person',
    name: 'Priya Sharma',
    description: '35 years old, 5\'3", black hair, last seen wearing red saree',
    lastSeen: {
      location: 'Bandra West',
      coordinates: [19.0596, 72.8295],
      date: '2025-01-04T16:30:00Z'
    },
    contact: '+91-98765-43210',
    status: 'missing',
    category: 'adult'
  },
  {
    id: '2',
    type: 'person',
    name: 'Arjun Patel',
    description: '10 years old, wearing blue school uniform and black shoes',
    lastSeen: {
      location: 'Andheri East',
      coordinates: [19.1136, 72.8697],
      date: '2025-01-04T18:00:00Z'
    },
    contact: '+91-98765-43211',
    status: 'found',
    category: 'child'
  },
  {
    id: '3',
    type: 'item',
    name: 'Medical Kit',
    description: 'Red medical kit containing insulin and diabetes medication',
    lastSeen: {
      location: 'Powai',
      coordinates: [19.1176, 72.9060],
      date: '2025-01-04T14:20:00Z'
    },
    contact: '+91-98765-43212',
    status: 'missing',
    category: 'medical'
  },
  {
    id: '4',
    type: 'item',
    name: 'Pet Dog - Bruno',
    description: 'Golden Retriever, wearing blue collar with name tag',
    lastSeen: {
      location: 'Juhu',
      coordinates: [19.1075, 72.8263],
      date: '2025-01-04T20:15:00Z'
    },
    contact: '+91-98765-43213',
    status: 'safe',
    category: 'pet'
  }
];

export const mockResources: Resource[] = [
  {
    id: '1',
    title: 'Monsoon Flood Preparation Guide',
    category: 'preparation',
    priority: 'high',
    content: `
• Store drinking water (4 liters per person per day for at least 3 days)
• Stock non-perishable food items like rice, dal, biscuits
• Keep mobile phones charged and have power banks ready
• Prepare emergency kit with torch, candles, matches, first aid
• Keep important documents in waterproof bags
• Know your nearest relief center and evacuation routes
• Have emergency cash as ATMs may not function
• Keep radio for weather updates and emergency broadcasts
    `,
    tags: ['monsoon', 'flood', 'preparation', 'checklist']
  },
  {
    id: '2',
    title: 'Earthquake Safety Procedures',
    category: 'emergency',
    priority: 'high',
    content: `
DURING AN EARTHQUAKE:
• DROP to hands and knees immediately
• COVER your head and neck under sturdy desk or table
• HOLD ON to shelter and protect yourself from falling objects
• If outdoors, move away from buildings, trees, and power lines
• If driving, pull over safely and stay in vehicle

AFTER AN EARTHQUAKE:
• Check for injuries and provide first aid
• Inspect your home for damage
• Be prepared for aftershocks
• Listen to All India Radio or local news for updates
• Do not use elevators
    `,
    tags: ['earthquake', 'safety', 'emergency']
  },
  {
    id: '3',
    title: 'Indian Emergency Contact Numbers',
    category: 'contacts',
    priority: 'high',
    content: `
EMERGENCY SERVICES:
• Police: 100
• Fire: 101
• Ambulance: 108
• Disaster Management: 1078
• Women Helpline: 1091
• Child Helpline: 1098

NATIONAL HELPLINES:
• National Emergency Number: 112
• Tourist Helpline: 1363
• Railway Enquiry: 139
• Gas Leak Emergency: 1906

MUMBAI SPECIFIC:
• Mumbai Police: 022-2262-0111
• BMC Disaster Management: 022-2694-9200
• Mumbai Fire Brigade: 022-2307-6666
    `,
    tags: ['contacts', 'emergency', 'india', 'mumbai']
  },
  {
    id: '4',
    title: 'Post-Disaster Recovery in India',
    category: 'recovery',
    priority: 'medium',
    content: `
IMMEDIATE STEPS:
• Ensure all family members are safe
• Document damage with photos for insurance claims
• Contact insurance company immediately
• Register for government relief schemes
• Avoid damaged electrical lines and structures

GOVERNMENT ASSISTANCE:
• Prime Minister's National Relief Fund (PMNRF)
• State Disaster Response Fund (SDRF)
• National Disaster Response Fund (NDRF)
• Pradhan Mantri Awas Yojana for housing reconstruction
• Jan Aushadhi for medical supplies

RECOVERY RESOURCES:
• District Collector's office for relief coordination
• Local NGOs and volunteer organizations
• Community health centers for medical aid
• Anganwadi centers for child care and nutrition
    `,
    tags: ['recovery', 'government', 'assistance', 'india']
  }
];

export const mockEmergencyContacts: EmergencyContact[] = [
  {
    id: '1',
    name: 'Mumbai Disaster Management Cell',
    service: 'Emergency Coordination',
    phone: '+91-22-2694-9200',
    area: 'Mumbai Metropolitan Region',
    isAvailable: true
  },
  {
    id: '2',
    name: 'National Emergency Response Centre',
    service: 'National Coordination',
    phone: '112',
    area: 'All India',
    isAvailable: true
  },
  {
    id: '3',
    name: 'Indian Red Cross Society',
    service: 'Relief and Rehabilitation',
    phone: '+91-11-2371-6441',
    area: 'National',
    isAvailable: true
  },
  {
    id: '4',
    name: 'Mumbai Volunteer Corps',
    service: 'Volunteer Coordination',
    phone: '+91-22-2266-0502',
    area: 'Mumbai',
    isAvailable: true
  }
];