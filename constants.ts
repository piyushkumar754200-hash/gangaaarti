
import { LocationInfo, TicketOption, FestivalDate, Language } from './types';

export const LOCATIONS: LocationInfo[] = [
  {
    id: 'Varanasi',
    name: 'Varanasi',
    ghat: 'Dashashwamedh Ghat',
    description: 'The most spectacular and famous Aarti, featuring majestic choreography and intense spiritual energy.',
    image: 'https://images.unsplash.com/photo-1561359313-0639aad49ca6?q=80&w=800',
    timings: '6:45 PM - 7:30 PM (Summer), 6:00 PM - 6:45 PM (Winter)',
    mapUrl: 'https://www.google.com/maps/dir//Dashashwamedh+Ghat,+Varanasi',
    coordinates: { lat: 25.3068, lng: 83.0105 }
  },
  {
    id: 'Haridwar',
    name: 'Haridwar',
    ghat: 'Har Ki Pauri',
    description: 'A deeply personal and traditional experience where thousands of diyas float on the sacred Ganga.',
    image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?q=80&w=800',
    timings: '6:30 PM - 7:15 PM (Summer), 5:30 PM - 6:15 PM (Winter)',
    mapUrl: 'https://www.google.com/maps/dir//Har+Ki+Pauri,+Haridwar',
    coordinates: { lat: 29.9567, lng: 78.1708 }
  },
  {
    id: 'Rishikesh',
    name: 'Rishikesh',
    ghat: 'Parmarth Niketan',
    description: 'A serene and melodic Aarti led by ashram residents, focusing on peace and meditation.',
    image: 'https://images.unsplash.com/photo-1627894483216-2138af692e32?q=80&w=800',
    timings: '6:00 PM - 7:00 PM',
    mapUrl: 'https://www.google.com/maps/dir//Parmarth+Niketan+Ashram,+Rishikesh',
    coordinates: { lat: 30.1200, lng: 78.3135 }
  }
];

export const FESTIVALS: FestivalDate[] = [
  { date: '2024-06-16', name: 'Ganga Dussehra', nameHi: 'गंगा दशहरा' },
  { date: '2024-11-15', name: 'Dev Deepawali', nameHi: 'देव दीपावली' },
  { date: '2024-03-08', name: 'Maha Shivratri', nameHi: 'महा शिवरात्रि' }
];

export const TICKET_OPTIONS: TicketOption[] = [
  {
    type: 'Free Entry',
    price: 0,
    benefits: ['General Public Seating', 'Live Chanting Audio', 'Open Riverside View']
  },
  {
    type: 'VIP Seating',
    price: 500,
    benefits: ['Priority Front-Row Seating', 'Complimentary Prasadam', 'Souvenir Photo Opportunity']
  },
  {
    type: 'Special Puja Pass',
    price: 2500,
    benefits: ['Personalized Sankalpa Puja', 'Dedicated Priest Guidance', 'VIP Seating for 2', 'Complete Puja Kit']
  },
  {
    type: 'Wedding Ceremony',
    price: 51000,
    isExclusive: true,
    benefits: ['Full Ghat Reservation (Exclusive)', 'Grand Vedic Arrangements', '11 Priests Chanting', 'Live Classical Music', 'Complete Event Management']
  },
  {
    type: 'Private Pujan',
    price: 15000,
    isExclusive: true,
    benefits: ['Private Setup at the Bank', 'Custom Rituals for Family', 'Ganga Jal Abhishekam', 'VIP Access for 10 Guests']
  },
  {
    type: 'Spiritual Retreat',
    price: 25000,
    isExclusive: true,
    benefits: ['Full Day Meditation Slot', 'Satsang with Masters', 'Vegetarian Saatvik Meals', 'Exclusive Morning/Evening Aarti']
  }
];

export const FAQS = {
  [Language.EN]: [
    { q: "Can I book a private event like a wedding?", a: "Yes, we offer exclusive ghat reservations for weddings and private spiritual rituals. These slots are limited to one per day to maintain sanctity." },
    { q: "What information is needed for special events?", a: "For weddings and retreats, we require your valid mobile number and email. Our coordinator will contact you within 2 hours." },
    { q: "What is the best time to arrive?", a: "Arrive 45 mins early for general Aarti, or 2 hours early for private setups." }
  ],
  [Language.HI]: [
    { q: "क्या मैं शादी जैसे निजी कार्यक्रम बुक कर सकता हूँ?", a: "हाँ, हम शादियों और निजी आध्यात्मिक अनुष्ठानों के लिए विशेष घाट आरक्षण प्रदान करते हैं। पवित्रता बनाए रखने के लिए ये स्लॉट प्रतिदिन एक तक सीमित हैं।" },
    { q: "विशेष आयोजनों के लिए क्या जानकारी चाहिए?", a: "शादियों और रिट्रीट के लिए, हमें आपके वैध मोबाइल नंबर और ईमेल की आवश्यकता है। हमारे समन्वयक 2 घंटे के भीतर आपसे संपर्क करेंगे।" }
  ]
};

export const TRANSLATIONS = {
  [Language.EN]: {
    nav: { dest: "Destinations", book: "Book", about: "About", support: "Support", bookBtn: "Book Now" },
    hero: { title: "Witness the Divine", subtitle: "Ganga Aarti", desc: "Join millions in a sacred ritual of fire and faith. Host your private milestones by the holy river." },
    sections: { destTitle: "Divine Destinations", destSub: "Where Tradition Meets the River", bookingTitle: "Secure Your Spiritual Journey" },
    booking: { loc: "Choose Location", date: "Select Date", ticket: "Experience Type", contact: "Contact Information", pay: "Secure Payment" }
  },
  [Language.HI]: {
    nav: { dest: "स्थान", book: "बुकिंग", about: "हमारे बारे में", support: "सहायता", bookBtn: "अभी बुक करें" },
    hero: { title: "दिव्य दर्शन करें", subtitle: "गंगा आरती", desc: "अग्नि और विश्वास के पवित्र अनुष्ठान में शामिल हों। पवित्र नदी के किनारे अपने निजी मील के पत्थर मनाएं।" },
    sections: { destTitle: "पवित्र स्थान", destSub: "जहाँ परंपरा नदी से मिलती है", bookingTitle: "अपनी आध्यात्मिक यात्रा सुरक्षित करें" },
    booking: { loc: "स्थान चुनें", date: "तारीख चुनें", ticket: "अनुभव का प्रकार", contact: "संपर्क जानकारी", pay: "सुरक्षित भुगतान" }
  }
};
