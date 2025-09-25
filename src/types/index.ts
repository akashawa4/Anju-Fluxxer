export interface DisasterAlert {
  id: string;
  type: 'earthquake' | 'hurricane' | 'flood' | 'fire' | 'tornado' | 'tsunami';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  location: string;
  coordinates: [number, number];
  timestamp: string;
  affectedAreas: string[];
  instructions: string[];
}

export interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  pressure: number;
  visibility: number;
  alerts: string[];
}

export interface ReliefCenter {
  id: string;
  name: string;
  type: 'shelter' | 'hospital' | 'food' | 'supplies' | 'evacuation';
  coordinates: [number, number];
  address: string;
  capacity: number;
  currentOccupancy: number;
  contact: string;
  services: string[];
  isActive: boolean;
}

export interface LostItem {
  id: string;
  type: 'person' | 'item';
  name: string;
  description: string;
  lastSeen: {
    location: string;
    coordinates: [number, number];
    date: string;
  };
  contact: string;
  status: 'missing' | 'found' | 'safe';
  image?: string;
  category?: string;
}

export interface Resource {
  id: string;
  title: string;
  category: 'emergency' | 'preparation' | 'recovery' | 'contacts';
  content: string;
  priority: 'low' | 'medium' | 'high';
  tags: string[];
}

export interface EmergencyContact {
  id: string;
  name: string;
  service: string;
  phone: string;
  area: string;
  isAvailable: boolean;
}