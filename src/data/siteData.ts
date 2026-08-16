import {
  Feather,
  Droplets,
  Shield,
  Leaf,
  Wind,
  Heart,
  ShieldCheck,
  Sparkles,
  Clock,
  Smile,
  Moon,
  Gift,
} from 'lucide-react';
import Pushp1 from '@/images/Pushp1.jpeg';
import Pushp2 from '@/images/Pushp2.jpeg';
import Pushp3 from '@/images/Pushp3.jpeg';

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const COMPANY = {
  name: 'PUSHP',
  tagline: 'Comfort. Hygiene. Confidence.',
  phone: '+91 97115 33803',
  email: 'info@pushpfemcare.in',
  address: 'Dehradun',
  whatsapp: '+91 97115 33803',
  whatsappMessage: "Hi PUSHP! I'd like to know more about your products.",
  socials: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    twitter: 'https://twitter.com',
    youtube: 'https://youtube.com',
  },
};

import HeroDownload from '@/images/download (1).jpg';

export const HERO_IMAGE = HeroDownload;

export const PRODUCTS = [
  {
    id: 'ultra-thin-daily',
    name: 'PUSHP Ultra-Thin Daily',
    description:
      'Soft, lightweight comfort for everyday confidence. Designed for light to medium flow with a barely-there feel.',
    features: ['Ultra-thin core', 'Breathable top layer', 'Adhesive wings', 'Hypoallergenic'],
    image: Pushp1,
  },
  {
    id: 'maxi-flow-overnight',
    name: 'PUSHP Maxi-Flow Overnight',
    description:
      'Maximum protection and all-night comfort. Built to keep you fresh, dry, and confident from evening to morning.',
    features: ['Extra-long design', 'Super absorbent core', 'Leak-lock channels', 'Up to 10 hrs protection'],
    image: Pushp2,
  },
  {
    id: 'organic-pure',
    name: 'PUSHP Organic Pure',
    description:
      'Gentle care for sensitive skin with 100% organic cotton and a clean, dermatologist-tested formula.',
    features: ['100% organic cotton', 'Fragrance-free', 'Chlorine-free', 'Dermatologist tested'],
    image: Pushp3,
  },
];

export const WHY_CHOOSE_US = [
  { icon: Feather, title: 'Ultra Soft', description: 'Velvet-soft top layer that is gentle on sensitive skin.' },
  { icon: Droplets, title: 'High Absorbency', description: 'Advanced core locks in moisture for all-day dryness.' },
  { icon: Shield, title: 'Leak Protection', description: '3D leak barriers keep you secure in every movement.' },
  { icon: Leaf, title: 'Skin Friendly', description: 'pH-balanced, hypoallergenic and free from harsh chemicals.' },
  { icon: Wind, title: 'Odor Control', description: 'Odor-neutralizing technology keeps you fresh all day.' },
  { icon: Heart, title: 'Comfortable Fit', description: 'Ergonomic wings and flexible design move with your body.' },
];

export const BENEFITS = [
  { icon: ShieldCheck, title: 'All-Day Protection', description: 'Stay confident from morning to night with reliable coverage.' },
  { icon: Sparkles, title: 'Fresh & Clean', description: 'Odor-control technology keeps you feeling fresh all day.' },
  { icon: Clock, title: 'Long-Lasting', description: 'Up to 10 hours of continuous protection, even on heavy days.' },
  { icon: Smile, title: 'Boosts Confidence', description: 'Discreet, comfortable design so you can live without worry.' },
  { icon: Moon, title: 'Peaceful Nights', description: 'Overnight pads designed for worry-free, restful sleep.' },
  { icon: Gift, title: 'Eco-Conscious', description: 'Sustainably sourced materials and recyclable packaging.' },
];

export const TESTIMONIALS = [
  {
    name: 'Sarah Mitchell',
    location: 'New York, NY',
    rating: 5,
    text: "PUSHP has completely changed my experience. The ultra-soft pads are so comfortable I forget I'm wearing one. The leak protection is honestly the best I've tried.",
    image:
      'https://images.pexels.com/photos/29086752/pexels-photo-29086752.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
  },
  {
    name: 'Priya Sharma',
    location: 'London, UK',
    rating: 5,
    text: 'The organic cotton line is a lifesaver for my sensitive skin. No more irritation or rashes. I finally found a brand I can trust completely.',
    image:
      'https://images.pexels.com/photos/21222667/pexels-photo-21222667.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
  },
  {
    name: 'Jessica Chen',
    location: 'Toronto, CA',
    rating: 5,
    text: "The overnight pads are incredible. I used to wake up worried every morning, but now I sleep peacefully knowing I'm fully protected. Highly recommend!",
    image:
      'https://images.pexels.com/photos/23092165/pexels-photo-23092165.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
  },
  {
    name: 'Amara Okafor',
    location: 'Houston, TX',
    rating: 5,
    text: "These pads stay in place no matter what I'm doing — yoga, running, even swimming. The comfortable fit is unmatched. PUSHP is now my go-to brand.",
    image:
      'https://images.pexels.com/photos/33202148/pexels-photo-33202148.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
  },
  {
    name: 'Elena Rossi',
    location: 'Milan, IT',
    rating: 5,
    text: "I love that PUSHP is eco-conscious too. The packaging is recyclable and the materials are sustainably sourced. Premium quality with a conscience — what's not to love?",
    image:
      'https://images.pexels.com/photos/8727469/pexels-photo-8727469.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
  },
];

export const FAQS = [
  {
    question: 'Are PUSHP pads safe for sensitive skin?',
    answer:
      'Yes. Our pads are dermatologist-tested, hypoallergenic, and free from fragrances, dyes, and chlorine. The Organic Pure line is made with 100% organic cotton, making it ideal for the most sensitive skin types.',
  },
  {
    question: 'How often should I change my pad?',
    answer:
      'For optimal hygiene and comfort, we recommend changing your pad every 4–6 hours during the day. Our overnight pads are designed for up to 10 hours of continuous protection so you can sleep peacefully.',
  },
  {
    question: 'Are your products environmentally friendly?',
    answer:
      'We are committed to sustainability. Our Organic Pure line uses sustainably sourced cotton, and all our packaging is recyclable. We are continuously working to reduce our environmental footprint.',
  },
  {
    question: 'Where can I purchase PUSHP products?',
    answer:
      'PUSHP products are available through our website and at leading pharmacies and supermarkets nationwide. Use our Contact Us form to find a retailer near you.',
  },
  {
    question: 'Do you offer different sizes for different flow levels?',
    answer:
      'Yes. We offer a range of sizes from ultra-thin daily liners to maxi-flow overnight pads. Each product is clearly labeled with its recommended flow level so you can choose with confidence.',
  },
  {
    question: 'Are PUSHP pads tested on animals?',
    answer:
      'Never. PUSHP is proudly cruelty-free. None of our products or ingredients are tested on animals at any stage of production.',
  },
];

export const STATS = [
  { value: '2M+', label: 'Happy Customers' },
  { value: '15+', label: 'Countries Served' },
  { value: '99%', label: 'Satisfaction Rate' },
  { value: '100%', label: 'Cruelty-Free' },
];
