export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  vertical: string;
  description: string;
  deliverables: string[];
  durationMinutes: number;
  priceInr: number;
  priceUsd: number;
  featured: boolean;
}

export interface LifePathItem {
  number: number;
  archetype: string;
  characteristics: string;
  element: string;
  luckyDays: string;
  luckyColors: string;
  strengths: string[];
  growthFocus: string;
  recommendedServiceId: string;
}

export interface SlotItem {
  id: string;
  date: string;
  dateLabel: string;
  time: string;
  available: boolean;
}

export interface NumerologyResult {
  fullName: string;
  dob: string;
  mulank: number;
  bhagyank: number;
  lifePath: number;
  masterNumber: number | null;
  mulankFormula?: string;
  bhagyankFormula?: string;
  kuaNumber?: number | null;
  pythagoreanTotal: number;
  expressionNumber: number | null;
  chaldeanTotal: number;
  chaldeanRoot: number | null;
  soulUrge?: number | null;
  personalityNumber?: number | null;
  personalYear: number;
  personalMonth?: number;
  personalDay?: number;
  loShu?: {
    counts: Record<string, number>;
    grid: Array<Array<{ number: number; count: number; present: boolean }>>;
    activePlanes: string[];
    missingNumbers: number[];
  };
  planetaryProfile?: {
    planet: string;
    luckyColors: string;
    luckyDays: string;
    gemstone: string;
    rudraksha: string;
    yantra: string;
    vibration: string;
  };
  lifePathProfile: LifePathItem;
  recommendedService: {
    id: string;
    title: string;
    priceInr: number;
    priceUsd: number;
  };
}

export interface MobileNumerologyResult {
  mobileNumber: string;
  compoundTotal: number;
  rootNumber: number;
  planet: string;
  vibration: string;
  luckyColors: string;
  mulank: number | null;
  bhagyank: number | null;
  compatibilityStatus: string;
  compatibilityScore: number;
}

export interface VehicleNumerologyResult {
  vehicleNumber: string;
  compoundTotal: number;
  rootNumber: number;
  planet: string;
  vibration: string;
  luckyColors: string;
  mulank: number | null;
  compatibilityStatus: string;
  compatibilityScore: number;
}

export interface RashiNameResult {
  name: string;
  rashi: string;
  lord: string;
  nakshatra: string;
  gemstone: string;
  rudraksha: string;
  yantra: string;
  luckyDay: string;
  chaldeanTotal: number;
  chaldeanRoot: number | null;
  expressionNumber: number | null;
}

export interface CompatibilityResult {
  score: number;
  verdict: string;
  guidance: string;
  p1FilledByP2?: number[];
  p2FilledByP1?: number[];
  p1LoShu?: {
    grid: Array<Array<{ number: number; count: number; present: boolean }>>;
  };
  p2LoShu?: {
    grid: Array<Array<{ number: number; count: number; present: boolean }>>;
  };
  person1: {
    name: string;
    dob: string;
    mulank: number;
    bhagyank: number;
    planet: string;
    chaldeanRoot: number | null;
  };
  person2: {
    name: string;
    dob: string;
    mulank: number;
    bhagyank: number;
    planet: string;
    chaldeanRoot: number | null;
  };
}

export interface BusinessHouseResult {
  input: string;
  category: string;
  chaldeanTotal: number;
  rootNumber: number;
  pythagoreanTotal: number;
  pythagoreanRoot: number;
  planet: string;
  vibration: string;
  luckyColors: string;
  compatibilityStatus: string;
  compatibilityScore: number;
}

export interface VideoMediaItem {
  id: string;
  title: string;
  category: 'Events' | 'Consultations' | 'Testimonials';
  duration: string;
  sourceType: 'mp4' | 'youtube' | 'vimeo';
  videoUrl: string;
  thumbnailUrl: string;
  description: string;
}

export interface GalleryMediaItem {
  id: string;
  title: string;
  category: 'Events' | 'Consultations' | 'Testimonials';
  caption: string;
  imageUrl: string;
}

export interface PaymentReceipt {
  referenceCode: string;
  orderId: string;
  transactionId: string;
  gateway: string;
  method: string;
  amount: number;
  currency: string;
  serviceTitle: string;
  slotDate: string;
  slotTime: string;
  customerName: string;
  customerEmail: string;
  paidAt: string;
}
