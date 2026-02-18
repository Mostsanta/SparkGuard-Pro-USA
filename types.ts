
export enum WorkCategory {
  RESIDENTIAL = 'Residential',
  OUTDOOR = 'Outdoor/Pole',
  POOL_SPA = 'Pool & Spa',
  AGRICULTURAL = 'Barn/Agricultural',
  COMMERCIAL_LIGHT = 'Light Commercial'
}

export interface LicenseInfo {
  title: string;
  handymanLimit: string;
  electricianTiers: string[];
  kwLimit: number;
  notes: string;
}

export interface StateData {
  id: string;
  name: string;
  license: LicenseInfo;
  specificCodes: string[];
}

export interface TaskGuide {
  title: string;
  category: WorkCategory;
  description: string;
  allowedLowTier: boolean;
  tools: string[];
  connections: string[];
  requirements: string[];
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
