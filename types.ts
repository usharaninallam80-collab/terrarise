
export type Language = 'en' | 'te' | 'hi' | 'ta' | 'kn' | 'ml' | 'mr' | 'gu' | 'bn' | 'ur';

export enum LandType {
  AGRICULTURAL = 'Agricultural',
  COMMERCIAL = 'Commercial'
}

export enum UsageType {
  FARMING = 'Farming',
  PADDY = 'Paddy Cultivation',
  POULTRY = 'Poultry',
  DAIRY = 'Dairy',
  HORTICULTURE = 'Horticulture',
  SHOP = 'Shop',
  WAREHOUSE = 'Warehouse',
  GODOWN = 'Godown'
}

export interface LandListing {
  id: string;
  title: string;
  ownerName: string;
  contactNo: string;
  city: string;
  district: string;
  state: string;
  landType: LandType;
  usageType: UsageType;
  areaSize: number; // in Acres
  rentalPrice: number; // monthly
  rentalDuration: 'Monthly' | 'Yearly' | 'Multi-Year';
  soilType: string;
  waterSource: string;
  hasElectricity: boolean;
  hasRoadAccess: boolean;
  description: string;
  images: string[];
  isVerified: boolean;
  rating: number;
  reviewsCount: number;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isVoice?: boolean;
}

export interface AppState {
  language: Language;
  userRole: 'owner' | 'seeker' | 'admin';
  userName: string;
}

export interface LocationData {
  states: string[];
  districts: Record<string, string[]>;
}
