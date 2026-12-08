import dotenv from 'dotenv';
import { connectDB } from '../config/db.js';
import User from '../models/User.js';
import Location from '../models/Location.js';
import Property from '../models/Property.js';
import Blog from '../models/Blog.js';
import Testimonial from '../models/Testimonial.js';
import Faq from '../models/Faq.js';
import Lead from '../models/Lead.js';

dotenv.config();

const locationsData = [
  {
    name: 'Sargasan',
    slug: 'sargasan',
    tagline: 'Gandhinagar’s Most Connected Residential & Commercial Hub',
    description:
      'Sargasan sits directly along the S.G. Highway corridor, offering rapid connectivity to Ahmedabad, Mahatma Mandir, and GIFT City. Known for upscale 3 & 4 BHK apartments, supermarkets like D-Mart, and vibrant high-street retail.',
    avgPricePerSqFt: '₹5,400 - ₹6,800 / sq.ft.',
    growthRate: '+14.2% YoY',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80',
    highlights: [
      'Direct access to S.G. Highway & Sardar Patel Ring Road',
      'Proximity to Swaminarayan Dham, D-Mart & Infosys',
      'High rental demand from IT & corporate professionals',
      'Wide tree-lined sector roads and civic infrastructure'
    ],
    nearbyLandmarks: [
      { name: 'S.G. Highway Cross Road', distance: '0.5 km' },
      { name: 'Mahatma Mandir', distance: '4.2 km' },
      { name: 'GIFT City', distance: '9.5 km' }
    ],
    lat: 23.1925,
    lng: 72.6184,
    metaTitle: 'Flats & Commercial Properties in Sargasan, Gandhinagar | Zero Brokerage',
    metaDescription: 'Explore RERA verified 3 BHK, 4 BHK apartments and commercial shops in Sargasan, Gandhinagar with zero brokerage.'
  },
  {
    name: 'Kudasan',
    slug: 'kudasan',
    tagline: 'Mature Social Infrastructure & High-Yield Living',
    description:
      'Kudasan is one of Gandhinagar’s premier residential neighborhoods, celebrated for its proximity to PDEU, DAIICT, GNLU, and the Ahmedabad-Gandhinagar Metro line. Ideal for families and long-term rental investors.',
    avgPricePerSqFt: '₹5,100 - ₹6,500 / sq.ft.',
    growthRate: '+12.8% YoY',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    highlights: [
      'Walking distance to Metro Station & Koba-Gandhinagar Highway',
      'Surrounded by top universities: PDEU, GNLU, DAIICT',
      'Established malls, cafes, and multi-specialty hospitals',
      'Strong mix of ready-to-move 2/3 BHK flats & penthouses'
    ],
    nearbyLandmarks: [
      { name: 'PDEU Metro Station', distance: '2.1 km' },
      { name: 'Infocity IT Park', distance: '1.8 km' },
      { name: 'GIFT City', distance: '6.8 km' }
    ],
    lat: 23.1842,
    lng: 72.6345,
    metaTitle: '2 BHK, 3 BHK Flats & Penthouses in Kudasan, Gandhinagar',
    metaDescription: 'Buy verified residential flats and penthouses in Kudasan, Gandhinagar with zero brokerage at Property.'
  },
  {
    name: 'Raysan',
    slug: 'raysan',
    tagline: 'Riverfront Tranquility Meets Ultra-Luxury High-Rises',
    description:
      'Strategically placed between PDPU Road and GIFT City, Raysan has transformed into Gandhinagar’s fastest-growing luxury destination, featuring resort-style courtyard apartments, river-view towers, and designer villas.',
    avgPricePerSqFt: '₹5,600 - ₹7,500 / sq.ft.',
    growthRate: '+16.5% YoY',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80',
    highlights: [
      '5 minutes from GIFT City & PDEU Metro Station',
      'Home to Gandhinagar’s most iconic 4 & 5 BHK luxury towers',
      'Peaceful green environment near Sabarmati Riverfront Phase 2',
      'High capital appreciation corridor'
    ],
    nearbyLandmarks: [
      { name: 'PDEU Campus', distance: '1.2 km' },
      { name: 'GIFT City Gate', distance: '3.5 km' },
      { name: 'Sabarmati Riverfront', distance: '1.5 km' }
    ],
    lat: 23.1647,
    lng: 72.6562,
    metaTitle: 'Luxury Apartments & Villas in Raysan, Gandhinagar',
    metaDescription: 'Discover luxury 2, 3, 4 & 5 BHK homes and villas in Raysan near PDPU Road and GIFT City.'
  },
  {
    name: 'GIFT City',
    slug: 'gift-city',
    tagline: 'India’s Operational Global Financial & Tech Smart City',
    description:
      'Gujarat International Finance Tec-City (GIFT City) offers world-class Grade-A corporate offices, IFSC-compliant business towers, and walk-to-work luxury residences with district cooling, automated waste management, and unmatched ROI.',
    avgPricePerSqFt: '₹7,200 - ₹11,500 / sq.ft.',
    growthRate: '+19.4% YoY',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80',
    highlights: [
      'India’s first operational Smart City & International Financial Services Centre',
      'District Cooling System & underground utility tunnels',
      'High corporate rental yields (6% - 8.5%) for Grade-A offices',
      'Dedicated Metro connectivity to Ahmedabad & Airport'
    ],
    nearbyLandmarks: [
      { name: 'GIFT One & Two Towers', distance: '0.5 km' },
      { name: 'Grand Mercure Hotel', distance: '0.8 km' },
      { name: 'SVPI International Airport', distance: '18 km' }
    ],
    lat: 23.1604,
    lng: 72.6836,
    metaTitle: 'GIFT City Commercial Offices & Luxury Apartments | Property',
    metaDescription: 'Invest in GIFT City Grade-A commercial office spaces, showrooms, and smart residential towers with zero brokerage.'
  },
  {
    name: 'Randesan',
    slug: 'randesan',
    tagline: 'Smart Mid-to-Premium Housing Near Metro & Educational Hub',
    description:
      'Randesan offers a balanced blend of affordability and modern amenities right off the Gandhinagar-Koba corridor and Metro route. Popular among young families and academic professionals.',
    avgPricePerSqFt: '₹4,600 - ₹5,600 / sq.ft.',
    growthRate: '+13.1% YoY',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80',
    highlights: [
      'Direct connectivity via Randesan Metro Station',
      'Affordable 2 & 3 BHK gated communities',
      'Close to City Pulse multiplex & shopping avenues',
      'Rapid infrastructure & civic upgrades'
    ],
    nearbyLandmarks: [
      { name: 'Randesan Metro Station', distance: '0.9 km' },
      { name: 'City Pulse Multiplex', distance: '1.6 km' },
      { name: 'GIFT City', distance: '5.5 km' }
    ],
    lat: 23.1781,
    lng: 72.6524,
    metaTitle: '2 & 3 BHK Residential Projects in Randesan, Gandhinagar',
    metaDescription: 'Browse verified new and ready-to-move homes in Randesan, Gandhinagar.'
  },
  {
    name: 'Koba',
    slug: 'koba',
    tagline: 'The Strategic Gateway Linking Ahmedabad & Gandhinagar',
    description:
      'Positioned along the Koba Circle and Sardar Patel Ring Road junction, Koba bridges Ahmedabad and Gandhinagar with spacious residential schemes, commercial complexes, and easy airport access.',
    avgPricePerSqFt: '₹4,500 - ₹5,800 / sq.ft.',
    growthRate: '+11.9% YoY',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80',
    highlights: [
      '15 minutes to Sardar Vallabhbhai Patel International Airport',
      'Seamless access to SP Ring Road & Ahmedabad BRTS',
      'Spacious 3 BHK residences and boutique commercial offices',
      'Excellent value-for-money appreciation'
    ],
    nearbyLandmarks: [
      { name: 'Koba Circle', distance: '0.7 km' },
      { name: 'Kamalam / Koba Metro', distance: '1.2 km' },
      { name: 'SVPI Airport', distance: '12 km' }
    ],
    lat: 23.1415,
    lng: 72.6378,
    metaTitle: 'Properties & New Projects in Koba, Gandhinagar',
    metaDescription: 'Find residential apartments and commercial spaces in Koba near SP Ring Road and Airport.'
  }
];

const propertiesData = [
  {
    title: 'Vinayak Sapphire II',
    slug: 'vinayak-sapphire-ii-kudasan',
    category: 'Residential',
    propertyType: 'Apartment',
    locationName: 'Kudasan',
    locationSlug: 'kudasan',
    address: 'Behind Radhe Empire, Near Gandhinagar-Koba Highway, Kudasan, Gandhinagar 382421',
    priceMin: 135,
    priceMax: 147,
    priceDisplay: '₹1.35 Cr - ₹1.47 Cr',
    pricePerSqFt: '₹5,950 / sq.ft.',
    bhkOptions: ['3 BHK'],
    areaDisplay: '2,265 - 2,470 sq.ft.',
    status: 'Under Construction',
    featured: true,
    zeroBrokerage: true,
    reraNumber: 'PR/GJ/GANDHINAGAR/GANDHINAGAR/GMC/RAA15355/230625/310329',
    possessionDate: 'Dec 2028',
    developer: {
      name: 'Vinayak Group',
      experience: '22+ Years',
      completedProjects: 18,
      description: 'Trusted Gandhinagar developer since 2002, renowned for timely delivery, transparent dealings, and premium build quality.'
    },
    totalTowers: '3 Towers (14 Floors)',
    totalUnits: '168 Residences',
    landArea: '2.1 Acres',
    overview:
      'Vinayak Sapphire II in Kudasan redefines contemporary 3 BHK living with expansive corner ventilation, double-height designer foyers, dedicated 2-car allotted parking, and curated lifestyle spaces moments from the Metro and Koba-Gandhinagar Highway.',
    highlights: [
      'Zero Brokerage direct developer allotment',
      'Spacious 3 BHK layouts with wide sit-out balconies',
      '2-level basement parking with EV charging points',
      'Walking distance to Swagat Flamingo & Kudasan retail hub'
    ],
    configurations: [
      { type: '3 BHK Classic', carpetArea: '1,340 sq.ft.', superBuiltUpArea: '2,265 sq.ft.', price: '₹1.35 Cr', priceNumeric: 135 },
      { type: '3 BHK Grande', carpetArea: '1,460 sq.ft.', superBuiltUpArea: '2,470 sq.ft.', price: '₹1.47 Cr', priceNumeric: 147 }
    ],
    amenities: [
      'Clubhouse',
      'Gymnasium',
      'Landscaped Garden',
      'Children Play Area',
      '24x7 CCTV Security',
      'EV Charging',
      'Indoor Games',
      'Senior Citizen Sit-out',
      'Multipurpose Hall',
      'Power Backup'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'
    ],
    floorPlans: [
      {
        title: '3 BHK Classic — 2,265 Sq.Ft.',
        area: '2,265 sq.ft.',
        price: '₹1.35 Cr',
        image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1000&q=80'
      },
      {
        title: '3 BHK Grande — 2,470 Sq.Ft.',
        area: '2,470 sq.ft.',
        price: '₹1.47 Cr',
        image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80'
      }
    ],
    lat: 23.1856,
    lng: 72.6331,
    nearbyPlaces: [
      { name: 'PDEU Metro Station', distance: '2.0 km', category: 'Transit' },
      { name: 'Infocity Circle', distance: '1.9 km', category: 'Business' },
      { name: 'Apollo CVHF Hospital', distance: '3.2 km', category: 'Healthcare' },
      { name: 'Podar International School', distance: '1.5 km', category: 'Education' }
    ],
    metaTitle: 'Vinayak Sapphire II Kudasan | 3 BHK Luxury Apartments Gandhinagar',
    metaDescription: 'Explore Vinayak Sapphire II in Kudasan offering spacious 3 BHK apartments with zero brokerage.'
  },
  {
    title: 'Vinayak Saral Courtyard',
    slug: 'vinayak-saral-courtyard-raysan',
    category: 'Residential',
    propertyType: 'Apartment',
    locationName: 'Raysan',
    locationSlug: 'raysan',
    address: 'Opp. PDEU Metro Station, Raysan - GIFT City Road, Raysan, Gandhinagar 382007',
    priceMin: 90,
    priceMax: 132,
    priceDisplay: '₹90 Lakh - ₹1.32 Cr',
    pricePerSqFt: '₹5,700 / sq.ft.',
    bhkOptions: ['2 BHK', '3 BHK'],
    areaDisplay: '1,580 - 2,310 sq.ft.',
    status: 'Under Construction',
    featured: true,
    zeroBrokerage: true,
    reraNumber: 'PR/GJ/GANDHINAGAR/GANDHINAGAR/GMC/RAA12410/180924/311227',
    possessionDate: 'Dec 2027',
    developer: {
      name: 'Whiteswan Buildcon & Vinayak',
      experience: '22+ Years',
      completedProjects: 15,
      description: 'Specialists in nature-integrated resort-style gated residential communities across Raysan and GIFT City.'
    },
    totalTowers: '6 Towers (14 Floors)',
    totalUnits: '360 Residences',
    landArea: '4.5 Acres',
    overview:
      'Centered around a lush 60,000 sq.ft. vehicle-free tropical courtyard, Vinayak Saral Courtyard brings resort-style tranquility right opposite PDEU Metro Station and minutes from GIFT City.',
    highlights: [
      '60,000 sq.ft. vehicle-free tropical central courtyard',
      'Directly opposite PDEU Metro Station on GIFT City Road',
      'Large deck balconies overlooking landscaped greens',
      '30+ lifestyle & wellness amenities'
    ],
    configurations: [
      { type: '2 BHK Serenity', carpetArea: '945 sq.ft.', superBuiltUpArea: '1,580 sq.ft.', price: '₹90 Lakh', priceNumeric: 90 },
      { type: '3 BHK Courtyard', carpetArea: '1,380 sq.ft.', superBuiltUpArea: '2,310 sq.ft.', price: '₹1.32 Cr', priceNumeric: 132 }
    ],
    amenities: [
      'Swimming Pool',
      'Clubhouse',
      'Yoga Deck',
      'Gymnasium',
      'Jogging Track',
      'Mini Theatre',
      'Landscaped Garden',
      '24x7 CCTV Security',
      'Kids Splash Pool',
      'Co-working Lounge'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80'
    ],
    floorPlans: [
      {
        title: '2 BHK Serenity — 1,580 Sq.Ft.',
        area: '1,580 sq.ft.',
        price: '₹90 Lakh',
        image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1000&q=80'
      },
      {
        title: '3 BHK Courtyard — 2,310 Sq.Ft.',
        area: '2,310 sq.ft.',
        price: '₹1.32 Cr',
        image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80'
      }
    ],
    lat: 23.1639,
    lng: 72.6591,
    nearbyPlaces: [
      { name: 'PDEU Metro Station', distance: '0.2 km', category: 'Transit' },
      { name: 'GIFT City Entrance', distance: '3.2 km', category: 'Business' },
      { name: 'GNLU Campus', distance: '1.8 km', category: 'Education' }
    ],
    metaTitle: 'Vinayak Saral Courtyard Raysan | 2 & 3 BHK Flats Near GIFT City',
    metaDescription: 'Resort-style 2 & 3 BHK apartments in Raysan near PDEU Metro and GIFT City.'
  },
  {
    title: 'Shreeya Amazia',
    slug: 'shreeya-amazia-sargasan',
    category: 'Residential',
    propertyType: 'Apartment',
    locationName: 'Sargasan',
    locationSlug: 'sargasan',
    address: 'Sargasan Cross Road, S.G. Highway, Sargasan, Gandhinagar 382421',
    priceMin: 120,
    priceMax: 280,
    priceDisplay: '₹1.20 Cr - ₹2.80 Cr',
    pricePerSqFt: '₹6,400 / sq.ft.',
    bhkOptions: ['3 BHK', '4 BHK', '5 BHK'],
    areaDisplay: '2,150 - 4,380 sq.ft.',
    status: 'Under Construction',
    featured: true,
    zeroBrokerage: true,
    reraNumber: 'PR/GJ/GANDHINAGAR/GANDHINAGAR/GMC/RAA11902/120424/300628',
    possessionDate: 'Jun 2028',
    developer: {
      name: 'Shreeya Buildcon',
      experience: '18+ Years',
      completedProjects: 12,
      description: 'Known for architectural landmarks along S.G. Highway with high-rise engineering excellence.'
    },
    totalTowers: '4 Iconic Towers (19 Floors)',
    totalUnits: '210 Sky Residences',
    landArea: '3.4 Acres',
    overview:
      'Rising 19 floors above Sargasan’s prime skyline, Shreeya Amazia offers expansive 3, 4 & 5 BHK sky residences and duplex penthouses engineered with private elevator lobbies and panoramic views.',
    highlights: [
      '19-storey skyline landmark right off S.G. Highway',
      'Private foyer & 3-side open ventilation',
      'Rooftop sky lounge & temperature-controlled pool',
      'Walking distance to D-Mart Sargasan'
    ],
    configurations: [
      { type: '3 BHK Executive', carpetArea: '1,290 sq.ft.', superBuiltUpArea: '2,150 sq.ft.', price: '₹1.20 Cr', priceNumeric: 120 },
      { type: '4 BHK Imperial', carpetArea: '1,820 sq.ft.', superBuiltUpArea: '3,050 sq.ft.', price: '₹1.95 Cr', priceNumeric: 195 },
      { type: '5 BHK Penthouse', carpetArea: '2,610 sq.ft.', superBuiltUpArea: '4,380 sq.ft.', price: '₹2.80 Cr', priceNumeric: 280 }
    ],
    amenities: [
      'Infinity Pool',
      'Sky Lounge',
      'Gymnasium',
      'Banquet Hall',
      'Squash Court',
      'Home Theatre',
      '24x7 CCTV Security',
      'Valet Drop-off',
      'EV Charging'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80'
    ],
    floorPlans: [
      {
        title: '4 BHK Imperial — 3,050 Sq.Ft.',
        area: '3,050 sq.ft.',
        price: '₹1.95 Cr',
        image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80'
      }
    ],
    lat: 23.1948,
    lng: 72.6165,
    nearbyPlaces: [
      { name: 'D-Mart Sargasan', distance: '0.4 km', category: 'Shopping' },
      { name: 'S.G. Highway', distance: '0.3 km', category: 'Transit' },
      { name: 'TCS Garima Park', distance: '3.1 km', category: 'Business' }
    ],
    metaTitle: 'Shreeya Amazia Sargasan | 3, 4 & 5 BHK Luxury High-Rise Gandhinagar',
    metaDescription: 'Ultra-luxury 3, 4, and 5 BHK apartments in Sargasan, Gandhinagar with zero brokerage.'
  },
  {
    title: 'The Palace',
    slug: 'the-palace-raysan',
    category: 'Residential',
    propertyType: 'Apartment',
    locationName: 'Raysan',
    locationSlug: 'raysan',
    address: 'Raysan Riverfront Boulevard, Near PDPU Road, Raysan, Gandhinagar 382007',
    priceMin: 266,
    priceMax: 303,
    priceDisplay: '₹2.66 Cr - ₹3.03 Cr',
    pricePerSqFt: '₹7,200 / sq.ft.',
    bhkOptions: ['4 BHK', '5 BHK'],
    areaDisplay: '3,700 - 4,210 sq.ft.',
    status: 'New Launch',
    featured: true,
    zeroBrokerage: true,
    reraNumber: 'PR/GJ/GANDHINAGAR/GANDHINAGAR/GMC/RAA14122/040225/311229',
    possessionDate: 'Dec 2029',
    developer: {
      name: 'Palace Atelier Developers',
      experience: '16+ Years',
      completedProjects: 9,
      description: 'Boutique luxury developer crafting ultra-low-density residences in Gandhinagar.'
    },
    totalTowers: '2 Towers (19 Floors)',
    totalUnits: '76 Ultra-Luxury Residences',
    landArea: '2.8 Acres',
    overview:
      'An ultra-low-density signature address featuring only two residences per floor. The Palace delivers palatial 4 & 5 BHK sanctuaries with 11-ft clear ceiling heights, Italian marble flooring, and Sabarmati green belt views.',
    highlights: [
      'Only 2 apartments per floor with private lift foyer',
      '11-ft floor-to-ceiling height & wraparound decks',
      '3 allotted basement car parks per residence',
      '5 minutes from GIFT City IFSC Zone'
    ],
    configurations: [
      { type: '4 BHK Sovereign', carpetArea: '2,220 sq.ft.', superBuiltUpArea: '3,700 sq.ft.', price: '₹2.66 Cr', priceNumeric: 266 },
      { type: '5 BHK Royal', carpetArea: '2,525 sq.ft.', superBuiltUpArea: '4,210 sq.ft.', price: '₹3.03 Cr', priceNumeric: 303 }
    ],
    amenities: [
      'Heated Indoor Pool',
      'Concierge Desk',
      'Private Spa & Sauna',
      'Gymnasium',
      'Cigar & Library Lounge',
      'Banquet Lawn',
      '24x7 CCTV Security',
      'EV Charging'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80'
    ],
    floorPlans: [
      {
        title: '4 BHK Sovereign — 3,700 Sq.Ft.',
        area: '3,700 sq.ft.',
        price: '₹2.66 Cr',
        image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1000&q=80'
      }
    ],
    lat: 23.1612,
    lng: 72.6512,
    nearbyPlaces: [
      { name: 'GIFT City', distance: '4.1 km', category: 'Business' },
      { name: 'PDEU University', distance: '1.1 km', category: 'Education' }
    ],
    metaTitle: 'The Palace Raysan | 4 & 5 BHK Ultra-Luxury Homes Gandhinagar',
    metaDescription: 'Ultra-luxury 4 & 5 BHK residences in Raysan, Gandhinagar.'
  },
  {
    title: 'Revanta Fortune 3',
    slug: 'revanta-fortune-3-kudasan',
    category: 'Residential',
    propertyType: 'Apartment',
    locationName: 'Kudasan',
    locationSlug: 'kudasan',
    address: 'Near Urjanagar Cross Road, Kudasan, Gandhinagar 382421',
    priceMin: 68,
    priceMax: 84,
    priceDisplay: '₹68.40 Lakh - ₹84.00 Lakh',
    pricePerSqFt: '₹4,850 / sq.ft.',
    bhkOptions: ['2 BHK', '3 BHK'],
    areaDisplay: '1,410 - 1,730 sq.ft.',
    status: 'Ready to Move',
    featured: false,
    zeroBrokerage: true,
    reraNumber: 'PR/GJ/GANDHINAGAR/GANDHINAGAR/GMC/RAA09812/220822/311225',
    possessionDate: 'Ready to Move',
    developer: {
      name: 'Revanta Group',
      experience: '14+ Years',
      completedProjects: 11,
      description: 'Renowned for value-driven family apartments in Kudasan and Randesan.'
    },
    totalTowers: '5 Towers (12 Floors)',
    totalUnits: '240 Units',
    landArea: '2.5 Acres',
    overview:
      'Move-in ready 2 & 3 BHK homes designed for modern families in the heart of Kudasan. Close to Infocity, schools, and daily convenience retail with zero GST advantage on ready inventory.',
    highlights: [
      'Ready to Move — BU Permission received (Zero GST)',
      'Budget-friendly Kudasan location near Infocity',
      'Vastu-compliant east/north facing units',
      'Strong rental yield potential ₹25,000 - ₹34,000/month'
    ],
    configurations: [
      { type: '2 BHK Smart', carpetArea: '820 sq.ft.', superBuiltUpArea: '1,410 sq.ft.', price: '₹68.40 Lakh', priceNumeric: 68 },
      { type: '3 BHK Comfort', carpetArea: '1,015 sq.ft.', superBuiltUpArea: '1,730 sq.ft.', price: '₹84.00 Lakh', priceNumeric: 84 }
    ],
    amenities: ['Clubhouse', 'Gymnasium', 'Landscaped Garden', 'Children Play Area', '24x7 CCTV Security', 'Power Backup'],
    gallery: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'
    ],
    floorPlans: [
      {
        title: '2 BHK Smart — 1,410 Sq.Ft.',
        area: '1,410 sq.ft.',
        price: '₹68.40 Lakh',
        image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1000&q=80'
      }
    ],
    lat: 23.1889,
    lng: 72.6368,
    nearbyPlaces: [
      { name: 'Infocity IT Park', distance: '1.3 km', category: 'Business' },
      { name: 'Kudasan Metro Station', distance: '1.7 km', category: 'Transit' }
    ],
    metaTitle: 'Revanta Fortune 3 Kudasan | Ready to Move 2 & 3 BHK Flats',
    metaDescription: 'Ready possession 2 & 3 BHK apartments in Kudasan starting ₹68.40 Lakh.'
  },
  {
    title: 'Shivalik Curv',
    slug: 'shivalik-curv-gift-city',
    category: 'Commercial',
    propertyType: 'Office Space',
    locationName: 'GIFT City',
    locationSlug: 'gift-city',
    address: 'Block 14, DTA Zone, GIFT City, Gandhinagar 382355',
    priceMin: 115,
    priceMax: 340,
    priceDisplay: '₹1.15 Cr - ₹3.40 Cr',
    pricePerSqFt: '₹9,200 / sq.ft.',
    bhkOptions: ['Commercial Office', 'Showroom'],
    areaDisplay: '1,250 - 3,700 sq.ft.',
    status: 'Under Construction',
    featured: true,
    zeroBrokerage: true,
    reraNumber: 'PR/GJ/GANDHINAGAR/GANDHINAGAR/GIFT/CAA13004/150724/311228',
    possessionDate: 'Dec 2028',
    developer: {
      name: 'Shivalik Group',
      experience: '26+ Years',
      completedProjects: 75,
      description: 'Gujarat’s leading real estate developer delivering IGBC Gold-rated commercial & residential skyscrapers.'
    },
    totalTowers: '1 Signature Curved Tower (32 Floors)',
    totalUnits: '290 Corporate Suites & Retail',
    landArea: '1.9 Acres',
    overview:
      'An architectural icon inside GIFT City’s DTA Zone, Shivalik Curv delivers Grade-A corporate offices and high-visibility retail showrooms integrated with District Cooling, high-speed destination-controlled elevators, and LEED Platinum sustainability.',
    highlights: [
      '32-storey sculptural glass facade inside GIFT City',
      'Integrated District Cooling System (DCS) saving 30% energy',
      'Projected 7.5%+ corporate rental yield',
      'High-speed elevators & 4-level automated parking'
    ],
    configurations: [
      { type: 'Corporate Office Suite', carpetArea: '750 sq.ft.', superBuiltUpArea: '1,250 sq.ft.', price: '₹1.15 Cr', priceNumeric: 115 },
      { type: 'Executive Floor Plate', carpetArea: '2,220 sq.ft.', superBuiltUpArea: '3,700 sq.ft.', price: '₹3.40 Cr', priceNumeric: 340 }
    ],
    amenities: [
      'District Cooling System',
      'High-Speed Elevators',
      'Conference Centre',
      '24x7 CCTV Security',
      'Food Court',
      'EV Charging',
      'Power Backup',
      'Valet Parking'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80'
    ],
    floorPlans: [
      {
        title: 'Corporate Office Plate — 1,250 Sq.Ft.',
        area: '1,250 sq.ft.',
        price: '₹1.15 Cr',
        image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80'
      }
    ],
    lat: 23.1621,
    lng: 72.6852,
    nearbyPlaces: [
      { name: 'GIFT City Metro Station', distance: '0.4 km', category: 'Transit' },
      { name: 'GIFT One Tower', distance: '0.6 km', category: 'Business' }
    ],
    metaTitle: 'Shivalik Curv GIFT City | Grade-A Commercial Office Space Gandhinagar',
    metaDescription: 'Buy Grade-A commercial offices and retail spaces at Shivalik Curv in GIFT City with zero brokerage.'
  },
  {
    title: 'Shilp Centrica',
    slug: 'shilp-centrica-gift-city',
    category: 'Commercial',
    propertyType: 'Office Space',
    locationName: 'GIFT City',
    locationSlug: 'gift-city',
    address: 'Zone 2, Central Business District, GIFT City, Gandhinagar 382355',
    priceMin: 145,
    priceMax: 420,
    priceDisplay: '₹1.45 Cr - ₹4.20 Cr',
    pricePerSqFt: '₹9,800 / sq.ft.',
    bhkOptions: ['Commercial Office', 'Showroom'],
    areaDisplay: '1,480 - 4,280 sq.ft.',
    status: 'Ready to Move',
    featured: false,
    zeroBrokerage: true,
    reraNumber: 'PR/GJ/GANDHINAGAR/GANDHINAGAR/GIFT/CAA10218/110323/311226',
    possessionDate: 'Ready to Move',
    developer: {
      name: 'Shilp Group',
      experience: '20+ Years',
      completedProjects: 50,
      description: 'Pioneer in GIFT City commercial towers with multiple delivered landmarks.'
    },
    totalTowers: '1 Business Tower (30 Floors)',
    totalUnits: '240 Offices & Retail',
    landArea: '1.6 Acres',
    overview:
      'Ready-to-occupy Grade-A corporate offices and ground-level bank/fintech showrooms in the heart of GIFT City CBD. Ideal for pre-leased investment or immediate corporate setup.',
    highlights: [
      'Ready Possession in GIFT City Central Business District',
      'Pre-leased corporate inventory options available',
      '100% power backup & smart access turnstiles',
      'Surrounded by global banks & fintech headquarters'
    ],
    configurations: [
      { type: 'Grade-A Office', carpetArea: '890 sq.ft.', superBuiltUpArea: '1,480 sq.ft.', price: '₹1.45 Cr', priceNumeric: 145 },
      { type: 'Corner Showroom', carpetArea: '2,570 sq.ft.', superBuiltUpArea: '4,280 sq.ft.', price: '₹4.20 Cr', priceNumeric: 420 }
    ],
    amenities: ['District Cooling System', 'High-Speed Elevators', 'Business Lounge', '24x7 CCTV Security', 'Power Backup', 'Cafeteria'],
    gallery: [
      'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80'
    ],
    floorPlans: [],
    lat: 23.1591,
    lng: 72.6819,
    nearbyPlaces: [
      { name: 'BSE & NSE IFSC', distance: '0.3 km', category: 'Business' },
      { name: 'Grand Mercure GIFT City', distance: '0.5 km', category: 'Hospitality' }
    ],
    metaTitle: 'Shilp Centrica GIFT City | Ready Commercial Offices & Showrooms',
    metaDescription: 'Invest in ready Grade-A commercial spaces at Shilp Centrica in GIFT City.'
  },
  {
    title: 'Kaavyaratna Pravesh',
    slug: 'kaavyaratna-pravesh-randesan',
    category: 'Residential',
    propertyType: 'Apartment',
    locationName: 'Randesan',
    locationSlug: 'randesan',
    address: 'Near Randesan Metro Station, Randesan, Gandhinagar 382007',
    priceMin: 58,
    priceMax: 89,
    priceDisplay: '₹58 Lakh - ₹89 Lakh',
    pricePerSqFt: '₹4,750 / sq.ft.',
    bhkOptions: ['2 BHK', '3 BHK'],
    areaDisplay: '1,220 - 1,870 sq.ft.',
    status: 'Under Construction',
    featured: false,
    zeroBrokerage: true,
    reraNumber: 'PR/GJ/GANDHINAGAR/GANDHINAGAR/GMC/RAA12845/051024/310328',
    possessionDate: 'Mar 2028',
    developer: {
      name: 'Kaavyaratna Group',
      experience: '15+ Years',
      completedProjects: 14,
      description: 'Leading builder across Randesan, Kudasan, and GIFT City corridors.'
    },
    totalTowers: '4 Towers (14 Floors)',
    totalUnits: '224 Apartments',
    landArea: '2.2 Acres',
    overview:
      'Thoughtfully planned 2 & 3 BHK homes right next to Randesan Metro Station. Combining smart space utilization, landscaped podium gardens, and effortless access to GIFT City and S.G. Highway.',
    highlights: [
      '400 meters from Randesan Metro Station',
      'Flexible construction-linked payment plan',
      'Zero wasted corridor spaces in 2 & 3 BHK plans',
      'Retail plaza on ground floor for daily needs'
    ],
    configurations: [
      { type: '2 BHK Smart', carpetArea: '720 sq.ft.', superBuiltUpArea: '1,220 sq.ft.', price: '₹58 Lakh', priceNumeric: 58 },
      { type: '3 BHK Lifestyle', carpetArea: '1,110 sq.ft.', superBuiltUpArea: '1,870 sq.ft.', price: '₹89 Lakh', priceNumeric: 89 }
    ],
    amenities: ['Clubhouse', 'Gymnasium', 'Landscaped Garden', 'Children Play Area', '24x7 CCTV Security', 'Indoor Games'],
    gallery: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    floorPlans: [],
    lat: 23.1765,
    lng: 72.6512,
    nearbyPlaces: [
      { name: 'Randesan Metro Station', distance: '0.4 km', category: 'Transit' },
      { name: 'City Pulse Cinema', distance: '1.2 km', category: 'Entertainment' }
    ],
    metaTitle: 'Kaavyaratna Pravesh Randesan | 2 & 3 BHK Flats Near Metro',
    metaDescription: 'Affordable 2 & 3 BHK apartments at Kaavyaratna Pravesh near Randesan Metro Station.'
  },
  {
    title: 'Bansari Opulence',
    slug: 'bansari-opulence-koba',
    category: 'Residential',
    propertyType: 'Apartment',
    locationName: 'Koba',
    locationSlug: 'koba',
    address: 'Near Koba Circle, SP Ring Road Junction, Koba, Gandhinagar 382007',
    priceMin: 95,
    priceMax: 128,
    priceDisplay: '₹95 Lakh - ₹1.28 Cr',
    pricePerSqFt: '₹5,200 / sq.ft.',
    bhkOptions: ['3 BHK'],
    areaDisplay: '1,825 - 2,460 sq.ft.',
    status: 'Ready to Move',
    featured: false,
    zeroBrokerage: true,
    reraNumber: 'PR/GJ/GANDHINAGAR/GANDHINAGAR/GMC/RAA08914/100522/311225',
    possessionDate: 'Ready to Move',
    developer: {
      name: 'Bansari Infra',
      experience: '12+ Years',
      completedProjects: 8,
      description: 'Crafting spacious family apartments along the Ahmedabad-Gandhinagar growth corridor.'
    },
    totalTowers: '3 Towers (13 Floors)',
    totalUnits: '156 Residences',
    landArea: '1.8 Acres',
    overview:
      'Positioned strategically at Koba Circle for seamless daily commutes between Ahmedabad and Gandhinagar. Spacious 3 BHK layouts with immediate possession and rich lifestyle amenities.',
    highlights: [
      'Ready to Move with OC/BU approval',
      '12 minutes to SVPI Airport',
      'Walkable to Koba Metro Station',
      'Only 4 units per floor'
    ],
    configurations: [
      { type: '3 BHK Classic', carpetArea: '1,095 sq.ft.', superBuiltUpArea: '1,825 sq.ft.', price: '₹95 Lakh', priceNumeric: 95 },
      { type: '3 BHK Luxury', carpetArea: '1,475 sq.ft.', superBuiltUpArea: '2,460 sq.ft.', price: '₹1.28 Cr', priceNumeric: 128 }
    ],
    amenities: ['Swimming Pool', 'Gymnasium', 'Clubhouse', 'Landscaped Garden', '24x7 CCTV Security', 'Power Backup'],
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80'
    ],
    floorPlans: [],
    lat: 23.1422,
    lng: 72.6389,
    nearbyPlaces: [
      { name: 'Koba Circle', distance: '0.5 km', category: 'Transit' },
      { name: 'SVPI Airport', distance: '12 km', category: 'Airport' }
    ],
    metaTitle: 'Bansari Opulence Koba | Ready 3 BHK Flats Near Airport & SP Ring Road',
    metaDescription: 'Ready-to-move 3 BHK residences at Bansari Opulence in Koba, Gandhinagar.'
  },
  {
    title: 'Saamarth Poshville Bungalows',
    slug: 'saamarth-poshville-raysan',
    category: 'Residential',
    propertyType: 'Villa / Bungalow',
    locationName: 'Raysan',
    locationSlug: 'raysan',
    address: 'Raysan Green Belt, Near Sabarmati Riverfront, Raysan, Gandhinagar 382007',
    priceMin: 980,
    priceMax: 1200,
    priceDisplay: '₹9.80 Cr - ₹12.00 Cr',
    pricePerSqFt: '₹14,500 / sq.ft.',
    bhkOptions: ['4 BHK', '5 BHK', 'Villa / Bungalow'],
    areaDisplay: '6,800 - 8,250 sq.ft. Plot',
    status: 'Under Construction',
    featured: true,
    zeroBrokerage: true,
    reraNumber: 'PR/GJ/GANDHINAGAR/GANDHINAGAR/GMC/RAA14900/120525/311229',
    possessionDate: 'Dec 2028',
    developer: {
      name: 'Saamarth Group',
      experience: '19+ Years',
      completedProjects: 16,
      description: 'Creators of landmark gated bungalow estates in Ahmedabad and Gandhinagar.'
    },
    totalTowers: '34 Bespoke Bungalows',
    totalUnits: '34 Independent Estates',
    landArea: '9.5 Acres',
    overview:
      'An exclusive gated enclave of 34 bespoke 4 & 5 BHK independent luxury bungalows with private plunge pools, home elevators, manicured lawns, and concierge clubhouse in Raysan.',
    highlights: [
      'Gated enclave of only 34 bespoke independent bungalows',
      'Private elevator, home theatre & landscaped lawn in every villa',
      '60-ft internal boulevards & underground utilities',
      '5 minutes from GIFT City & PDPU Road'
    ],
    configurations: [
      { type: '4 BHK Villa Estate', carpetArea: '4,800 sq.ft.', superBuiltUpArea: '6,800 sq.ft.', price: '₹9.80 Cr', priceNumeric: 980 },
      { type: '5 BHK Grand Bungalow', carpetArea: '5,900 sq.ft.', superBuiltUpArea: '8,250 sq.ft.', price: '₹12.00 Cr', priceNumeric: 1200 }
    ],
    amenities: ['Private Pool', 'Clubhouse', 'Tennis Court', 'Gymnasium', '24x7 CCTV Security', 'Concierge Desk', 'EV Charging'],
    gallery: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    floorPlans: [],
    lat: 23.1602,
    lng: 72.6488,
    nearbyPlaces: [{ name: 'GIFT City', distance: '4.5 km', category: 'Business' }],
    metaTitle: 'Saamarth Poshville Raysan | Luxury Independent Bungalows in Gandhinagar',
    metaDescription: 'Ultra-luxury 4 & 5 BHK independent villas and bungalows in Raysan, Gandhinagar.'
  },
  {
    title: 'Sargasan Galleria High-Street',
    slug: 'sargasan-galleria-commercial',
    category: 'Commercial',
    propertyType: 'Retail Shop',
    locationName: 'Sargasan',
    locationSlug: 'sargasan',
    address: 'Sargasan Cross Road, Above Metro Corridor, Sargasan, Gandhinagar 382421',
    priceMin: 48,
    priceMax: 165,
    priceDisplay: '₹48 Lakh - ₹1.65 Cr',
    pricePerSqFt: '₹11,500 / sq.ft.',
    bhkOptions: ['Showroom', 'Commercial Office'],
    areaDisplay: '420 - 1,430 sq.ft.',
    status: 'New Launch',
    featured: false,
    zeroBrokerage: true,
    reraNumber: 'PR/GJ/GANDHINAGAR/GANDHINAGAR/GMC/CAA15112/010625/311228',
    possessionDate: 'Dec 2027',
    developer: {
      name: 'Pramukh Landmarks',
      experience: '20+ Years',
      completedProjects: 22,
      description: 'Specialists in high-footfall retail hubs across Sargasan and Kudasan.'
    },
    totalTowers: '1 Commercial Plaza (8 Floors)',
    totalUnits: '110 Shops & Offices',
    landArea: '1.1 Acres',
    overview:
      'High-visibility ground-floor retail showrooms and boutique professional offices positioned at Gandhinagar’s busiest commercial junction — Sargasan Cross Road.',
    highlights: [
      'Double-height ground floor retail frontage on S.G. Highway',
      'Surrounded by 15,000+ upper-middle-class residential households',
      'Dedicated visitor parking & glass elevator',
      'Ideal for clinics, cafes, banks, and boutiques'
    ],
    configurations: [
      { type: 'Boutique Office', carpetArea: '280 sq.ft.', superBuiltUpArea: '420 sq.ft.', price: '₹48 Lakh', priceNumeric: 48 },
      { type: 'Road-Facing Showroom', carpetArea: '940 sq.ft.', superBuiltUpArea: '1,430 sq.ft.', price: '₹1.65 Cr', priceNumeric: 165 }
    ],
    amenities: ['High-Speed Elevators', '24x7 CCTV Security', 'Power Backup', 'Ample Parking', 'Fire Safety'],
    gallery: [
      'https://images.unsplash.com/photo-1582037928769-181f2644ecb7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80'
    ],
    floorPlans: [],
    lat: 23.1929,
    lng: 72.6177,
    nearbyPlaces: [{ name: 'D-Mart Sargasan', distance: '0.2 km', category: 'Shopping' }],
    metaTitle: 'Sargasan Galleria Commercial Shops & Offices | Gandhinagar',
    metaDescription: 'High-ROI retail shops and offices at Sargasan Cross Road, Gandhinagar.'
  },
  {
    title: 'Greenwood NA Villa Plots',
    slug: 'greenwood-na-villa-plots-raysan',
    category: 'Plot',
    propertyType: 'Residential Plot',
    locationName: 'Raysan',
    locationSlug: 'raysan',
    address: 'Raysan - GIFT City Link Road, Gandhinagar 382007',
    priceMin: 185,
    priceMax: 350,
    priceDisplay: '₹1.85 Cr - ₹3.50 Cr',
    pricePerSqFt: '₹55,000 / sq.yd.',
    bhkOptions: ['Residential Plot'],
    areaDisplay: '335 - 635 sq.yd.',
    status: 'Ready to Move',
    featured: false,
    zeroBrokerage: true,
    reraNumber: 'PR/GJ/GANDHINAGAR/GANDHINAGAR/GMC/PAA11044/140323/311225',
    possessionDate: 'Immediate Registration',
    developer: {
      name: 'Vinayak Estates & Landmarks',
      experience: '22+ Years',
      completedProjects: 18,
      description: 'Clear-title NA/NOC residential plotting estates around GIFT City.'
    },
    totalTowers: 'Gated Plotting Community',
    totalUnits: '48 Clear-Title Plots',
    landArea: '7.2 Acres',
    overview:
      'Clear-title NA, NOC & RERA-approved residential villa plots with ready internal RCC roads, streetlights, underground cabling, and clubhouse membership just 6 minutes from GIFT City.',
    highlights: [
      '100% Clear Title NA/NOC ready for immediate construction',
      'Ready internal roads, water line, and drainage',
      'Gated security perimeter with clubhouse access',
      'Ideal for custom-built luxury bungalow or land appreciation'
    ],
    configurations: [
      { type: '335 Sq.Yd. Plot', carpetArea: '3,015 sq.ft.', superBuiltUpArea: '335 sq.yd.', price: '₹1.85 Cr', priceNumeric: 185 },
      { type: '635 Sq.Yd. Corner Plot', carpetArea: '5,715 sq.ft.', superBuiltUpArea: '635 sq.yd.', price: '₹3.50 Cr', priceNumeric: 350 }
    ],
    amenities: ['Clubhouse', 'Landscaped Garden', '24x7 CCTV Security', 'RCC Internal Roads', 'Underground Power'],
    gallery: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    floorPlans: [],
    lat: 23.1688,
    lng: 72.6621,
    nearbyPlaces: [{ name: 'GIFT City', distance: '3.0 km', category: 'Business' }],
    metaTitle: 'Clear-Title NA Residential Plots Near GIFT City, Raysan',
    metaDescription: 'Buy RERA-approved residential NA plots in Raysan near GIFT City with zero brokerage.'
  }
];

const blogsData = [
  {
    title: 'Raysan vs Kudasan vs Sargasan: Where Should You Buy in Gandhinagar in 2026?',
    slug: 'raysan-vs-kudasan-vs-sargasan-buying-guide-2026',
    category: 'Location Guides',
    excerpt:
      'An insider comparison of Gandhinagar’s top three residential micro-markets across price per sq.ft., metro connectivity, rental yield, and 5-year appreciation.',
    coverImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    author: 'Vinayak Advisory Research Desk',
    readTime: '6 min read',
    tags: ['Raysan', 'Kudasan', 'Sargasan', 'Buying Guide'],
    metaTitle: 'Raysan vs Kudasan vs Sargasan Real Estate Guide 2026 | Property',
    metaDescription: 'Compare property prices, metro access, and ROI in Raysan, Kudasan, and Sargasan.',
    content: `Gandhinagar has evolved from a serene administrative capital into Gujarat's premier luxury and tech-driven real estate destination. With the Ahmedabad–Gandhinagar Metro fully operational and GIFT City expanding rapidly, choosing between Sargasan, Kudasan, and Raysan depends on your lifestyle and investment horizon.

### 1. Sargasan — S.G. Highway Connectivity & Urban Convenience
Sargasan sits directly on the S.G. Highway, making it unbeatable for daily commuters traveling toward Ahmedabad. With D-Mart, reputed schools, and flagship high-rises like Shreeya Amazia, Sargasan commands ₹5,400–₹6,800/sq.ft. and delivers steady family demand.

### 2. Kudasan — Established Ecosystem & Immediate Rental Yield
Kudasan offers mature social infrastructure, cafes, hospitals, and immediate access to Infocity and PDEU. Ready-to-move 2 & 3 BHK apartments here enjoy rapid tenant absorption from IT professionals and university faculty.

### 3. Raysan — Ultra-Luxury & GIFT City Proximity
Bordering PDPU Road and GIFT City, Raysan is the epicenter of Gandhinagar's luxury transformation—from resort-style projects like Vinayak Saral Courtyard to ultra-luxury residences like The Palace and Saamarth Poshville. Appreciation over the last 3 years has outpaced neighboring corridors.

### Our Zero-Brokerage Recommendation
Schedule a guided tour across all three corridors with Property's advisory desk to compare carpet-to-super-built-up ratios, RERA timelines, and direct developer pricing with zero brokerage.`
  },
  {
    title: 'Why GIFT City Commercial & Residential Real Estate Is Delivering Record ROI',
    slug: 'gift-city-real-estate-roi-investment-guide',
    category: 'Investment',
    excerpt:
      'Discover how IFSC tax incentives, fintech expansion, and Metro Phase-2 are fueling 7%+ rental yields and sustained capital growth in GIFT City.',
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    author: 'Nikhil Patel, Senior Investment Advisor',
    readTime: '5 min read',
    tags: ['GIFT City', 'Commercial', 'ROI', 'NRI Investment'],
    metaTitle: 'GIFT City Real Estate ROI & Investment Guide | Property',
    metaDescription: 'Why investors and NRIs are investing in GIFT City commercial offices and smart residences.',
    content: `India’s first operational International Financial Services Centre (IFSC) — GIFT City — has crossed a major inflection point. Over 600 entities spanning global banks, aircraft leasing firms, fintech startups, and IT giants now operate within its smart district.

### Key Growth Catalysts
- **District Cooling & Smart Infrastructure:** Lower operational maintenance costs and LEED-certified Grade-A towers such as Shivalik Curv and Shilp Centrica.
- **High Corporate Rental Yields:** Pre-leased and newly completed commercial suites generate 6.5% to 8.5% gross annual yields—significantly higher than traditional residential assets.
- **NRI & Global Investor Appeal:** Liberalized IFSC regulations and direct airport/metro connectivity make GIFT City the #1 commercial destination in Gujarat.

Reach out to our GIFT City office (Vinayak Courtyard, Opp. PDEU Metro Station) for verified commercial inventory and ROI projections.`
  },
  {
    title: 'RERA Checklist: 7 Essential Verifications Before Booking a Flat in Gandhinagar',
    slug: 'rera-checklist-7-verifications-before-booking-flat',
    category: 'Legal & RERA',
    excerpt:
      'Protect your investment by verifying GujRERA registration, carpet area disclosures, title clearances, and escrow timelines before paying a booking token.',
    coverImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
    author: 'Legal & RERA Desk',
    readTime: '4 min read',
    tags: ['GujRERA', 'Legal', 'Homebuyer Tips'],
    metaTitle: 'GujRERA Homebuyer Checklist | Property',
    metaDescription: '7 critical GujRERA & legal checks every Gandhinagar homebuyer must verify before booking.',
    content: `Buying a home is one of life’s largest financial commitments. Under Gujarat RERA (GujRERA), buyers enjoy robust transparency—if you know what to inspect:

1. **Verify the Active GujRERA Registration Number:** Every ongoing project must display its RERA ID and quarterly progress reports.
2. **Check Carpet Area vs Super Built-Up Area:** Compare projects strictly on RERA carpet area rather than loading percentages.
3. **Confirm BU Permission on Ready Units:** Ready-to-move projects with Building Use (BU) permission save you 5% GST.
4. **Inspect Land Title & Non-Agricultural (NA) Clearance:** Ensure zero encumbrances on the underlying land parcel.
5. **Review Sanctioned Floor Plans & Amenities:** Verify that promised clubhouse/garden spaces match approved plans.
6. **Confirm Escrow Payment Terms:** Pay only into the designated RERA project bank account.
7. **Work With a Transparent Zero-Brokerage Advisor:** At Property, our legal team conducts a complete RERA & title verification dossier before you sign.`
  }
];

const testimonialsData = [
  {
    name: 'Dr. Harshad & Meera Patel',
    role: 'Homebuyers — 3 BHK',
    location: 'Kudasan, Gandhinagar',
    propertyBought: 'Vinayak Sapphire II',
    rating: 5,
    comment:
      'Moving from Ahmedabad to Kudasan felt effortless with Property. They arranged back-to-back site visits, walked us through GujRERA documents, negotiated direct builder pricing, and charged literally zero brokerage.'
  },
  {
    name: 'Siddharth Shah',
    role: 'Tech Founder & Investor',
    location: 'GIFT City',
    propertyBought: 'Shilp Centrica Office',
    rating: 5,
    comment:
      'I was looking for a Grade-A corporate office in GIFT City with immediate rental potential. Their GIFT City branch team provided side-by-side ROI comparisons and closed our deal transparently in 10 days.'
  },
  {
    name: 'Rituja Deshmukh',
    role: 'NRI Homebuyer (USA)',
    location: 'Raysan, Gandhinagar',
    propertyBought: 'Vinayak Saral Courtyard',
    rating: 5,
    comment:
      'Buying property remotely from the US could have been stressful, but the team’s 20+ year reputation really showed. Video tours, OTP-verified paperwork, and home loan coordination were handled end-to-end.'
  },
  {
    name: 'Karanveer Jadeja',
    role: 'Business Owner',
    location: 'Sargasan, Gandhinagar',
    propertyBought: 'Shreeya Amazia 4 BHK',
    rating: 5,
    comment:
      'Their comparison tool and honest carpet-area breakdown helped my family choose the right 4 BHK in Sargasan without any pushy sales tactics. Truly the most reliable property portal in Gandhinagar.'
  }
];

const faqsData = [
  {
    question: 'Does Property really charge Zero Brokerage from buyers?',
    answer:
      'Yes! For all verified primary builder residential and commercial projects listed on Property, we charge 0% brokerage from homebuyers and investors. You get direct developer pricing along with our full advisory, site visit, and legal support.',
    category: 'Zero Brokerage',
    order: 1
  },
  {
    question: 'Are all projects listed on Property RERA verified?',
    answer:
      'Yes. Every ongoing residential and commercial project we feature carries a valid Gujarat RERA (GujRERA) registration number, which is displayed directly on the project detail page along with possession timelines.',
    category: 'RERA & Legal',
    order: 2
  },
  {
    question: 'Which areas in Gandhinagar have the highest appreciation right now?',
    answer:
      'Raysan (along PDPU Road & GIFT City link), GIFT City CBD/DTA, Sargasan (S.G. Highway), and Kudasan are currently witnessing the strongest capital appreciation (12%–19% YoY) driven by the operational Metro line and IFSC expansion.',
    category: 'Investment',
    order: 3
  },
  {
    question: 'Do you assist with Home Loans, documentation, and property registration?',
    answer:
      'Absolutely. Our in-house financial and legal desk partners with SBI, HDFC, ICICI, and Axis Bank to arrange pre-approved home loans at competitive rates, plus complete stamp-duty and sub-registrar documentation support.',
    category: 'Services',
    order: 4
  },
  {
    question: 'Can NRIs buy residential or commercial property in GIFT City and Gandhinagar?',
    answer:
      'Yes, NRIs and OCIs can seamlessly invest in both residential properties across Gandhinagar and commercial spaces in GIFT City. We offer dedicated virtual tours, POA guidance, and FEMA-compliant transaction support.',
    category: 'NRI Services',
    order: 5
  },
  {
    question: 'How can I schedule a free site visit or compare multiple projects?',
    answer:
      'You can add up to 3 projects into our Property Comparison tool to evaluate price, carpet area, amenities, and RERA status side-by-side, or click "Request Callback" / WhatsApp to book a complimentary chauffeured site visit.',
    category: 'General',
    order: 6
  }
];

async function seed() {
  try {
    await connectDB();

    await Promise.all([
      User.deleteMany({}),
      Location.deleteMany({}),
      Property.deleteMany({}),
      Blog.deleteMany({}),
      Testimonial.deleteMany({}),
      Faq.deleteMany({}),
      Lead.deleteMany({})
    ]);

    // Users (Admin + Demo Buyer)
    await User.create([
      {
        name: 'Property Admin',
        email: 'admin@property.com',
        phone: '+91 98240 74454',
        password: 'Admin@123',
        role: 'admin',
        isVerified: true
      },
      {
        name: 'Rohan Mehta',
        email: 'buyer@example.com',
        phone: '+91 98765 43210',
        password: 'Buyer@123',
        role: 'user',
        isVerified: true
      }
    ]);

    await Location.insertMany(locationsData);
    const insertedProperties = await Property.insertMany(propertiesData);
    await Blog.insertMany(blogsData);
    await Testimonial.insertMany(testimonialsData);
    await Faq.insertMany(faqsData);

    // Sample Leads for Admin CRM Analytics
    const p1 = insertedProperties[0];
    const p2 = insertedProperties[1];
    const p5 = insertedProperties[5];

    await Lead.insertMany([
      {
        name: 'Aarav Patel',
        phone: '+91 98980 11223',
        email: 'aarav.patel@example.com',
        source: 'Project Enquiry',
        propertyId: p1._id,
        propertyTitle: p1.title,
        locationInterest: 'Kudasan',
        preferredConfig: '3 BHK',
        budget: '₹1.25 Cr - ₹1.50 Cr',
        message: 'Interested in 3 BHK Grande floor plan and possession timeline.',
        status: 'Site Visit Scheduled',
        isPhoneVerified: true,
        followUpDate: new Date(Date.now() + 2 * 86400000),
        followUpNotes: [{ note: 'Site visit scheduled for Saturday 11:00 AM at Kudasan site.', addedBy: 'Vinayak Admin' }]
      },
      {
        name: 'Neha Desai',
        phone: '+91 97250 44556',
        email: 'neha.desai@example.com',
        source: 'Request Callback',
        propertyId: p2._id,
        propertyTitle: p2.title,
        locationInterest: 'Raysan',
        preferredConfig: '2 BHK',
        budget: '₹80 Lakh - ₹1 Cr',
        message: 'Please share brochure and payment plan for Vinayak Saral Courtyard.',
        status: 'New',
        isPhoneVerified: true,
        followUpNotes: []
      },
      {
        name: 'Vikramaditya Joshi',
        phone: '+91 99099 77889',
        email: 'vikram@fintech.in',
        source: 'Project Enquiry',
        propertyId: p5._id,
        propertyTitle: p5.title,
        locationInterest: 'GIFT City',
        preferredConfig: 'Commercial Office',
        budget: '₹1.2 Cr - ₹2 Cr',
        message: 'Looking for DTA office space in GIFT City for 30-person team.',
        status: 'Negotiation',
        isPhoneVerified: true,
        followUpNotes: [{ note: 'Shared Shivalik Curv & Shilp Centrica yield sheet on WhatsApp.', addedBy: 'Vinayak Admin' }]
      },
      {
        name: 'Priya Shah',
        phone: '+91 98251 33445',
        email: 'priya.shah@example.com',
        source: 'Contact Form',
        locationInterest: 'Sargasan',
        preferredConfig: '4 BHK',
        budget: '₹1.5 Cr - ₹2.5 Cr',
        message: 'Looking for ready or near-possession 4 BHK along S.G. Highway.',
        status: 'Closed Won',
        isPhoneVerified: false,
        followUpNotes: [{ note: 'Booked 4 BHK at Shreeya Amazia! Zero brokerage confirmation sent.', addedBy: 'Vinayak Admin' }]
      }
    ]);

    console.log('Seeded Property database successfully!');
    console.log('Admin login: admin@property.com / Admin@123');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
