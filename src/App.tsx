/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import {
  Sparkles, Calendar, Users, MapPin, Check,
  Shield, Key, ArrowRight, Star, HeartHandshake,
  Wifi, Car, Palette, Building, ShieldCheck, Mail, Phone,
  Award, Layers, Dumbbell, Coffee, Tv, Wind, ChevronRight,
  ChevronLeft, HelpCircle, ChevronDown, ChevronUp
} from 'lucide-react';

import { Apartment, BookingInquiry, ActivePage } from './types';
import { APARTMENTS } from './data';
import Navigation from './components/Navigation';
import ApartmentsTab from './components/ApartmentsTab';
import GalleryView from './components/GalleryView';
import AboutView from './components/AboutView';
import FaqSection from './components/FaqSection';
import ContactView from './components/ContactView';
import PrivacyTerms from './components/PrivacyTerms';
import NotFoundView from './components/NotFoundView';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [prefilledDates, setPrefilledDates] = useState<{ checkIn: string; checkOut: string; guests: number } | undefined>(undefined);

  // States for automatic sliding testimonial and home accordion FAQ
  const [activeTestimonialTab, setActiveTestimonialTab] = useState(0);
  const [homeFaqIdx, setHomeFaqIdx] = useState<number | null>(0);

  // Automatic transition for testimonials
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setActiveTestimonialTab((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(slideTimer);
  }, []);
  
  // Single selected apartment ID for deep modal routing
  const [selectedApartmentId, setSelectedApartmentId] = useState<string | undefined>(undefined);

  // Success Receipt State
  const [activeReceipt, setActiveReceipt] = useState<(BookingInquiry & { id: string; total: number; nights: number; apartment: Apartment }) | null>(null);

  // Global General Booking Trigger Modal State (for booking when property is not selected yet)
  const [isGeneralBookingOpen, setIsGeneralBookingOpen] = useState(false);
  const [generalSelectedAptId, setGeneralSelectedAptId] = useState<string>(APARTMENTS[0].id);
  const [generalCheckIn, setGeneralCheckIn] = useState('');
  const [generalCheckOut, setGeneralCheckOut] = useState('');
  const [generalGuests, setGeneralGuests] = useState(2);
  const [generalName, setGeneralName] = useState('');
  const [generalEmail, setGeneralEmail] = useState('');
  const [generalPhone, setGeneralPhone] = useState('');
  const [generalSpecial, setGeneralSpecial] = useState('');
  const [generalError, setGeneralError] = useState('');
  const [generalBookingInFlight, setGeneralBookingInFlight] = useState(false);

  // Hero Search state
  const [heroZone, setHeroZone] = useState<string>('All');
  const [heroCheckIn, setHeroCheckIn] = useState<string>('');
  const [heroCheckOut, setHeroCheckOut] = useState<string>('');
  const [heroGuests, setHeroGuests] = useState<number>(2);

  // Search Submit on Hero Widget
  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    setPrefilledDates({
      checkIn: heroCheckIn,
      checkOut: heroCheckOut,
      guests: heroGuests
    });
    setActivePage('apartments');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Switch Page & scroll reset
  const handlePageChange = (page: ActivePage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Booking success submission handler
  const handleBookingSuccess = (receipt: BookingInquiry & { id: string; total: number; nights: number; apartment: Apartment }) => {
    setActiveReceipt(receipt);
  };

  // General Booking Submission
  const handleGeneralBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    setGeneralError('');

    if (!generalCheckIn || !generalCheckOut) {
      setGeneralError('Please provide valid arrival and departure dates.');
      return;
    }
    const d1 = new Date(generalCheckIn);
    const d2 = new Date(generalCheckOut);
    if (d2 <= d1) {
      setGeneralError('Check-out date must succeed your check-in date.');
      return;
    }
    if (!generalName.trim()) {
      setGeneralError('Please enter your full legal name.');
      return;
    }
    if (!generalEmail.trim() || !generalEmail.includes('@')) {
      setGeneralError('Please enter a valid email address.');
      return;
    }
    if (!generalPhone.trim()) {
      setGeneralError('Please enter a secure phone number.');
      return;
    }

    setGeneralBookingInFlight(true);

    const selectedApt = APARTMENTS.find(a => a.id === generalSelectedAptId) || APARTMENTS[0];
    const nights = Math.max(1, Math.ceil((d2.getTime() - d1.getTime()) / (1000 * 3600 * 24)));
    const subtotal = selectedApt.pricePerNight * nights;
    const cleaning = 150;
    const tax = Math.round((subtotal + cleaning) * 0.13 * 100) / 100;
    const total = Math.round((subtotal + cleaning + tax) * 100) / 100;

    setTimeout(() => {
      setGeneralBookingInFlight(false);
      setIsGeneralBookingOpen(false);
      const uuid = 'AB-' + new Date().getFullYear() + '-' + Math.floor(100000 + Math.random() * 900000);

      setActiveReceipt({
        id: uuid,
        apartmentId: selectedApt.id,
        apartmentName: selectedApt.name,
        checkIn: generalCheckIn,
        checkOut: generalCheckOut,
        guests: generalGuests,
        fullName: generalName,
        email: generalEmail,
        phone: generalPhone,
        specialRequests: generalSpecial,
        total,
        nights,
        apartment: selectedApt
      });

      // Clear Form state
      setGeneralCheckIn('');
      setGeneralCheckOut('');
      setGeneralGuests(2);
      setGeneralName('');
      setGeneralEmail('');
      setGeneralPhone('');
      setGeneralSpecial('');
    }, 1500);
  };

  const handleBookFeatured = (aptId: string) => {
    setSelectedApartmentId(aptId);
    setActivePage('apartments');
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const trustStripItems = [
    { text: 'Professionally Maintained Apartments', icon: ShieldCheck },
    { text: 'Secure Booking Experience', icon: Shield },
    { text: 'Prime Miami Locations', icon: MapPin },
    { text: 'Dedicated Guest Support', icon: HeartHandshake },
    { text: 'Flexible Stay Options', icon: Calendar },
    { text: 'Fully Furnished', icon: Building },
    { text: 'Fast Internet', icon: Wifi },
    { text: 'Parking Available', icon: Car },
  ];

  const whyChooseUsItems = [
    { title: 'Luxury Apartments', desc: 'Savour elite interiors boasting Italian marble countertops, premium appliances, and high security.', icon: Building },
    { title: 'Modern Interiors', desc: 'Decorated by renowned designers with custom light schemes, floor-to-ceiling glass, and soft fabrics.', icon: Palette },
    { title: 'Professional Cleaning', desc: 'White-glove sanitization using eco-certified formulas, double-washed linens, and deep checks before entry.', icon: ShieldCheck },
    { title: 'Self Check-In', desc: 'Complete privacy with keyless smart-locks, digital security clearance codes, and virtual entry catalogs.', icon: Key },
    { title: 'High-Speed Internet', desc: 'Always connected with dynamic high-speed fiber wi-fi ranging up to 1Gbps, tailored for digital nomads.', icon: Wifi },
    { title: 'Family Friendly', desc: 'Fully secure layouts, toys/cots on-demand, private saltwater pools, and kid-friendly local guidelines.', icon: HeartHandshake },
    { title: 'Business Ready', desc: 'Equipped study workstations, quiet workspaces, soundproof walls, and ergonomic executive task chairs.', icon: Award },
    { title: 'Prime Locations', desc: 'Nurtured in Brickell, South Beach, Edgewater, and Coconut Grove—walking distance from pristine waters.', icon: MapPin }
  ];

  const luxuryAmenities = [
    { title: 'Rooftop Heated Pool', icon: Sparkles, desc: 'Overlooking Biscayne bay waters.' },
    { title: 'State-of-the-Art Gym', icon: Dumbbell, desc: 'Technogym systems and cardio gear.' },
    { title: 'Bespoke Chef Kitchen', icon: Coffee, desc: 'Gaggenau setups, marble islands, espresso bars.' },
    { title: 'Dual Air Conditioning', icon: Wind, desc: 'Climate zoned smart Nesters.' },
    { title: 'Executive Study Workstation', icon: Award, desc: 'Ultra quiet desks for executive work.' },
    { title: 'Immersive Smart TV Art', icon: Tv, desc: 'Elegantly framed 85" screens, Apple TV.' },
    { title: 'Private Bay-View Balcony', icon: Building, desc: 'Glass panels framing the ocean sunset.' },
    { title: 'Designated Secured Parking', icon: Car, desc: 'Private gated garage and valet tags.' },
    { title: 'Double Wash Washer & Dryer', icon: Layers, desc: 'Miele appliances inside every residence.' },
    { title: 'Artisanal Nespresso Bar', icon: Coffee, desc: 'Premium gourmet coffee pods and teas.' },
    { title: 'Fibre Fast Wi-Fi (1Gbps)', icon: Wifi, desc: 'Perfect zoom streams and latency.' },
    { title: 'Child Trust Gates', icon: ShieldCheck, desc: 'Baby packs, cribs, child locks on request.' }
  ];

  return (
    <div className="min-h-screen bg-background-soft flex flex-col font-sans select-none antialiased">
      {/* Dynamic Nav */}
      <Navigation
        activePage={activePage}
        onChangePage={handlePageChange}
        onOpenBookingModal={() => setIsGeneralBookingOpen(true)}
      />

      {/* RENDER PAGES OR COMPONENTS ACCORDING TO STATE */}
      <main className="flex-grow pt-16">
        {activePage === 'home' && (
          <div id="home-view-page">
            
            {/* HERO SECTION */}
            <div id="hero-cinematic-banner" className="relative min-h-screen bg-primary flex items-center justify-center overflow-hidden">
              {/* Sunset beach floor-to-ceiling image */}
              <div className="absolute inset-0 z-0 select-none">
                <img
                  src="https://images.unsplash.com/photo-1535498730771-e735b998cd64?auto=format&fit=crop&q=80&w=1920"
                  alt="Miami Skyline over ocean sunset"
                  className="w-full h-full object-cover opacity-60 filter brightness-[0.7] saturate-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-black/40" />
              </div>

              {/* Grid content */}
              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Left: Headline info */}
                <div className="lg:col-span-7 space-y-6 text-white text-center sm:text-left">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/10 rounded-full text-xs font-semibold tracking-widest text-luxury-gold uppercase font-mono">
                    <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
                    Ultra Luxury Accommodations
                  </span>
                  <h1 className="text-4xl sm:text-[68px] font-serif font-black tracking-tight leading-[1.1]">
                    Luxury Apartments in the Heart of Miami
                  </h1>
                  <p className="text-gray-200 text-base sm:text-xl font-light leading-relaxed max-w-xl">
                    Experience premium short-term stays designed for absolute comfort, high-end style, flexible rentals, and unforgettable coastal moments.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 justify-center sm:justify-start">
                    <button
                      id="hero-cta-primary"
                      onClick={() => handlePageChange('apartments')}
                      className="w-full sm:w-auto px-8 py-3.5 bg-brand-accent text-white font-bold text-sm tracking-widest uppercase rounded-full shadow-lg hover:bg-white hover:text-primary hover:scale-105 transition-all duration-300 cursor-pointer"
                    >
                      Book Your Stay
                    </button>
                    <button
                      id="hero-cta-secondary"
                      onClick={() => handlePageChange('gallery')}
                      className="w-full sm:w-auto px-8 py-3.5 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold text-sm tracking-widest uppercase rounded-full hover:bg-white hover:text-primary hover:scale-105 transition-all duration-300 cursor-pointer"
                    >
                      Explore Portfolio
                    </button>
                  </div>

                  {/* Bullet points under buttons */}
                  <div id="hero-bullets-row" className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-200 font-mono font-medium pt-6 justify-center sm:justify-start">
                    <span>✓ Prime Miami Locations</span>
                    <span>✓ Professionally Cleaned</span>
                    <span>✓ Flexible Stays</span>
                    <span>✓ Fast Wi-Fi</span>
                    <span>✓ Secure Booking</span>
                  </div>
                </div>

                {/* Right: Floating Glass Booking Widget */}
                <div className="lg:col-span-5">
                  <div className="bg-white/15 backdrop-blur-md border border-white/20 p-6 rounded-3xl shadow-2xl space-y-5 text-white max-w-md mx-auto">
                    <div className="border-b border-white/10 pb-3 flex items-center justify-between">
                      <h3 className="text-lg font-serif font-bold tracking-wide">Direct Stay Reservation</h3>
                      <span className="text-[11px] uppercase font-mono tracking-widest text-luxury-gold font-bold">Instantly secured</span>
                    </div>

                    <form onSubmit={handleHeroSearch} className="space-y-4">
                      {/* Destination block */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1">Miami Neighborhood</label>
                        <select
                          id="hero-widget-zone"
                          value={heroZone}
                          onChange={(e) => setHeroZone(e.target.value)}
                          className="w-full bg-slate-900/40 border border-white/10 text-white text-sm rounded-xl p-3 focus:outline-none focus:border-brand-accent focus:bg-slate-900/80"
                        >
                          <option className="bg-slate-900 text-white" value="All">All Locations</option>
                          <option className="bg-slate-900 text-white" value="Brickell">Brickell (Financial Hub)</option>
                          <option className="bg-slate-900 text-white" value="South Beach">South Beach (Sunset Shores)</option>
                          <option className="bg-slate-900 text-white" value="Coconut Grove">Coconut Grove (Tropical Village)</option>
                          <option className="bg-slate-900 text-white" value="Edgewater">Edgewater (Biscayne Views)</option>
                        </select>
                      </div>

                      {/* Check-In Check-Out */}
                      <div className="grid grid-cols-2 gap-3 animate-fade-in">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1">Check-in</label>
                          <input
                            type="date"
                            id="hero-widget-checkin"
                            required
                            value={heroCheckIn}
                            onChange={(e) => setHeroCheckIn(e.target.value)}
                            className="w-full bg-slate-900/40 border border-white/10 text-white text-sm font-mono rounded-xl p-3 focus:outline-none focus:border-brand-accent focus:bg-slate-900/80"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1">Check-out</label>
                          <input
                            type="date"
                            id="hero-widget-checkout"
                            required
                            value={heroCheckOut}
                            onChange={(e) => setHeroCheckOut(e.target.value)}
                            className="w-full bg-slate-900/40 border border-white/10 text-white text-sm font-mono rounded-xl p-3 focus:outline-none focus:border-brand-accent focus:bg-slate-900/80"
                          />
                        </div>
                      </div>

                      {/* Guests */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1">Total Guests</label>
                        <select
                          id="hero-widget-guests"
                          value={heroGuests}
                          onChange={(e) => setHeroGuests(Number(e.target.value))}
                          className="w-full bg-slate-900/40 border border-white/10 text-white text-sm rounded-xl p-3 focus:outline-none focus:border-brand-accent focus:bg-slate-900/80"
                        >
                          <option className="bg-slate-900 text-white" value="1">1 Guest</option>
                          <option className="bg-slate-900 text-white" value="2">2 Guests</option>
                          <option className="bg-slate-900 text-white" value="4">4 Guests</option>
                          <option className="bg-slate-900 text-white" value="6">6 Guests</option>
                          <option className="bg-slate-900 text-white" value="8">8 Guests</option>
                        </select>
                      </div>

                      {/* Primary Button */}
                      <button
                        type="submit"
                        id="btn-hero-search-avail"
                        className="w-full py-3.5 bg-brand-accent text-white hover:bg-white hover:text-primary transition-colors text-sm font-bold tracking-widest uppercase rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-black/10 cursor-pointer"
                      >
                        Search Availability
                      </button>
                    </form>
                  </div>
                </div>

              </div>
            </div>

            {/* TRUST STRIP SECTION */}
            <div id="trust-strip-container" className="bg-white border-y border-gray-100 py-8 shadow-sm">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <span className="block text-[10px] text-gray-400 font-mono tracking-widest uppercase text-center mb-6 font-semibold">
                  Delivering direct lodging trust since 2018
                </span>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-4 items-center">
                  {trustStripItems.slice(0, 4).map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div key={idx} id={`trust-item-${idx}`} className="flex items-center gap-3 justify-center text-center sm:text-left">
                        <div className="p-2.5 bg-teal-50 rounded-xl text-brand-accent shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-semibold text-primary/80 font-serif leading-snug">
                          {item.text}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* WHY CHOOSE ABATI SEGMENT */}
            <div id="why-choose-abati-wrapper" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold font-mono flex items-center justify-center gap-1.5 mb-2">
                  <Key className="w-3.5 h-3.5 text-luxury-gold" />
                  Pristine Design Benchmarks
                </span>
                <h2 className="text-3xl md:text-[52px] font-serif font-semibold tracking-tight text-primary leading-tight">
                  Crafting Flawless Luxury Retreats
                </h2>
                <p className="mt-3 text-gray-500 text-sm sm:text-[15px] font-light leading-relaxed">
                  Every apartment chosen for the Abati brand complies with rigorous comfort requirements, soundproof testing, and curated organic styling—delivering consistent five-star wellness.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {whyChooseUsItems.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      id={`why-choose-card-${idx}`}
                      className="group bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-gray-200 transition-all duration-300 space-y-4"
                    >
                      <div className="w-11 h-11 rounded-2xl bg-teal-50/60 text-brand-accent flex items-center justify-center group-hover:bg-brand-accent group-hover:text-white transition-colors duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4 className="text-lg sm:text-[19px] font-serif font-bold text-primary transition-colors group-hover:text-brand-accent">
                        {item.title}
                      </h4>
                      <p className="text-sm text-gray-400 font-light leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* FEATURED APARTMENTS PORTFOLIO PREVIEW */}
            <div id="featured-apartments-preview" className="bg-slate-50 border-t border-gray-100 py-24">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="flex flex-col sm:flex-row items-center justify-between mb-16">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold font-mono flex items-center gap-1.5 mb-2 justify-center sm:justify-start">
                      <Star className="w-3.5 h-3.5 text-luxury-gold" />
                      Featured Suites
                    </span>
                    <h2 className="text-3xl sm:text-[42px] font-serif font-black text-primary tracking-tight leading-tight text-center sm:text-left">
                      Curated Signature Residences
                    </h2>
                  </div>
                  
                  <button
                    id="btn-goto-all-apts"
                    onClick={() => handlePageChange('apartments')}
                    className="mt-4 sm:mt-0 flex items-center gap-1.5 text-sm tracking-widest font-mono font-bold uppercase text-brand-accent hover:text-primary transition-colors cursor-pointer"
                  >
                    View All Suites ({APARTMENTS.length}) <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Displaying 3 apartments */}
                <div id="featured-apts-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {APARTMENTS.slice(0, 3).map((apt) => (
                    <div
                      key={apt.id}
                      id={`featured-card-${apt.id}`}
                      onClick={() => handleBookFeatured(apt.id)}
                      className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full"
                    >
                      <div className="relative aspect-video overflow-hidden bg-slate-100">
                        <img
                          src={apt.images[0]}
                          alt={apt.name}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute top-4 left-4 z-10 px-2.5 py-0.5 bg-black/50 backdrop-blur-md rounded-full text-[10px] font-semibold tracking-widest text-white uppercase font-mono">
                          {apt.zone}
                        </div>
                        <div className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/95 backdrop-blur-md">
                          <span className="text-sm font-mono font-bold text-luxury-gold">★ {apt.rating}</span>
                        </div>
                      </div>

                      <div className="p-5 flex flex-col justify-between flex-grow">
                        <div>
                          <h4 className="text-xl font-serif font-black text-primary group-hover:text-brand-accent transition-colors">
                            {apt.name}
                          </h4>
                          <span className="text-xs text-gray-400 block mb-3">{apt.locationName}</span>
                          <p className="text-sm text-gray-500 font-light leading-relaxed line-clamp-2">
                            {apt.description}
                          </p>

                          <div className="flex gap-4 mt-4 pt-3 border-t border-gray-50 text-xs text-gray-400 font-mono">
                            <span>{apt.bedrooms} Bedrooms</span>
                            <span>{apt.bathrooms} Bathrooms</span>
                            <span>{apt.guests} Guests Max</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-5 pt-3 border-t border-gray-100">
                          <div>
                            <span className="text-[10px] text-gray-400 block uppercase tracking-wider">luxury rate</span>
                            <span className="text-lg font-bold text-primary font-mono">${apt.pricePerNight} <span className="text-[11px] text-gray-400 font-normal">/ night</span></span>
                          </div>
                          <span className="px-3.5 py-2 bg-primary text-white text-xs font-bold uppercase tracking-widest rounded-md hover:bg-brand-accent transition-colors">
                            Reserve
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>

            {/* STUNNING LUXURY AMENITIES SECTION */}
            <div id="luxury-amenities-section" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold font-mono flex items-center justify-center gap-1.5 mb-2">
                  <Star className="w-3.5 h-3.5 text-luxury-gold" />
                  Premium Services In-Room
                </span>
                <h2 className="text-3xl md:text-[52px] font-serif font-semibold tracking-tight text-primary leading-tight">
                  Five-Star Standard Conveniences
                </h2>
                <p className="mt-3 text-gray-500 text-sm sm:text-[15px] font-light">
                  Avoid compromise. Your stay houses everything required for quiet, inspired, and effortless miami coastal memories.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {luxuryAmenities.map((amenity, idx) => {
                  const Icon = amenity.icon;
                  return (
                    <div
                      key={idx}
                      id={`amenity-card-${idx}`}
                      className="p-5 bg-white border border-gray-100 rounded-3xl shadow-sm text-center space-y-3 hover:scale-[1.02] hover:shadow-md transition-all duration-300"
                    >
                      <div className="w-10 h-10 rounded-2xl bg-teal-50/50 text-brand-accent flex items-center justify-center mx-auto">
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <h4 className="text-base font-serif font-bold text-primary">{amenity.title}</h4>
                      <p className="text-xs text-gray-400 leading-relaxed">{amenity.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* MIAMI LIFESTYLE SECTION (EDITORIAL COPY & SPLIT IMAGES) */}
            <div id="miami-lifestyle-section" className="bg-white border-t border-gray-100 py-24">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                  
                  {/* Left Storytelling copy */}
                  <div className="space-y-6">
                    <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold font-mono">
                      Miami Sunshine Lifestyle
                    </span>
                    <h2 className="text-4xl sm:text-[54px] font-serif font-semibold tracking-tight text-primary leading-tight">
                      Savor Miami Like a Seasoned Local
                    </h2>
                    <p className="text-gray-500 font-light leading-relaxed text-base sm:text-lg">
                      To visit Miami is to walk a delicate rope between ultimate cultural stimulation and pure beach side tranquility. Whether you are exploring the museum corridors of Wynwood, enjoying dynamic seafood menus in Brickell, sunset yacht sailing across Biscayne bay, or beach sunbathing in South of Fifth (SoFi), Abati positions you moments from the finest Florida elements.
                    </p>
                    <p className="text-gray-500 font-light leading-relaxed text-base sm:text-lg">
                      Immerse your spirit in tropical botanical shade, turquoise beach pools, and the constant hum of a cosmopolitan city, while knowing you have a quiet, beautifully air-conditioned sanctuary to return to each twilight.
                    </p>

                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-50">
                      <div className="space-y-1">
                        <h4 className="text-base font-serif font-bold text-primary">Coastal Beaches</h4>
                        <p className="text-xs text-gray-400">Pristine white-sand shores minutes away.</p>
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-base font-serif font-bold text-primary">Luxury Dining</h4>
                        <p className="text-xs text-gray-400">Award-winning oceanside seafood spots.</p>
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-base font-serif font-bold text-primary">Art Districts</h4>
                        <p className="text-xs text-gray-400">Museum galleries and cultural halls near Edgewater.</p>
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-base font-serif font-bold text-primary">Yachting & Marinas</h4>
                        <p className="text-xs text-gray-400">Private boat charters pre-booked by our team.</p>
                      </div>
                    </div>
                  </div>

                  {/* Right Immersive imagery layout */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-4">
                      <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-md bg-zinc-100">
                        <img
                          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600"
                          alt="Sunset Palm trees"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="aspect-square rounded-2xl overflow-hidden shadow-md bg-zinc-100">
                        <img
                          src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400"
                          alt="Fine Dining Miami"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>

                    <div className="space-y-4 pt-8">
                      <div className="aspect-square rounded-2xl overflow-hidden shadow-md bg-zinc-100">
                        <img
                          src="https://images.unsplash.com/photo-1535498730771-e735b998cd64?auto=format&fit=crop&q=80&w=500"
                          alt="South Beach Wave"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-md bg-zinc-100">
                        <img
                          src="https://images.unsplash.com/photo-1522083165195-3427502977a1?auto=format&fit=crop&q=80&w=600"
                          alt="Art in Wynwood"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </div>

            {/* GUEST EXPERIENCE TIMELINE */}
            <div id="guest-experience-timeline-container" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold font-mono">
                  Your Seamless Stay Flow
                </span>
                <h2 className="text-3xl md:text-[52px] font-serif font-semibold tracking-tight text-primary leading-tight">
                  Guest Journey Timeline
                </h2>
                <p className="mt-2 text-gray-500 text-sm sm:text-base font-light">
                  From secure direct checkout to professional departures, your stay is guided by absolute class.
                </p>
              </div>

              {/* Timeline Grid */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
                {/* Horizontal connection line for desktops */}
                <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-gray-100 -translate-y-1/2 hidden md:block z-0" />
                
                {[
                  { step: '01', title: 'Reserve Online', desc: 'Secure booking finalized in 7 seconds on click.' },
                  { step: '02', title: 'Concierge Pack', desc: 'Personal check-in guide, codes, and maps sent.' },
                  { step: '03', title: 'Seamless Arrival', desc: 'Pristine deep sanitized rooms awaiting you.' },
                  { step: '04', title: 'Relax & Explore', desc: 'Savour luxury coffee bars, saltwater pools and sea shores.' },
                  { step: '05', title: 'Tailor Depart', desc: 'Enjoy effortless check-outs and flexible baggage storage.' }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white border border-gray-50 rounded-2xl p-6 shadow-sm flex flex-col justify-between space-y-4 relative z-10 hover:shadow-md transition-shadow">
                    <span className="font-serif font-black text-3xl text-luxury-gold/50 block">{item.step}</span>
                    <h4 className="text-base font-serif font-bold text-primary">{item.title}</h4>
                    <p className="text-xs text-gray-400 font-light leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* GUEST TESTIMONIAL SLIDER CAROUSEL (AUTOMATED WITH MANUAL CONTROLS) */}
            <div id="customer-reviews-carousel" className="relative bg-slate-950 py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border-t border-slate-800 text-white text-center overflow-hidden">
              <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none">
                <div className="w-[600px] h-[600px] bg-brand-accent/20 rounded-full blur-[100px]" />
              </div>

              <div className="max-w-4xl mx-auto space-y-12 relative z-10">
                <div className="text-center space-y-2">
                  <span className="text-[11px] uppercase tracking-widest text-luxury-gold font-bold font-mono px-3 py-1 bg-white/5 rounded-full">
                    GUEST REVERSIBILITY
                  </span>
                  <h2 className="text-4xl sm:text-[52px] font-serif font-semibold text-white tracking-tight">
                    Trusted By Creative Minds & Families
                  </h2>
                </div>

                {/* Main sliding viewer frame */}
                <div className="relative min-h-[300px] flex items-center justify-center max-w-2xl mx-auto px-4">
                  
                  {/* Manual Arrow Left */}
                  <button
                    id="btn-prev-testimonial"
                    onClick={() => setActiveTestimonialTab((prev) => (prev - 1 + 3) % 3)}
                    className="absolute left-0 p-3 bg-white/5 hover:bg-white/15 border border-white/5 hover:border-white/10 text-white rounded-full transition-all cursor-pointer z-20"
                  >
                    <ChevronLeft className="w-5 h-5 text-luxury-gold" />
                  </button>

                  {/* Active sliding Glass card */}
                  {[
                    {
                      name: 'Alexandra Sterling',
                      role: 'Vacation',
                      city: 'London, UK',
                      comment: 'An absolute masterpiece of a stay. The Elysian Penthouse is even more breathtaking in person—the skyline views of Miami took our breath away every single evening. The bespoke concierge services by Abati made us feel completely catered to.',
                      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
                    },
                    {
                      name: 'Julian Vane',
                      role: 'Business',
                      city: 'San Francisco, CA',
                      comment: 'Finding digital nomad ready options that adhere to high design standards is extremely rare. Over my 30-day stay at the Azure Loft, the ultra-fast Wi-Fi, the ergonomic workstation setup, and being just yards away from the South of Fifth ocean path made it an unparalleled experience.',
                      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
                    },
                    {
                      name: 'The Markham Family',
                      role: 'Family',
                      city: 'Boston, MA',
                      comment: 'Casa Solana felt like our own private paradise in Miami. Having our own clean, secure yard with a saltwater pool was a marvel for the kids, while the chef-level kitchen made breakfasts unforgettable. Abati handles hospitality with incredible attention to detail.',
                      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150'
                    }
                  ].map((rev, idx) => {
                    const isActive = activeTestimonialTab === idx;
                    return (
                      <div
                        key={idx}
                        id={`testimonial-slide-${idx}`}
                        className={`absolute inset-x-0 mx-auto transition-all duration-700 ease-in-out transform ${
                          isActive
                            ? 'opacity-100 translate-x-0 scale-100 z-10'
                            : 'opacity-0 translate-x-12 scale-95 pointer-events-none z-0'
                        }`}
                      >
                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 sm:p-10 rounded-3xl space-y-6 text-left shadow-2xl relative">
                          <span className="absolute top-5 right-6 px-3 py-1 bg-brand-accent/25 border border-brand-accent/20 rounded-full text-[10px] font-mono font-bold tracking-widest text-brand-accent uppercase">
                            Stay type: {rev.role}
                          </span>
                          
                          <p className="text-base sm:text-lg text-gray-200 font-light italic leading-relaxed pt-2">
                            "{rev.comment}"
                          </p>

                          <div className="flex items-center gap-3 pt-6 border-t border-white/5">
                            <img
                              src={rev.avatar}
                              alt={rev.name}
                              className="w-12 h-12 rounded-full object-cover border border-white/10 shrink-0"
                            />
                            <div>
                              <span className="block text-base font-bold text-white">{rev.name}</span>
                              <span className="block text-xs text-gray-400 font-mono uppercase mt-0.5">{rev.city}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Manual Arrow Right */}
                  <button
                    id="btn-next-testimonial"
                    onClick={() => setActiveTestimonialTab((prev) => (prev + 1) % 3)}
                    className="absolute right-0 p-3 bg-white/5 hover:bg-white/15 border border-white/5 hover:border-white/10 text-white rounded-full transition-all cursor-pointer z-20"
                  >
                    <ChevronRight className="w-5 h-5 text-luxury-gold" />
                  </button>

                </div>

                {/* Navigation Indicator Dots */}
                <div className="flex justify-center gap-2 pt-4">
                  {[0, 1, 2].map((idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveTestimonialTab(idx)}
                      className={`h-1.5 transition-all rounded-full ${
                        activeTestimonialTab === idx ? 'bg-luxury-gold w-6' : 'bg-white/20 w-2'
                      }`}
                    />
                  ))}
                </div>

              </div>
            </div>

          </div>
        )}

        {/* FREQUENTLY ASKED QUESTIONS PREVIEW SECTION (ACCORDION DECOUPLED FROM MANUAL FAQS STATE) */}
        {activePage !== 'contact' && activePage !== 'faq' && (
          <div id="faq-preview-section" className="bg-white border-t border-gray-100 py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold font-mono flex items-center justify-center gap-1.5 mb-2">
                <HelpCircle className="w-3.5 h-3.5 text-luxury-gold animate-bounce" />
                Frequently Asked Questions
              </span>
              <h2 className="text-3xl sm:text-[40px] font-serif font-black tracking-tight text-primary">
                Guest Advisory Preview Accordion
              </h2>
              <p className="mt-2 text-gray-400 text-sm sm:text-[15px] font-light">
                Click any inquiry to expand and review detailed protocols regarding parking, Wi-Fi speed, long term stays, and support.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  question: 'How do I book?',
                  answer: 'Direct stay booking can be securely finalized on our website in seconds. Simply navigate to our Apartments Portfolio, enter your desired check-in/out dates, specify your guests, and tap "Book Your Stay" to submit your request instantly to our VIP Concierge Desk.'
                },
                {
                  question: 'What is included?',
                  answer: 'Every Abati residence includes white-glove resort preparation, custom check-in amenities, fine artisanal coffee blends, state-of-the-art climate control, dual smart keyless entry, premium smart TV systems, private balconies, and dedicated high-speed fiber internet.'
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
              ].map((faq, fIdx) => {
                const isOpen = homeFaqIdx === fIdx;
                return (
                  <div
                    key={fIdx}
                    id={`home-faq-item-${fIdx}`}
                    className="bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-sm transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => setHomeFaqIdx(isOpen ? null : fIdx)}
                      className="w-full flex items-center justify-between p-5 text-left font-serif font-semibold text-primary transition-colors hover:text-brand-accent cursor-pointer text-base sm:text-[17px]"
                    >
                      <span>{faq.question}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-brand-accent shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
                      )}
                    </button>
                    <div
                      className={`transition-all duration-300 ease-in-out overflow-hidden ${
                        isOpen ? 'max-h-40 border-t border-gray-50 p-5 bg-slate-50/50' : 'max-h-0'
                      }`}
                    >
                      <p className="text-sm sm:text-[15px] text-gray-500 font-light leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* FULL-WIDTH CONVERSION PATHWAY: CALL TO ACTION BANNER */}
        {activePage !== 'contact' && (
          <div id="pre-footer-call-to-action-banner" className="relative w-full py-24 bg-slate-900 overflow-hidden text-center text-white">
            <div className="absolute inset-0 select-none z-0">
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1920"
                alt="Palm trees coastal sunrise escape"
                className="w-full h-full object-cover opacity-45 filter brightness-90"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/75" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
              <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold font-mono block">
                Exclusive Direct Booking Benefits
              </span>
              <h2 className="text-4xl sm:text-[54px] font-serif font-black tracking-tight text-white leading-tight">
                Ready for Your Miami Escape?
              </h2>
              <p className="text-sm sm:text-base text-gray-200 max-w-lg mx-auto leading-relaxed font-light">
                Book direct with Abati to guarantee the lowest nightly rate, custom flexible checkout options, and prioritized high-floor ocean views pre-arranged for you.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-center pt-2">
                <button
                  type="button"
                  onClick={() => handlePageChange('apartments')}
                  className="w-full sm:w-auto px-8 py-3.5 bg-brand-accent text-white hover:bg-white hover:text-primary transition-all duration-300 rounded-full font-mono font-bold text-sm tracking-widest uppercase shadow-lg shadow-black/30 cursor-pointer"
                >
                  Book Your Stay
                </button>
                <button
                  type="button"
                  onClick={() => handlePageChange('contact')}
                  className="w-full sm:w-auto px-8 py-3.5 bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-primary transition-all duration-300 rounded-full font-mono font-bold text-sm tracking-widest uppercase cursor-pointer"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        )}

        {activePage === 'apartments' && (
          <ApartmentsTab
            selectedApartmentId={selectedApartmentId}
            onClearSelectedApartment={() => setSelectedApartmentId(undefined)}
            onBookingSuccess={handleBookingSuccess}
            initialDates={prefilledDates}
          />
        )}

        {activePage === 'gallery' && <GalleryView />}

        {activePage === 'about' && <AboutView />}

        {activePage === 'faq' && <FaqSection onContactClick={() => handlePageChange('contact')} />}

        {activePage === 'contact' && <ContactView />}

        {(activePage === 'privacy' || activePage === 'terms' || activePage === 'cookies' || activePage === 'accessibility') && (
          <PrivacyTerms type={activePage as any} onGoBack={() => handlePageChange('home')} />
        )}

        {activePage === 'notfound' && (
          <NotFoundView onNavigate={handlePageChange} />
        )}
      </main>

      {/* GLOBAL FOOTER */}
      <footer id="footer-brand-section" className="bg-slate-950 text-white border-t border-white/5 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-12 text-gray-400 text-sm">
          
          {/* Logo Brand Info Panel */}
          <div className="md:col-span-4 space-y-5">
            <div className="flex items-center gap-1 cursor-pointer" onClick={() => handlePageChange('home')}>
              <span className="text-2xl font-serif tracking-widest font-bold text-white hover:text-luxury-gold transition-colors">ABATI</span>
              <span className="w-1.5 h-1.5 bg-brand-accent rounded-full self-end mb-1"></span>
            </div>
            <p className="text-xs max-w-sm leading-relaxed font-light text-gray-400">
              Designing refined, designer coastal residences across Miami's elite residential districts—including Brickell, Coconut Grove, South Beach, and Edgewater.
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[10px] font-mono tracking-widest text-luxury-gold uppercase">
                ✓ Elite Hospitality Standard
              </span>
            </div>
          </div>

          {/* Column 1: Company */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-sm font-mono font-black uppercase tracking-widest text-white border-b border-white/5 pb-2">
              Company
            </h4>
            <div className="flex flex-col gap-2.5 text-sm">
              <button onClick={() => handlePageChange('home')} className="hover:text-white transition-colors text-left font-mono">Home</button>
              <button onClick={() => handlePageChange('apartments')} className="hover:text-white transition-colors text-left font-mono">Apartments</button>
              <button onClick={() => handlePageChange('gallery')} className="hover:text-white transition-colors text-left font-mono">Gallery</button>
              <button onClick={() => handlePageChange('about')} className="hover:text-white transition-colors text-left font-mono">About</button>
              <button onClick={() => handlePageChange('faq')} className="hover:text-white transition-colors text-left font-mono">FAQ</button>
              <button onClick={() => handlePageChange('contact')} className="hover:text-white transition-colors text-left font-mono">Contact</button>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-sm font-mono font-black uppercase tracking-widest text-white border-b border-white/5 pb-2">
              Explore
            </h4>
            <div className="flex flex-col gap-2.5 text-sm">
              <button onClick={() => handlePageChange('apartments')} className="hover:text-white transition-colors text-left font-mono">Luxury Apartments</button>
              <button onClick={() => handlePageChange('apartments')} className="hover:text-white transition-colors text-left font-mono">Long-Term Stay</button>
              <button onClick={() => handlePageChange('contact')} className="hover:text-white transition-colors text-left font-mono">Business Travel</button>
              <button onClick={() => handlePageChange('apartments')} className="hover:text-white transition-colors text-left font-mono">Family Vacation</button>
              <button onClick={() => handlePageChange('about')} className="hover:text-white transition-colors text-left font-mono">Miami Guide</button>
            </div>
          </div>

          {/* Column 3: Contact */}
          <div className="md:col-span-2 space-y-4 font-mono text-sm">
            <h4 className="text-sm font-mono font-black uppercase tracking-widest text-white border-b border-white/5 pb-2">
              Contact
            </h4>
            <div className="space-y-3 font-light text-gray-400">
              <p className="leading-relaxed text-sm">
                145 NE 25th St<br />
                Miami, FL 33137<br />
                United States
              </p>
              <p className="pt-1.5">
                <span className="text-white block font-bold text-xs uppercase">Phone:</span>
                <a href="tel:+17868827001" className="hover:text-white transition-colors text-sm">+1 786-882-7001</a>
              </p>
              <p>
                <span className="text-white block font-bold text-xs uppercase">Email:</span>
                <a href="mailto:stay@abati.com" className="hover:text-white transition-colors text-sm">stay@abati.com</a>
              </p>
            </div>
          </div>

          {/* Column 4: Follow Us */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-sm font-mono font-black uppercase tracking-widest text-white border-b border-white/5 pb-2">
              Follow Us
            </h4>
            <div className="flex flex-col gap-2.5 text-sm">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors font-mono">Instagram</a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors font-mono">Facebook</a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors font-mono">X</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors font-mono">LinkedIn</a>
              <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors font-mono">Pinterest</a>
            </div>
          </div>

        </div>

        {/* Bottom Footer Credits & Legal */}
        <div className="border-t border-white/5 bg-slate-950 py-8 text-xs text-gray-500 font-mono">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left space-y-1">
              <span className="block text-gray-400 font-bold tracking-wider text-xs">Copyright © {new Date().getFullYear()} Abati Lodges Inc.</span>
              <span className="block text-xs text-gray-600 font-light font-sans italic">Custom Direct Stay Reservation Channels. Made with care in Miami.</span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 text-gray-500">
              <button onClick={() => handlePageChange('privacy')} className="hover:text-white transition-all underline">Privacy Policy</button>
              <span>|</span>
              <button onClick={() => handlePageChange('terms')} className="hover:text-white transition-all underline">Terms & Conditions</button>
              <span>|</span>
              <button onClick={() => handlePageChange('cookies')} className="hover:text-white transition-all underline">Cookies</button>
              <span>|</span>
              <button onClick={() => handlePageChange('accessibility')} className="hover:text-white transition-all underline">Accessibility Statement</button>
            </div>
          </div>
        </div>
      </footer>

      {/* GENERAL INDIRECT RESERVATION MODAL (Book Your Stay) */}
      {isGeneralBookingOpen && (
        <div id="general-booking-modal" className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md">
          <div className="relative bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between border-b pb-3 border-gray-100">
              <h3 className="text-lg font-serif font-semibold text-primary">Direct Suite Booking Inquiry</h3>
              <button
                onClick={() => setIsGeneralBookingOpen(false)}
                className="p-1 text-gray-400 hover:text-primary transition-colors"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleGeneralBookingSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Select Property</label>
                <select
                  id="general-select-apartment"
                  value={generalSelectedAptId}
                  onChange={(e) => setGeneralSelectedAptId(e.target.value)}
                  className="w-full text-sm bg-slate-50 border border-gray-200 rounded-lg p-2.5 focus:bg-white focus:outline-none"
                >
                  {APARTMENTS.map(apt => (
                    <option key={apt.id} value={apt.id}>
                      {apt.name} (${apt.pricePerNight}/night - {apt.zone})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Check-in</label>
                  <input
                    type="date"
                    required
                    value={generalCheckIn}
                    onChange={(e) => setGeneralCheckIn(e.target.value)}
                    className="w-full text-sm font-mono bg-slate-50 border border-gray-200 rounded-lg p-2.5 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Check-out</label>
                  <input
                    type="date"
                    required
                    value={generalCheckOut}
                    onChange={(e) => setGeneralCheckOut(e.target.value)}
                    className="w-full text-sm font-mono bg-slate-50 border border-gray-200 rounded-lg p-2.5 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Guest Occupancy</label>
                <select
                  id="general-booking-guests-count"
                  value={generalGuests}
                  onChange={(e) => setGeneralGuests(Number(e.target.value))}
                  className="w-full text-sm bg-slate-50 border border-gray-200 rounded-lg p-2.5 focus:bg-white focus:outline-none"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="6">6 Guests</option>
                  <option value="8">8 Guests (Casa Solana Villa only)</option>
                </select>
              </div>

              <div className="pt-2 border-t border-gray-100 space-y-3">
                <input
                  type="text"
                  placeholder="Full Legal Name"
                  required
                  value={generalName}
                  onChange={(e) => setGeneralName(e.target.value)}
                  className="w-full text-sm bg-slate-50 border border-gray-200 rounded-lg p-2.5 focus:bg-white focus:outline-none"
                />
                
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  value={generalEmail}
                  onChange={(e) => setGeneralEmail(e.target.value)}
                  className="w-full text-sm bg-slate-50 border border-gray-200 rounded-lg p-2.5 focus:bg-white focus:outline-none"
                />

                <input
                  type="tel"
                  placeholder="Secure Contact Phone Number"
                  required
                  value={generalPhone}
                  onChange={(e) => setGeneralPhone(e.target.value)}
                  className="w-full text-sm bg-slate-50 border border-gray-200 rounded-lg p-2.5 focus:bg-white focus:outline-none"
                />

                <textarea
                  placeholder="Additional specialized requests (airport shuttle, marina tickets, child safety gates)"
                  rows={2}
                  value={generalSpecial}
                  onChange={(e) => setGeneralSpecial(e.target.value)}
                  className="w-full text-sm bg-slate-50 border border-gray-200 rounded-lg p-2.5 focus:bg-white focus:outline-none resize-none"
                />
              </div>

              {generalError && (
                <div className="text-sm text-red-600 font-mono bg-red-50 border border-red-100 p-2 rounded-lg">
                  {generalError}
                </div>
              )}

              <button
                type="submit"
                disabled={generalBookingInFlight}
                className="w-full py-3 bg-primary text-sm polite-submit text-white font-bold tracking-widest uppercase rounded-full hover:bg-brand-accent transition-colors flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
              >
                {generalBookingInFlight ? 'Connecting payment gates...' : 'Lock In Direct Stay'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* GLOBAL HIGH-FIDELITY BOOKING SUCCESS RECEIPTS MODAL */}
      {activeReceipt && (
        <div
          id="booking-receipt-voucher-modal"
          className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-zinc-950/85 backdrop-blur-md text-slate-800"
        >
          <div className="relative bg-white w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-10 text-center space-y-6">
            
            {/* Success Check circle */}
            <div className="w-16 h-16 rounded-full bg-teal-50 text-brand-accent flex items-center justify-center mx-auto shadow-sm">
              <Check className="w-8 h-8 text-brand-accent" />
            </div>

            {/* Header titles */}
            <div>
              <span className="text-[11px] uppercase tracking-widest font-mono text-luxury-gold font-bold">ABATI RESERVATION CONFIRMED</span>
              <h3 className="text-2xl sm:text-3.5xl font-serif font-black text-primary match-headings">Your Miami Stay is Secured</h3>
              <p className="text-sm text-gray-500 font-light mt-1">Transaction verified via secure Direct Channel. Enjoy pristine hospitality.</p>
            </div>

            {/* Stylized Paper Receipt invoice */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 text-left space-y-4 font-mono text-sm text-gray-600">
              <div className="flex justify-between font-bold border-b pb-2 border-slate-200 text-primary">
                <span>Voucher ID</span>
                <span className="font-sans text-xs font-bold tracking-widest text-brand-accent">{activeReceipt.id}</span>
              </div>

              <div className="space-y-1.5 pb-2 border-b border-gray-100">
                <div className="flex justify-between">
                  <span>Elite Residence:</span>
                  <span className="font-sans font-bold text-primary">{activeReceipt.apartment.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Location District:</span>
                  <span className="font-sans font-medium">{activeReceipt.apartment.locationName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Occupancy:</span>
                  <span className="text-primary">{activeReceipt.guests} Guests</span>
                </div>
              </div>

              <div className="space-y-1.5 pb-2 border-b border-gray-100">
                <div className="flex justify-between">
                  <span>Arrival Date:</span>
                  <span>{activeReceipt.checkIn}</span>
                </div>
                <div className="flex justify-between">
                  <span>Departure Date:</span>
                  <span>{activeReceipt.checkOut}</span>
                </div>
                <div className="flex justify-between">
                  <span>Nights booked:</span>
                  <span>{activeReceipt.nights} Nights</span>
                </div>
              </div>

              <div className="space-y-1 pt-1 font-bold text-primary text-base flex justify-between">
                <span>Direct Secured Total:</span>
                <span>${activeReceipt.total} USD</span>
              </div>
            </div>

            {/* Security checklist badge */}
            <div className="flex items-center gap-3 bg-teal-500/5 p-4 rounded-xl text-left border border-teal-500/10">
              <ShieldCheck className="w-5 h-5 text-brand-accent shrink-0" />
              <div>
                <h5 className="text-xs font-bold text-primary uppercase">Elite Sanitization and Codes Guard</h5>
                <p className="text-xs text-gray-500 font-light mt-0.5 leading-relaxed">
                  Your dedicated white-glove host will email your door codes and visual manuals 48 hours preceding check-in.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                id="btn-print-voucher"
                onClick={() => window.print()}
                className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold tracking-wider uppercase rounded-full transition-colors font-mono cursor-pointer"
              >
                Print Voucher Pack
              </button>
              <button
                id="btn-close-voucher"
                onClick={() => setActiveReceipt(null)}
                className="w-full py-2.5 bg-primary hover:bg-brand-accent text-white text-sm font-bold tracking-wider uppercase rounded-full transition-all cursor-pointer"
              >
                Assemble New Voyage
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
