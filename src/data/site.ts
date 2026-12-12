export interface NavItem {
  id: string;
  label: string;
  href: string;
}

const WHATSAPP_NUMBER = '919780650443';
const PROVISIONAL_MAPS_QUERY = encodeURIComponent(
  'Jaskirat Dairy, Bahadarpur, Gurdaspur Road, Batala, Punjab, India 143505'
);

export const SITE_CONFIG = {
  businessName: 'JASKIRAT DAIRY',
  tagline: 'Fresh Milk. Responsible Farming. Healthy Animals.',
  establishedDate: '1 January 2018',
  establishedYear: '2018',
  businessType: 'Sole Proprietorship',
  industry: 'Dairy Product Manufacturing',
  udyamRegistration: 'UDYAM-PB-08-0057452',
  owner: {
    name: 'Jaskirat Singh',
    designation: 'Owner',
  },
  contact: {
    mobileDisplay: '+91 9780650443',
    telHref: 'tel:+919780650443',
    whatsappNumber: WHATSAPP_NUMBER,
    email: 'jaskaritsingh33084@gmail.com',
    mailtoHref: 'mailto:jaskaritsingh33084@gmail.com',
  },
  address: {
    line1: 'Bahadarpur, Gurdaspur Road,',
    line2: 'Batala, Punjab, India – 143505',
    full: 'Bahadarpur, Gurdaspur Road, Batala, Punjab, India – 143505',
    locality: 'Batala',
    region: 'Punjab',
    postalCode: '143505',
    country: 'IN',
  },
  maps: {
    // Uses configured verified Google Maps place URL when provided via PUBLIC_GOOGLE_MAPS_URL,
    // otherwise falls back cleanly to a provisional Google Maps search URL for the verified address.
    url:
      import.meta.env.PUBLIC_GOOGLE_MAPS_URL?.trim() ||
      `https://www.google.com/maps/search/?api=1&query=${PROVISIONAL_MAPS_QUERY}`,
    embedUrl: `https://maps.google.com/maps?q=${PROVISIONAL_MAPS_QUERY}&output=embed`,
    isProvisional: !import.meta.env.PUBLIC_GOOGLE_MAPS_URL?.trim(),
  },
  pricingPolicy: {
    label: 'Enquire for Current Price',
    officeNote: 'Updated price list available at the dairy office every week.',
    explanation:
      'Product prices vary depending on seasonal availability, market conditions, and festive demand. An updated price list is displayed at the dairy office every week. Please contact Jaskirat Dairy directly via WhatsApp for current prices and availability.',
  },
  about: {
    businessParagraphs: [
      'Established in 2018, Jaskirat Dairy is a professionally managed dairy farm based in Punjab, specialising in the production of fresh cow and buffalo milk and dairy products.',
      'The farm focuses on quality animal feed, animal welfare, hygiene and sustainable farming practices.',
      'We take pride in producing fresh milk from healthy, well-cared-for cows and buffaloes.',
    ],
    ownerParagraphs: [
      'Jaskirat Singh comes from a farming family in Punjab. With an agricultural background and a desire to build something meaningful for himself, his family and the local community, he identified a business opportunity in the growing demand for fresh milk and quality dairy products.',
      'He established Jaskirat Dairy on 1 January 2018, combining his agricultural background with responsible dairy farming practices.',
    ],
  },
  navItems: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About Us', href: '#about' },
    { id: 'products', label: 'Our Products', href: '#products' },
    { id: 'animal-welfare', label: 'Animal Welfare', href: '#animal-welfare' },
    { id: 'sustainability', label: 'Sustainability', href: '#sustainability' },
    { id: 'contact', label: 'Contact Us', href: '#contact' },
  ] satisfies NavItem[],
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppMessage(productName: string): string {
  return `Hello Jaskirat Dairy, I would like to enquire about ${productName}. Please share the current price and availability.`;
}

