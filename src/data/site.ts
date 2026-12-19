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
  businessNamePunjabi: 'ਜਸਕੀਰਤ ਡੇਅਰੀ',
  tagline: 'Fresh Milk. Responsible Farming. Healthy Animals.',
  taglinePunjabi: 'ਤਾਜ਼ਾ ਦੁੱਧ • ਜ਼ਿੰਮੇਵਾਰ ਡੇਅਰੀ • ਸਿਹਤਮੰਦ ਪਸ਼ੂ',
  establishedDate: '1 January 2018',
  establishedYear: '2018',
  businessType: 'Sole Proprietorship',
  industry: 'Dairy Product Manufacturing',
  udyamRegistration: 'UDYAM-PB-08-0057452',
  owner: {
    name: 'Jaskirat Singh',
    punjabiName: 'ਜਸਕੀਰਤ ਸਿੰਘ',
    designation: 'Founder & Owner',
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
    line2: 'Batala, Punjab, India - 143505',
    full: 'Bahadarpur, Gurdaspur Road, Batala, Punjab, India - 143505',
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
      'Product prices vary with seasonal availability and market conditions. An updated price list is displayed at the dairy office every week. Contact Jaskirat Dairy on WhatsApp for current prices and availability.',
  },
  about: {
    businessParagraphs: [
      'Established on 1 January 2018, Jaskirat Dairy is a dairy farm in Batala, Punjab, producing fresh cow and buffalo milk and traditional dairy products.',
      'Daily farm operations focus on quality cattle feed, regular cleaning, veterinary monitoring, and sustainable use of farm waste.',
    ],
    ownerParagraphs: [
      'Jaskirat Singh comes from an agricultural family in Punjab and has hands-on experience in farming and livestock care.',
      'He started Jaskirat Dairy on 1 January 2018 as a Sole Proprietorship in Bahadarpur, Batala, to supply fresh milk and dairy products locally and to processing facilities.',
    ],
  },
  navItems: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About Us', href: '#about' },
    { id: 'founder', label: 'Founder', href: '#founder' },
    { id: 'products', label: 'Products', href: '#products' },
    { id: 'animal-welfare', label: 'Animal Care', href: '#animal-welfare' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ] satisfies NavItem[],
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppMessage(productName: string): string {
  return `Hello Jaskirat Dairy, I would like to enquire about ${productName}. Please share the current price and availability.`;
}

