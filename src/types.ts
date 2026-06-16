/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Apartment {
  id: string;
  name: string;
  locationName: string; // e.g. "Brickell, Miami"
  zone: string;
  images: string[];
  bedrooms: number;
  bathrooms: number;
  guests: number;
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  description: string;
  sqft: number;
  highlight: string;
  amenities: string[];
  type?: string; // Penthouse, Villa, Loft, Suite
  bedsCount?: number;
  houseRules?: string[];
  checkInTime?: string;
  checkOutTime?: string;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  title: string;
  category: string;
  description: string;
}

export interface BookingInquiry {
  apartmentId?: string;
  apartmentName?: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  fullName: string;
  email: string;
  phone: string;
  specialRequests?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string; // Vacation traveler, digital nomad, family traveler, business guest
  comment: string;
  rating: number;
  avatarUrl: string;
  stayDate: string;
}

export type ActivePage = 'home' | 'apartments' | 'gallery' | 'about' | 'faq' | 'contact' | 'privacy' | 'terms' | 'cookies' | 'accessibility' | 'notfound';
