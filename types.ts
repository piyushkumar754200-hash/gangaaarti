
export type LocationType = 'Haridwar' | 'Varanasi' | 'Rishikesh';

export interface LocationInfo {
  id: LocationType;
  name: string;
  ghat: string;
  description: string;
  image: string;
  timings: string;
  mapUrl: string;
  coordinates: { lat: number; lng: number };
}

export type TicketType = 'Free Entry' | 'VIP Seating' | 'Special Puja Pass' | 'Wedding Ceremony' | 'Private Pujan' | 'Spiritual Retreat';

export interface TicketOption {
  type: TicketType;
  price: number;
  benefits: string[];
  isExclusive?: boolean; // If true, only one per day per location
}

export interface BookingDetails {
  location: LocationType;
  date: string;
  ticketType: TicketType;
  quantity: number;
  totalPrice: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
}

export interface FestivalDate {
  date: string;
  name: string;
  nameHi: string;
}

export enum Language {
  EN = 'English',
  HI = 'हिन्दी'
}

export interface AppTranslations {
  nav: { [key: string]: string };
  hero: { [key: string]: string };
  sections: { [key: string]: string };
  booking: { [key: string]: string };
}
