import type { ImageMetadata } from 'astro';

import heroPastureImg from '@/assets/images/farm-hero-dairy.jpg';
import farmShedFeedImg from '@/assets/images/farm-shed-feed.jpg';
import buffaloTroughFeedImg from '@/assets/images/buffalo-trough-feed.webp';
import ventilatedShedImg from '@/assets/images/ventilated-shed.webp';
import buffaloWaterBathImg from '@/assets/images/buffalo-water-bath.webp';
import farmCleaningImg from '@/assets/images/farm-cleaning.webp';
import vetCheckupImg from '@/assets/images/vet-checkup.webp';
import animalVaccinationImg from '@/assets/images/animal-vaccination.webp';
import healthRecordsImg from '@/assets/images/health-records.webp';
import pastureCowsImg from '@/assets/images/pasture-cows.jpg';
import supplyProcessingImg from '@/assets/images/supply-processing.webp';
import supplyCustomersImg from '@/assets/images/supply-customers.webp';
import supplyVillageImg from '@/assets/images/supply-village.webp';

import cowMilkImg from '@/assets/images/cow-milk.jpg';
import buffaloMilkImg from '@/assets/images/buffalo-milk.jpg';
import creamImg from '@/assets/images/cream.jpg';
import butterImg from '@/assets/images/butter.jpg';
import cheeseImg from '@/assets/images/cheese.jpg';
import curdDahiImg from '@/assets/images/curd-dahi.jpg';
import gheeImg from '@/assets/images/ghee.jpg';
import khoyaImg from '@/assets/images/khoya.jpg';

import soilFertilityImg from '@/assets/images/soil-fertiliser.jpg';

export const FARM_IMAGES = {
  heroPasture: {
    src: heroPastureImg,
    alt: 'Glass milk bottles, curd, butter, and paneer on a wooden table with a Punjab cattle shed and green fields in the background',
  },
  aboutShed: {
    src: farmShedFeedImg,
    alt: 'Cows and buffaloes eating fresh green fodder inside a ventilated Punjab dairy shed',
  },
  aboutPasture: {
    src: pastureCowsImg,
    alt: 'Cattle grazing in green pasture',
  },
  punjabFields: {
    src: soilFertilityImg,
    alt: 'Aerial view of green agricultural farmland in Punjab, India',
  },
} as const;

export interface DairyProduct {
  id: string;
  englishName: string;
  punjabiName: string;
  name: string;
  categoryTag: string;
  description: string;
  image: ImageMetadata;
  alt: string;
}

export const PRODUCTS: DairyProduct[] = [
  {
    id: 'fresh-cow-milk',
    englishName: 'Fresh Cow Milk',
    punjabiName: 'ਤਾਜ਼ਾ ਗਾਂ ਦਾ ਦੁੱਧ',
    name: 'Fresh Cow Milk (ਤਾਜ਼ਾ ਗਾਂ ਦਾ ਦੁੱਧ)',
    categoryTag: 'Fresh Milk',
    description: 'Daily cow milk from cows raised on balanced green fodder and clean shed care.',
    image: cowMilkImg,
    alt: 'Glass of fresh cow milk',
  },
  {
    id: 'fresh-buffalo-milk',
    englishName: 'Fresh Buffalo Milk',
    punjabiName: 'ਤਾਜ਼ਾ ਮੱਝ ਦਾ ਦੁੱਧ',
    name: 'Fresh Buffalo Milk (ਤਾਜ਼ਾ ਮੱਝ ਦਾ ਦੁੱਧ)',
    categoryTag: 'Fresh Milk',
    description: 'Rich daily buffalo milk handled cleanly for households and traditional preparation.',
    image: buffaloMilkImg,
    alt: 'Glass of fresh buffalo milk',
  },
  {
    id: 'paneer',
    englishName: 'Paneer',
    punjabiName: 'ਪਨੀਰ',
    name: 'Paneer (ਪਨੀਰ)',
    categoryTag: 'Fresh Dairy',
    description: 'Fresh soft paneer prepared cleanly from daily farm milk for everyday cooking.',
    image: cheeseImg,
    alt: 'Fresh white paneer cubes',
  },
  {
    id: 'pure-ghee',
    englishName: 'Pure Ghee',
    punjabiName: 'ਦੇਸੀ ਘਿਓ',
    name: 'Pure Ghee (ਦੇਸੀ ਘਿਓ)',
    categoryTag: 'Traditional Dairy',
    description: 'Traditional clarified desi ghee prepared from farm milk fat.',
    image: gheeImg,
    alt: 'Golden desi ghee in a stainless steel container',
  },
  {
    id: 'butter',
    englishName: 'Butter',
    punjabiName: 'ਮੱਖਣ',
    name: 'Butter (ਮੱਖਣ)',
    categoryTag: 'Fresh Dairy',
    description: 'Fresh dairy butter churned from farm cream under clean conditions.',
    image: butterImg,
    alt: 'Fresh dairy butter on a plate',
  },
  {
    id: 'curd',
    englishName: 'Curd',
    punjabiName: 'ਦਹੀਂ',
    name: 'Curd (ਦਹੀਂ)',
    categoryTag: 'Traditional Dairy',
    description: 'Freshly set plain dahi prepared from daily milk for everyday family meals.',
    image: curdDahiImg,
    alt: 'Plain curd (dahi) set in a clay bowl',
  },
  {
    id: 'cream',
    englishName: 'Cream',
    punjabiName: 'ਮਲਾਈ',
    name: 'Cream (ਮਲਾਈ)',
    categoryTag: 'Fresh Dairy',
    description: 'Fresh dairy cream separated cleanly from daily cow and buffalo milk.',
    image: creamImg,
    alt: 'Fresh dairy cream in a bowl',
  },
  {
    id: 'khoya',
    englishName: 'Khoya',
    punjabiName: 'ਖੋਆ',
    name: 'Khoya (ਖੋਆ)',
    categoryTag: 'Traditional Dairy',
    description: 'Traditional milk solids (khoya) prepared slowly from fresh farm milk.',
    image: khoyaImg,
    alt: 'Fresh traditional dairy khoya',
  },
];

export interface WelfareCheckpoint {
  number: string;
  title: string;
  summary: string;
  detail: string;
  icon: 'wheat' | 'wind' | 'droplets' | 'sparkles' | 'stethoscope' | 'shield' | 'clipboard';
  image: ImageMetadata;
  alt: string;
}

export const WELFARE_CHECKPOINTS: WelfareCheckpoint[] = [
  {
    number: '01',
    title: 'Nutritious and Quality Feed',
    summary: 'Balanced daily nutrition for cows and buffaloes.',
    detail:
      'Cows and buffaloes receive fresh green fodder and balanced feed to support natural herd health and clean milk production.',
    icon: 'wheat',
    image: buffaloTroughFeedImg,
    alt: 'Murrah buffaloes and cattle eating chopped fodder from a feeding trough in a dairy farm yard',
  },
  {
    number: '02',
    title: 'Clean and Ventilated Sheds',
    summary: 'Airy, properly ventilated animal housing.',
    detail:
      'Animal sheds are kept clean and ventilated so cattle and buffaloes stay comfortable across Punjab seasons.',
    icon: 'wind',
    image: ventilatedShedImg,
    alt: 'Cattle resting inside an airy, high-roof ventilated dairy shed',
  },
  {
    number: '03',
    title: 'Regular Water Baths and Animal Cleaning',
    summary: 'Routine bathing and grooming for comfort.',
    detail:
      'Cows and buffaloes receive regular water baths and cleaning to maintain comfort, coolness, and daily hygiene.',
    icon: 'droplets',
    image: buffaloWaterBathImg,
    alt: 'Murrah buffalo receiving a water bath and cleaning in a shaded dairy farm yard',
  },
  {
    number: '04',
    title: 'Farm Premises Cleaning and Maintenance',
    summary: 'Consistent upkeep across farm grounds.',
    detail:
      'Regular cleaning and upkeep of farm premises keep milking and housing areas orderly and sanitary every day.',
    icon: 'sparkles',
    image: farmCleaningImg,
    alt: 'Sweeping and cleaning the brick yard around the cattle shed and feeding troughs',
  },
  {
    number: '05',
    title: 'Periodic Veterinary Health Check-ups',
    summary: 'Proactive veterinary monitoring.',
    detail:
      'Periodic veterinary check-ups help ensure every cow and buffalo stays healthy and receives timely care.',
    icon: 'stethoscope',
    image: vetCheckupImg,
    alt: 'Veterinarian examining a Murrah buffalo with a stethoscope beside a cattle shed',
  },
  {
    number: '06',
    title: 'Proper Animal Vaccination',
    summary: 'Scheduled preventive herd protection.',
    detail:
      'Scheduled animal vaccinations are followed responsibly to protect herd health year-round.',
    icon: 'shield',
    image: animalVaccinationImg,
    alt: 'Preparing cold-chain vaccines and syringes beside buffaloes in a dairy farm yard',
  },
  {
    number: '07',
    title: 'Maintenance of Animal Health and Vaccination Records',
    summary: 'Documented care and vaccination tracking.',
    detail:
      'Animal health and vaccination records are maintained on the farm for consistent long-term herd management.',
    icon: 'clipboard',
    image: healthRecordsImg,
    alt: 'Maintaining animal health registers, ear-tag notes, and vaccination records in the dairy farm yard',
  },
];

export interface SustainabilityStage {
  step: string;
  title: string;
  description: string;
  icon: 'recycle' | 'flame' | 'leaf' | 'sprout';
}

export const SUSTAINABILITY_STAGES: SustainabilityStage[] = [
  {
    step: '01',
    title: 'Cow and Buffalo Waste',
    description:
      'Animal waste generated daily at the farm is collected systematically as part of shed hygiene.',
    icon: 'recycle',
  },
  {
    step: '02',
    title: 'Biogas Production',
    description:
      'Animal waste is utilised for clean biogas production to support responsible energy use.',
    icon: 'flame',
  },
  {
    step: '03',
    title: 'Natural Fertiliser',
    description:
      'Organic farm waste by-products are converted into natural fertiliser instead of being wasted.',
    icon: 'leaf',
  },
  {
    step: '04',
    title: 'Improving Soil Fertility',
    description:
      'Natural fertiliser is returned to farmland to support agricultural soil fertility.',
    icon: 'sprout',
  },
];

export interface SupplyChannel {
  title: string;
  description: string;
  badge: string;
  image: ImageMetadata;
  alt: string;
}

export const SUPPLY_CHANNELS: SupplyChannel[] = [
  {
    title: 'Amul Milk Processing Facilities',
    description:
      'Jaskirat Dairy supplies fresh milk to Amul milk processing facilities, connecting daily farm output in Batala to wider dairy processing.',
    badge: 'Milk Supply',
    image: supplyProcessingImg,
    alt: 'Stainless steel bulk milk cooling tank, weighing scale, and aluminum milk cans inside a rural dairy chilling room',
  },
  {
    title: 'Local Customers',
    description:
      'Local households and regular buyers purchase fresh cow and buffalo milk along with traditional dairy products.',
    badge: 'Community',
    image: supplyCustomersImg,
    alt: 'Fresh milk in a stainless steel dolchi, glass bottle, and steel tumbler with curd and paneer on a granite kitchen counter',
  },
  {
    title: 'Residents of Surrounding Villages',
    description:
      'Residents from nearby villages visit the farm in Bahadarpur to buy fresh milk directly.',
    badge: 'Direct Farm Purchase',
    image: supplyVillageImg,
    alt: 'Aluminum milk cans beside a Punjab brick cattle shed with Murrah buffaloes at the feeding trough',
  },
];
