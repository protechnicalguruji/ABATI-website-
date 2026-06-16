/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Apartment, GalleryItem, Testimonial } from './types';

export const APARTMENTS: Apartment[] = [
  {
    id: 'elysian-penthouse',
    name: 'The Elysian Penthouse',
    locationName: 'Brickell, Miami',
    zone: 'Brickell',
    type: 'Penthouse',
    bedsCount: 4,
    checkInTime: '4:00 PM',
    checkOutTime: '11:00 AM',
    houseRules: [
      'Quiet hours after 10:00 PM EST.',
      'No professional media production without concierge permit.',
      'Strictly non-smoking property.',
      'Valet tagging required for overnight parkers.'
    ],
    images: [
      'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=1200', // Pool view
      'https://images.unsplash.com/photo-1545464673-353d7f98a39d?auto=format&fit=crop&q=80&w=1200', // Penthouse living
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1200', // Bedroom
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1200'  // Kitchen
    ],
    bedrooms: 3,
    bathrooms: 3.5,
    guests: 6,
    pricePerNight: 450,
    rating: 4.95,
    reviewCount: 48,
    description: 'Suspended high above Brickell Ave, The Elysian Penthouse offers glass floor-to-ceiling walls with soaring vistas of Biscayne Bay and the Miami city skyline. Immerse yourself in ultimate modern elegance with Italian designer kitchen cabinetry, Gaggenau appliance suites, marble bathrooms, and a wrap-around sky terraza with a private plunge pool. Designed for travelers seeking elite standards, high-speed Wi-Fi, and ultimate quietness in Miami’s Financial District.',
    sqft: 2450,
    highlight: 'Sky Terrace with Private Plunge Pool & Panoramic Views',
    amenities: [
      'Private Plunge Pool',
      'Wrap-around Balcony',
      'Dedicated Workspace',
      'Fully Equipped Kitchen',
      'Smart TV (85 Inch)',
      'High-Speed Wi-Fi (500Mbps)',
      'Valet Parking',
      'Full Gym Access',
      'Coffee Bar',
      'Washer & Dryer',
      'Wine Cooler',
      '24/7 Security Concierge'
    ]
  },
  {
    id: 'casa-solana',
    name: 'Casa Solana Villa',
    locationName: 'Coconut Grove, Miami',
    zone: 'Coconut Grove',
    type: 'Villa',
    bedsCount: 6,
    checkInTime: '4:00 PM',
    checkOutTime: '11:00 AM',
    houseRules: [
      'Gated entry code strictly confidential.',
      'Supervise pool access at all times.',
      'Pets allowed with pre-approved deposit.',
      'Watercraft trailer parking restricted.'
    ],
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200', // Villa Exterior
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200', // Living
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=1200', // Warm Bed
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1200'  // Bath
    ],
    bedrooms: 4,
    bathrooms: 4.5,
    guests: 8,
    pricePerNight: 550,
    rating: 4.98,
    reviewCount: 32,
    description: 'A sanctuary of lush peace nestled in prestigious Coconut Grove. Casa Solana merges chic mid-century architecture with tropical botanical surroundings. Features private secure gated entry, an expansive outdoor oasis with a sun-drenched saltwater pool, automated smart-home systems, and light-filled open-concept living. Located walking distance to world-class dining, marina docks, and leafy coastal trails.',
    sqft: 3200,
    highlight: 'Secluded Botanical Garden with Private Saltwater Pool',
    amenities: [
      'Saltwater Heated Pool',
      'Gated Courtyard',
      'Professional Espresso Station',
      'Chef-Grade Kitchen',
      'Ultra Fast Wi-Fi (1Gbps)',
      'Smart Climate Nest',
      'Private Garage (2 Cars)',
      'Beach Cruiser Bikes',
      'Spa Soaking Tub',
      'Outdoor BBQ Dining Area',
      'Organic Toiletries',
      'Sub-Zero Fridge'
    ]
  },
  {
    id: 'azure-loft',
    name: 'The Azure Loft',
    locationName: 'South Beach, Miami',
    zone: 'South Beach',
    type: 'Loft',
    bedsCount: 3,
    checkInTime: '3:00 PM',
    checkOutTime: '11:00 AM',
    houseRules: [
      'No sand in washing machines.',
      'Beach towels provided must stay on premise.',
      'No loud music in corridors.',
      'Oceanfront balconies must remain cleared during bad weather.'
    ],
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1200', // Living Loft
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=1200', // Modern Room
      'https://images.unsplash.com/photo-1535498730771-e735b998cd64?auto=format&fit=crop&q=80&w=1200', // Coastal Beach
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=1200'  // Kitchen
    ],
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    pricePerNight: 350,
    rating: 4.89,
    reviewCount: 65,
    description: 'Steps from raw white sand and pristine turquoise waves, The Azure Loft presents premium coastal minimalism in the sought-after South of Fifth (SoFi) enclave in South Beach. Revel in bespoke furnishings, dual balconies catching salty breezes, state-of-the-art motorized window shades, and deep comfort. Enjoy direct access to award-winning sunset beaches and legendary oceanside dining houses.',
    sqft: 1450,
    highlight: 'Beachfront Path Entry & 2 Blocks from South Pointe Park',
    amenities: [
      'Dual Ocean-Breeze Balconies',
      'Direct South Beach Access',
      'Beach Loungers & Parasols Provided',
      'Dedicated Workspace',
      'Premium Soundbars',
      'Fast Wi-Fi (300Mbps)',
      'Secure Parking Stall',
      'Rooftop Sundeck Access',
      'Nespresso Coffee System',
      'Washer & Dryer',
      'Beach Towels',
      'Luxury Waffle Bathrobes'
    ]
  },
  {
    id: 'vista-panorama',
    name: 'The Vista Panorama Suite',
    locationName: 'Edgewater, Miami',
    zone: 'Edgewater',
    type: 'Suite',
    bedsCount: 2,
    checkInTime: '4:00 PM',
    checkOutTime: '11:00 AM',
    houseRules: [
      'Check-in is strictly through digital security clearance codes.',
      'No guest parties over maximal capacity limits.',
      'Valet tags visible at index floor.',
      'Yoga equipment provided must be sanitised post use.'
    ],
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=1200', // Edgewater Loft
      'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&q=80&w=1200', // Bedroom
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200', // Palm trees beach sunset
      'https://images.unsplash.com/photo-1560184897-ae7563af7c4b?auto=format&fit=crop&q=80&w=1200'  // Modern Interior view
    ],
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    pricePerNight: 290,
    rating: 4.92,
    reviewCount: 51,
    description: 'Immaculately customized, this Edgewater masterpiece boasts dramatic 11-foot timber-clad ceilings and floating glass balconies hanging over Biscayne Bay. With sweeping views of Miami Beach across the causeway, custom organic linen textures, and an abstract curated local art gallery, this urban sanctuary is perfect for digital nomads and lifestyle enthusiasts seeking design inspiration near Wynwood and Midtown.',
    sqft: 1300,
    highlight: 'Overhanging Balcony Directly Above Biscayne Bay Waters',
    amenities: [
      'Biscayne Bay Frontage',
      'Floating Balcony',
      'Ergonomic Designer Workspace',
      'Organic Cotton Linens',
      'Superfast Wi-Fi (600Mbps)',
      'Smart Frame TV Art',
      'Assigned Gated Parking',
      'Infinity Pool access',
      'Premium Drip & French Press',
      'Combo Washer/Dryer',
      'Bose Surround Sound',
      'In-Room Yoga Kit'
    ]
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-lr-1',
    imageUrl: 'https://images.unsplash.com/photo-1545464673-353d7f98a39d?auto=format&fit=crop&q=80&w=800',
    title: 'Elite Skyline Lounge',
    category: 'Living Rooms',
    description: 'A modern, high-contrast open layout overlooking Brickell financial high-rises.'
  },
  {
    id: 'g-lr-2',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
    title: 'Warm Mid-Century Living',
    category: 'Living Rooms',
    description: 'Soft lighting casting ambient shades inside the Coconut Grove villa.'
  },
  {
    id: 'g-br-1',
    imageUrl: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=800',
    title: 'Abati Bed Master Suite',
    category: 'Bedrooms',
    description: 'Premium double-washed linen paired with soft organic duvets.'
  },
  {
    id: 'g-br-2',
    imageUrl: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800',
    title: 'Edgewater Sunrise Sleeping Quarters',
    category: 'Bedrooms',
    description: 'Floor-to-ceiling glass paneling framing premium Miami bay scenery.'
  },
  {
    id: 'g-kt-1',
    imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800',
    title: 'Chef Island Gaggenau Kitchen',
    category: 'Kitchens',
    description: 'Fully equipped custom cooking setup with custom stone island counter.'
  },
  {
    id: 'g-kt-2',
    imageUrl: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=800',
    title: 'South Beach Prep Counter',
    category: 'Kitchens',
    description: 'Sub-Zero refrigeration and pristine espresso equipment.'
  },
  {
    id: 'g-bt-1',
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    title: 'White Marble Soaking Suite',
    category: 'Bathrooms',
    description: 'Artisanal bath fixtures with rainshower showerheads and double-vanity sinks.'
  },
  {
    id: 'g-bc-1',
    imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=800',
    title: 'Biscayne Bay Floating Terrace',
    category: 'Balconies',
    description: 'Glass-paneled sky terrace with direct views of clear blue bay waters.'
  },
  {
    id: 'g-pl-1',
    imageUrl: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=800',
    title: 'Rooftop Heated Plunge Pool',
    category: 'Pools',
    description: 'Secluded saltwater plunge pool directly connected to our private suites.'
  },
  {
    id: 'g-gm-1',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
    title: 'Technogym Fitness Studio',
    category: 'Gym',
    description: 'Fully equipped modern workout zone overlooking Biscayne bay.'
  },
  {
    id: 'g-mv-1',
    imageUrl: 'https://images.unsplash.com/photo-1535498730771-e735b998cd64?auto=format&fit=crop&q=80&w=800',
    title: 'South Pointe Waterlines',
    category: 'Miami Views',
    description: 'A dynamic perspective of South Beach shores at sunset.'
  },
  {
    id: 'g-ex-1',
    imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800',
    title: 'Casa Solana Tropical Facade',
    category: 'Exterior',
    description: 'Private secure gated entry surrounded by ancient palms.'
  },
  {
    id: 'g-ex-2',
    imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800',
    title: 'Edgewater Penthouse Entrance',
    category: 'Exterior',
    description: 'Iconic modern architecture designed for clean coastal living.'
  },
  {
    id: 'g-lf-1',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
    title: 'Sandy Beach Sunset Walks',
    category: 'Lifestyle',
    description: 'Experience simple, sun-drenched wellness minutes from your home.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Alexandra Sterling',
    role: 'Vacation',
    comment: 'An absolute masterpiece of a stay. The Elysian Penthouse is even more breathtaking in person—the skyline views of Miami took our breath away every single evening. The bespoke concierge services curated by Abati made us feel completely catered to.',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    stayDate: 'May 2026'
  },
  {
    id: 't-2',
    name: 'Julian Vane',
    role: 'Business',
    comment: 'Finding digital nomad ready options that adhere to high design standards is extremely rare. Over my 30-day stay at the Azure Loft, the ultra-fast Wi-Fi, the ergonomic workstation setup, and being just yards away from the South of Fifth ocean path made it an unparalleled experience.',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    stayDate: 'April 2026'
  },
  {
    id: 't-3',
    name: 'The Markham Family',
    role: 'Family',
    comment: 'Casa Solana felt like our own private paradise in Miami. Having our own clean, secure yard with a saltwater pool was a marvel for the kids, while the chef-level kitchen made breakfasts unforgettable. Abati handles hospitality with incredible attention to detail.',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150',
    stayDate: 'June 2026'
  }
];

export const FAQS = [
  {
    question: 'How do I book?',
    answer: 'Direct stay booking can be securely finalized on our website in seconds. Simply navigate to our Apartments Portfolio, enter your desired check-in/out dates, specify your guests, and tap "Complete Royal Booking" to submit your request instantly to our VIP Concierge Desk.'
  },
  {
    question: 'What is included?',
    answer: 'Every Abati residence includes white-glove resort preparation, custom-cooked check-in amenities, fine artisanal artisanal coffee blends, state-of-the-art climate control, dual smart keyless entry, premium smart TV systems, private balconies, and dedicated high-speed fiber internet.'
  },
  {
    question: 'Do you provide parking?',
    answer: 'Absolutely. Every property contains reserved gated indoor garage parking with keycard options. For penthouse collections (e.g., The Elysian), our elite valet desk takes care of parking on arrival totally free of charge.'
  },
  {
    question: 'Can I stay long term?',
    answer: 'Yes! Abati offers flexible options for remote executives, artists, and families. Whether staying for 5 nights or 6 months, we offer custom billing rates and tailored weekly cleaning resets to accommodate dynamic schedules.'
  },
  {
    question: 'What time is check-in?',
    answer: 'Standard check-in begins at 4:30 PM EST, and check-out is before 11:00 AM EST. Early check-in or late checkout options are easily organized on request with our VIP travel specialists in advance.'
  },
  {
    question: 'Can families stay?',
    answer: 'Absolutely. Our premium residences are situated in family-friendly, highly secure neighborhoods. We easily provide baby gates, luxury child travel cots, highchairs, toys, and private saltwater play pools upon request.'
  },
  {
    question: 'Is Wi-Fi included?',
    answer: 'Yes. Complimentary ultra-fast 1Gbps fiber optic internet is standard inside all properties. Dual-band routers are stationed inside each home to ensure lag-free video calls, high-res streaming, and security.'
  },
  {
    question: 'Can I contact support during my stay?',
    answer: 'Our senior hospitality ambassadors are active 24/7 on direct WhatsApp message, signal, phone, or email. Whether you need an elite restaurateur reservation, high-speed boat chartering, or a simple room temp update, we are always here to serve.'
  }
];
