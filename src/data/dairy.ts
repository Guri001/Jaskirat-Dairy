import type { ImageMetadata } from 'astro';

import heroPastureImg from '@/assets/images/cattle-feed.jpg';
import cowIndiaImg from '@/assets/images/cow-india.jpg';
import buffaloFarmImg from '@/assets/images/buffalo-farm.jpg';
import dairyShedImg from '@/assets/images/dairy-shed.jpg';
import pastureCowsImg from '@/assets/images/pasture-cows.jpg';
import milkCollectionImg from '@/assets/images/milk-collection.jpg';

import cowMilkImg from '@/assets/images/cow-milk.jpg';
import buffaloMilkImg from '@/assets/images/buffalo-milk.jpg';
import creamImg from '@/assets/images/cream.jpg';
import butterImg from '@/assets/images/butter.jpg';
import cheeseImg from '@/assets/images/cheese.jpg';
import curdDahiImg from '@/assets/images/curd-dahi.jpg';
import gheeImg from '@/assets/images/ghee.jpg';
import khoyaImg from '@/assets/images/khoya.jpg';

import biogasImg from '@/assets/images/biogas.jpg';
import soilFertilityImg from '@/assets/images/soil-fertiliser.jpg';

export const FARM_IMAGES = {
  heroPasture: {
    src: heroPastureImg,
    alt: 'Representative photograph of Indian cows and buffaloes grazing in green agricultural pasture',
  },
  aboutCow: {
    src: cowIndiaImg,
    alt: 'Representative photograph of an Indian Sahiwal dairy cow',
  },
  aboutBuffalo: {
    src: buffaloFarmImg,
    alt: 'Representative photograph of a Murrah dairy buffalo',
  },
  dairyShed: {
    src: dairyShedImg,
    alt: 'Representative photograph of a clean, ventilated dairy cattle shed',
  },
  biogasPlant: {
    src: biogasImg,
    alt: 'Representative photograph of a farm biogas production unit in India',
  },
  punjabFields: {
    src: soilFertilityImg,
    alt: 'Representative aerial view of green agricultural farmland in Punjab, India',
  },
} as const;

export interface DairyProduct {
  id: string;
  name: string;
  categoryTag: string;
  description: string;
  image: ImageMetadata;
  alt: string;
}

export const PRODUCTS: DairyProduct[] = [
  {
    id: 'fresh-cow-milk',
    name: 'Fresh Cow Milk',
    categoryTag: 'Fresh Milk',
    description:
      'Wholesome daily cow milk produced from healthy, well-cared-for cows nourished with quality feed.',
    image: cowMilkImg,
    alt: 'Representative photograph of a glass of fresh cow milk',
  },
  {
    id: 'fresh-buffalo-milk',
    name: 'Fresh Buffalo Milk',
    categoryTag: 'Fresh Milk',
    description:
      'Naturally rich and creamy buffalo milk handled cleanly every day for households and traditional use.',
    image: buffaloMilkImg,
    alt: 'Representative photograph of a glass of fresh buffalo milk',
  },
  {
    id: 'cream',
    name: 'Cream',
    categoryTag: 'Fresh Dairy',
    description:
      'Smooth, rich dairy cream gently separated from fresh farm milk under clean, hygienic conditions.',
    image: creamImg,
    alt: 'Representative photograph of thick, fresh dairy cream in a bowl',
  },
  {
    id: 'butter',
    name: 'Butter',
    categoryTag: 'Fresh Dairy',
    description:
      'Clean, wholesome dairy butter crafted from fresh cream with natural richness and steady quality.',
    image: butterImg,
    alt: 'Representative photograph of a block of fresh dairy butter on a plate',
  },
  {
    id: 'cheese',
    name: 'Cheese',
    categoryTag: 'Fresh Dairy',
    description:
      'Fresh farm dairy cheese prepared cleanly from daily milk for everyday home cooking.',
    image: cheeseImg,
    alt: 'Representative photograph of fresh white dairy paneer cheese cubes',
  },
  {
    id: 'curd-dahi',
    name: 'Curd (Dahi)',
    categoryTag: 'Traditional Dairy',
    description:
      'Smooth, freshly set dahi prepared from pure farm milk, suited for daily family meals.',
    image: curdDahiImg,
    alt: 'Representative photograph of fresh plain curd (dahi) set in a clay bowl',
  },
  {
    id: 'ghee',
    name: 'Ghee',
    categoryTag: 'Traditional Dairy',
    description:
      'Traditional golden clarified dairy ghee prepared carefully from wholesome farm milk fat.',
    image: gheeImg,
    alt: 'Representative photograph of golden homemade ghee in a stainless container',
  },
  {
    id: 'khoya',
    name: 'Khoya',
    categoryTag: 'Traditional Dairy',
    description:
      'Rich traditional milk solids (khoya) prepared from fresh farm milk for sweets and festive cooking.',
    image: khoyaImg,
    alt: 'Representative photograph of fresh traditional dairy khoya',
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
      'Cows and buffaloes receive nutritious and quality feed selected carefully to support natural herd health and clean milk production.',
    icon: 'wheat',
    image: heroPastureImg,
    alt: 'Representative photograph of cattle grazing on green fodder in an Indian pasture',
  },
  {
    number: '02',
    title: 'Clean and Ventilated Sheds',
    summary: 'Airy, properly ventilated animal housing.',
    detail:
      'Animal sheds are kept clean and properly ventilated so the herd stays comfortable across Punjab’s seasonal temperatures.',
    icon: 'wind',
    image: dairyShedImg,
    alt: 'Representative photograph of a clean and ventilated dairy cattle shed',
  },
  {
    number: '03',
    title: 'Regular Water Baths and Animal Cleaning',
    summary: 'Routine bathing and grooming for comfort.',
    detail:
      'Cows and buffaloes receive regular water baths and cleaning to maintain animal comfort, coolness, and daily hygiene.',
    icon: 'droplets',
    image: buffaloFarmImg,
    alt: 'Representative photograph of a clean Murrah buffalo at a dairy farm',
  },
  {
    number: '04',
    title: 'Farm Premises Cleaning and Maintenance',
    summary: 'Consistent upkeep across farm grounds.',
    detail:
      'Regular cleaning and maintenance of farm premises keep milking and housing areas orderly and sanitary every day.',
    icon: 'sparkles',
    image: pastureCowsImg,
    alt: 'Representative photograph of cows in clean green pasture surroundings',
  },
  {
    number: '05',
    title: 'Periodic Veterinary Health Check-ups',
    summary: 'Proactive veterinary monitoring.',
    detail:
      'Periodic veterinary health check-ups help ensure every cow and buffalo remains healthy and receives timely care.',
    icon: 'stethoscope',
    image: cowIndiaImg,
    alt: 'Representative photograph of a healthy Indian Sahiwal cow',
  },
  {
    number: '06',
    title: 'Proper Animal Vaccination',
    summary: 'Scheduled preventive herd protection.',
    detail:
      'Proper animal vaccination schedules are followed responsibly to protect herd wellness year-round.',
    icon: 'shield',
    image: buffaloFarmImg,
    alt: 'Representative photograph of a healthy Indian dairy buffalo',
  },
  {
    number: '07',
    title: 'Maintenance of Animal Health and Vaccination Records',
    summary: 'Documented care and vaccination tracking.',
    detail:
      'Animal health and vaccination records are diligently maintained on the farm for consistent long-term herd management.',
    icon: 'clipboard',
    image: dairyShedImg,
    alt: 'Representative photograph of managed dairy cattle inside a farm shed',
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
      'Animal waste generated daily at the dairy farm is collected systematically as part of premise hygiene.',
    icon: 'recycle',
  },
  {
    step: '02',
    title: 'Biogas Production',
    description:
      'Animal waste is utilised for clean biogas production, supporting responsible energy use on the farm.',
    icon: 'flame',
  },
  {
    step: '03',
    title: 'Natural Fertiliser',
    description:
      'Organic by-products from farm waste are converted into natural fertiliser without wasteful disposal.',
    icon: 'leaf',
  },
  {
    step: '04',
    title: 'Improving Agricultural Soil Fertility',
    description:
      'Natural fertiliser is returned to farmland to support agricultural soil fertility and sustainable resource use.',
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
    image: milkCollectionImg,
    alt: 'Representative photograph of an Indian rural milk collection centre',
  },
  {
    title: 'Local Customers',
    description:
      'Local households and regular buyers rely on Jaskirat Dairy for fresh cow and buffalo milk alongside traditional dairy products.',
    badge: 'Community',
    image: cowMilkImg,
    alt: 'Representative photograph of fresh dairy milk for household customers',
  },
  {
    title: 'Residents of Surrounding Villages',
    description:
      'Residents of surrounding villages visit the dairy farm in Bahadarpur to purchase fresh milk directly from the source.',
    badge: 'Direct Farm Purchase',
    image: cowIndiaImg,
    alt: 'Representative photograph of an Indian dairy cow at a farm',
  },
];

