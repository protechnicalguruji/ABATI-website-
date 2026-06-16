/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent, MouseEvent, useEffect } from 'react';
import {
  Heart, Wifi, Car, SlidersHorizontal, Users, Bed, Bath,
  CheckCircle2, ArrowLeft, Check, Calendar, Mail, Phone,
  MapPin, Maximize2, ChevronLeft, ChevronRight, Sparkles, X,
  Sun, Utensils, ShoppingBag, Palette, Trees, Music, Plane, Briefcase,
  Layers, School, Coffee, Dumbbell, ShieldCheck, HelpCircle, ArrowRight
} from 'lucide-react';
import { Apartment, BookingInquiry } from '../types';
import { APARTMENTS } from '../data';

interface ApartmentsTabProps {
  selectedApartmentId?: string;
  onClearSelectedApartment?: () => void;
  onBookingSuccess: (receipt: BookingInquiry & { id: string; total: number; nights: number; apartment: Apartment }) => void;
  initialDates?: { checkIn: string; checkOut: string; guests: number };
}

export default function ApartmentsTab({
  selectedApartmentId,
  onClearSelectedApartment,
  onBookingSuccess,
  initialDates
}: ApartmentsTabProps) {
  // Wishlist state
  const [favorites, setFavorites] = useState<string[]>(['elysian-penthouse']);

  // Filter States
  const [filterCheckIn, setFilterCheckIn] = useState<string>(initialDates?.checkIn || '');
  const [filterCheckOut, setFilterCheckOut] = useState<string>(initialDates?.checkOut || '');
  const [filterGuests, setFilterGuests] = useState<number>(initialDates?.guests || 2);
  const [filterBedrooms, setFilterBedrooms] = useState<number>(0); // 0 means any
  const [filterBathrooms, setFilterBathrooms] = useState<number>(0); // 0 means any
  const [filterPrice, setFilterPrice] = useState<number>(600);
  const [filterType, setFilterType] = useState<string>('All'); // All, Penthouse, Villa, Loft, Suite
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  // Selected apartment detail state
  const [activeApartment, setActiveApartment] = useState<Apartment | null>(null);

  // Active image index inside Gallery Carousel
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);

  // Booking Form fields
  const [checkIn, setCheckIn] = useState<string>(initialDates?.checkIn || '');
  const [checkOut, setCheckOut] = useState<string>(initialDates?.checkOut || '');
  const [guests, setGuests] = useState<number>(initialDates?.guests || 2);
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [special, setSpecial] = useState<string>('');

  // Form Validation & Booking details
  const [error, setError] = useState<string>('');
  const [bookingInFlight, setBookingInFlight] = useState<boolean>(false);

  // Synchronise with parent page selection
  useEffect(() => {
    if (selectedApartmentId) {
      const matched = APARTMENTS.find(a => a.id === selectedApartmentId);
      if (matched) {
        setActiveApartment(matched);
        setCheckIn(initialDates?.checkIn || '');
        setCheckOut(initialDates?.checkOut || '');
        setGuests(initialDates?.guests || 2);
        setCurrentImageIndex(0);
        setError('');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, [selectedApartmentId]);

  // Wishlist toggle
  const toggleFavorite = (id: string, e: MouseEvent) => {
    e.stopPropagation();
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  // Filter handlers
  const handleAmenityFilterToggle = (amenity: string) => {
    if (selectedAmenities.includes(amenity)) {
      setSelectedAmenities(selectedAmenities.filter(item => item !== amenity));
    } else {
      setSelectedAmenities([...selectedAmenities, amenity]);
    }
  };

  const handleResetFilters = () => {
    setFilterCheckIn('');
    setFilterCheckOut('');
    setFilterGuests(2);
    setFilterBedrooms(0);
    setFilterBathrooms(0);
    setFilterPrice(600);
    setFilterType('All');
    setSelectedAmenities([]);
  };

  // Calculations
  const calculateFees = (price: number) => {
    if (!checkIn || !checkOut) {
      return { nights: 0, subtotal: 0, cleaning: 150, tax: 0, serviceFee: 50, total: 0 };
    }
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);
    const timeDiff = d2.getTime() - d1.getTime();
    const nights = Math.max(1, Math.ceil(timeDiff / (1000 * 3600 * 24)));
    const subtotal = price * nights;
    const cleaning = 150;
    const serviceFee = 50; // Premium brand concierge fee
    const tax = Math.round((subtotal + cleaning + serviceFee) * 0.13 * 100) / 100;
    const total = Math.round((subtotal + cleaning + serviceFee + tax) * 100) / 100;
    return { nights, subtotal, cleaning, tax, serviceFee, total };
  };

  const currentFees = activeApartment ? calculateFees(activeApartment.pricePerNight) : { nights: 0, subtotal: 0, cleaning: 150, tax: 0, serviceFee: 50, total: 0 };

  const handleOpenDetail = (apt: Apartment) => {
    setActiveApartment(apt);
    setCheckIn(filterCheckIn);
    setCheckOut(filterCheckOut);
    setGuests(filterGuests);
    setCurrentImageIndex(0);
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseDetail = () => {
    setActiveApartment(null);
    if (onClearSelectedApartment) onClearSelectedApartment();
    setError('');
  };

  const handleNextImage = () => {
    if (!activeApartment) return;
    setCurrentImageIndex((prev) => (prev + 1) % activeApartment.images.length);
  };

  const handlePrevImage = () => {
    if (!activeApartment) return;
    setCurrentImageIndex((prev) => (prev - 1 + activeApartment.images.length) % activeApartment.images.length);
  };

  const handleProcessBooking = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!checkIn || !checkOut) {
      setError('Please provide check-in and check-out dates.');
      return;
    }
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);
    if (d2 <= d1) {
      setError('Departure date must be after check-in date.');
      return;
    }
    if (!name.trim()) {
      setError('Full legal name is required.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('A valid email address is required.');
      return;
    }
    if (!phone.trim()) {
      setError('Contact phone number is required.');
      return;
    }

    setBookingInFlight(true);

    setTimeout(() => {
      setBookingInFlight(false);
      const uuid = 'AB-' + new Date().getFullYear() + '-' + Math.floor(100000 + Math.random() * 900000);

      onBookingSuccess({
        id: uuid,
        apartmentId: activeApartment?.id,
        apartmentName: activeApartment?.name,
        checkIn,
        checkOut,
        guests,
        fullName: name,
        email,
        phone,
        specialRequests: special,
        total: currentFees.total,
        nights: currentFees.nights,
        apartment: activeApartment!
      });

      // Clear states
      setName('');
      setEmail('');
      setPhone('');
      setSpecial('');
      setActiveApartment(null);
      if (onClearSelectedApartment) onClearSelectedApartment();
    }, 1500);
  };

  // Filtered dataset
  const filteredApartments = APARTMENTS.filter(apt => {
    const matchesPrice = apt.pricePerNight <= filterPrice;
    const matchesBed = filterBedrooms === 0 || apt.bedrooms >= filterBedrooms;
    const matchesBath = filterBathrooms === 0 || apt.bathrooms >= filterBathrooms;
    const matchesType = filterType === 'All' || apt.type === filterType;
    const matchesGuests = apt.guests >= filterGuests;

    const matchesAmenities = selectedAmenities.every(amenity => {
      return apt.amenities.some(item => item.toLowerCase().includes(amenity.toLowerCase()));
    });

    return matchesPrice && matchesBed && matchesBath && matchesType && matchesGuests && matchesAmenities;
  });

  // Unique list of attractions for attractions grid
  const attractions = [
    { name: 'Pristine Beaches', type: 'Beaches', desc: 'White-sand shores and transparent water just moments away.', icon: Sun },
    { name: 'Michelin Star Dining', type: 'Restaurants', desc: 'Award-winning seafood places and rooftop outdoor lounges.', icon: Utensils },
    { name: 'Design District Shopping', type: 'Shopping', desc: 'Elite high-fashion flagship boutiques and design houses.', icon: ShoppingBag },
    { name: 'Wynwood Art Walls', type: 'Museums', desc: 'Renowned street museums, galleries, and contemporary collections.', icon: Palette },
    { name: 'Tropical Conservation Parks', type: 'Parks', desc: 'Scenic palm walkways, tennis grounds, and quiet yacht harbors.', icon: Trees },
    { name: 'Ocean Drive Nightlife', type: 'Nightlife', desc: 'Sophisticated tropical lounges, live bands, and luxury beach clubs.', icon: Music },
    { name: 'Miami International Airport', type: 'Airport', desc: 'Efficient, seamless 15-minute highway clearance for departures.', icon: Plane },
    { name: 'Brickell Financial Hub', type: 'Business District', desc: 'Miami’s sky-high core filled with corporate hubs and workspaces.', icon: Briefcase }
  ];

  // Calendar logic (June 2026: 30 days, 1st is a Monday)
  const calendarDays = Array.from({ length: 30 }, (_, i) => i + 1);
  const disabledDates = [4, 5, 6, 12, 13, 19, 20, 25]; // Locked/Booked by others

  const handleCalendarClick = (dayNum: number) => {
    if (disabledDates.includes(dayNum)) return;

    const checkInDateStr = `2026-06-${dayNum.toString().padStart(2, '0')}`;
    if (!checkIn || (checkIn && checkOut)) {
      setCheckIn(checkInDateStr);
      setCheckOut('');
    } else {
      const checkInDay = new Date(checkIn).getDate();
      if (dayNum > checkInDay) {
        setCheckOut(`2026-06-${dayNum.toString().padStart(2, '0')}`);
      } else {
        setCheckIn(checkInDateStr);
        setCheckOut('');
      }
    }
  };

  const isDaySelected = (dayNum: number) => {
    if (!checkIn) return false;
    const dStr = `2026-06-${dayNum.toString().padStart(2, '0')}`;
    if (checkIn === dStr) return true;
    if (checkOut === dStr) return true;

    if (checkIn && checkOut) {
      const dVal = new Date(dStr).getTime();
      const inVal = new Date(checkIn).getTime();
      const outVal = new Date(checkOut).getTime();
      return dVal > inVal && dVal < outVal;
    }
    return false;
  };

  return (
    <div id="apartments-portfolio-page" className="w-full relative">
      
      {/* SECTION 1: APARTMENTS PORTFOLIO (NO SELECTED RESIDENCE) */}
      {!activeApartment ? (
        <div className="space-y-12 pb-24">
          
          {/* HERO */}
          <div className="relative h-[45vh] bg-slate-900 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0">
              <img
                src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=1920"
                alt="Pristine Miami pool stays"
                className="w-full h-full object-cover opacity-50 filter brightness-90"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-soft to-black/30" />
            </div>

            <div className="relative z-10 text-center text-white px-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-semibold tracking-widest text-luxury-gold uppercase font-mono mb-4">
                <Sparkles className="w-3 h-3 text-luxury-gold" />
                Marriott & Airbnb Luxe Standards
              </span>
              <h1 className="text-3xl sm:text-5xl font-serif font-black tracking-tight">
                Find Your Perfect Miami Stay
              </h1>
              <p className="mt-3 text-sm sm:text-lg text-gray-200 font-light max-w-xl mx-auto">
                Explore a premium portfolio of hand-picked, fully furnished apartments configured for flexible stays, absolute comfort, and five-star hospitality.
              </p>
            </div>
          </div>

          {/* SEARCH & FILTERS PANEL (STICKY ON DESKTOP) */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div id="apartments-filter-bar" className="bg-white border border-gray-150 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-4 border-b border-gray-150">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-brand-accent" />
                  <h3 className="text-sm font-semibold uppercase tracking-widest text-primary font-mono">Refine Your Residences</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['All', 'Penthouse', 'Villa', 'Loft', 'Suite'].map((t) => (
                    <button
                      key={t}
                      onClick={() => setFilterType(t)}
                      className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all ${
                        filterType === t
                          ? 'bg-primary text-white font-medium shadow-sm'
                          : 'bg-zinc-50 border border-gray-150 text-gray-600 hover:bg-slate-100'
                      }`}
                    >
                      {t}s
                    </button>
                  ))}
                </div>
              </div>

              {/* Advanced Controls Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Datepickers */}
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-gray-400 mb-1">Check-In</label>
                    <input
                      type="date"
                      value={filterCheckIn}
                      onChange={(e) => setFilterCheckIn(e.target.value)}
                      className="w-full text-xs font-mono bg-zinc-50 border border-gray-200 rounded-lg p-3 focus:bg-white focus:border-brand-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-gray-400 mb-1">Check-Out</label>
                    <input
                      type="date"
                      value={filterCheckOut}
                      onChange={(e) => setFilterCheckOut(e.target.value)}
                      className="w-full text-xs font-mono bg-zinc-50 border border-gray-200 rounded-lg p-3 focus:bg-white focus:border-brand-accent focus:outline-none"
                    />
                  </div>
                </div>

                {/* Guests & Beds */}
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-gray-400 mb-1">Guests</label>
                    <select
                      value={filterGuests}
                      onChange={(e) => setFilterGuests(Number(e.target.value))}
                      className="w-full text-xs bg-zinc-50 border border-gray-200 rounded-lg p-3 focus:bg-white focus:border-brand-accent focus:outline-none"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="6">6 Guests</option>
                      <option value="8">8 Max</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-gray-400 mb-1">Bedrooms</label>
                    <select
                      value={filterBedrooms}
                      onChange={(e) => setFilterBedrooms(Number(e.target.value))}
                      className="w-full text-xs bg-zinc-50 border border-gray-200 rounded-lg p-3 focus:bg-white focus:border-brand-accent focus:outline-none"
                    >
                      <option value="0">Any Size</option>
                      <option value="2">2+ Beds</option>
                      <option value="3">3+ Beds</option>
                      <option value="4">4+ Beds</option>
                    </select>
                  </div>
                </div>

                {/* Price slide and Bathrooms */}
                <div>
                  <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-gray-400 mb-1">Bathrooms</label>
                  <select
                    value={filterBathrooms}
                    onChange={(e) => setFilterBathrooms(Number(e.target.value))}
                    className="w-full text-xs bg-zinc-50 border border-gray-200 rounded-lg p-3 focus:bg-white focus:border-brand-accent focus:outline-none mb-1"
                  >
                    <option value="0">Any Baths</option>
                    <option value="2">2+ Baths</option>
                    <option value="3">3+ Baths</option>
                    <option value="4">4+ Baths</option>
                  </select>
                </div>

                {/* Price Slider */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-gray-400">Max Budget</label>
                    <span className="text-xs font-mono font-bold text-primary">${filterPrice}/night</span>
                  </div>
                  <input
                    type="range"
                    min="250"
                    max="600"
                    step="10"
                    value={filterPrice}
                    onChange={(e) => setFilterPrice(Number(e.target.value))}
                    className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-brand-accent mt-3"
                  />
                  <div className="flex justify-between text-[9px] text-gray-400 font-mono mt-1">
                    <span>$250/night</span>
                    <span>$600/night</span>
                  </div>
                </div>

              </div>

              {/* Amenities checklist row */}
              <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-gray-400">Features Checklist</span>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1">
                    {['Pool', 'Workspace', 'Kitchen', 'Wi-Fi', 'Parking', 'Gym'].map((amenity) => {
                      const isChecked = selectedAmenities.includes(amenity);
                      return (
                        <label key={amenity} className="inline-flex items-center gap-1.5 cursor-pointer text-xs text-gray-600 select-none">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleAmenityFilterToggle(amenity)}
                            className="rounded border-gray-300 text-brand-accent focus:ring-brand-accent accent-brand-accent"
                          />
                          <span>{amenity}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto self-end sm:self-center pt-2 sm:pt-0">
                  <button
                    onClick={handleResetFilters}
                    className="px-4 py-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-mono uppercase tracking-widest rounded-xl transition-colors font-semibold"
                  >
                    Clear Stays
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* LISTS GRID */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div id="apartments-portfolio-grid" className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredApartments.length > 0 ? (
                filteredApartments.map((apt) => {
                  const isFav = favorites.includes(apt.id);
                  return (
                    <div
                      key={apt.id}
                      id={`apartment-card-${apt.id}`}
                      onClick={() => handleOpenDetail(apt)}
                      className="group bg-white rounded-3xl overflow-hidden border border-gray-150 shadow-sm hover:shadow-xl hover:border-gray-200 transition-all duration-500 flex flex-col h-full cursor-pointer"
                    >
                      {/* Image Frame */}
                      <div className="relative aspect-video overflow-hidden bg-slate-100 shrink-0">
                        <img
                          src={apt.images[0]}
                          alt={apt.name}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute top-4 left-4 z-10 flex gap-1.5">
                          <span className="px-2.5 py-0.5 bg-black/60 backdrop-blur-md rounded-full text-[9px] font-mono font-bold tracking-widest text-white uppercase">
                            {apt.zone}
                          </span>
                          <span className="px-2.5 py-0.5 bg-brand-accent/90 backdrop-blur-md rounded-full text-[9px] font-mono font-bold tracking-widest text-white uppercase">
                            {apt.type}
                          </span>
                        </div>

                        {/* Favorite button */}
                        <button
                          onClick={(e) => toggleFavorite(apt.id, e)}
                          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/90 hover:bg-white text-gray-400 hover:text-red-500 shadow-sm transition-colors cursor-pointer"
                        >
                          <Heart className={`w-4 h-4 transition-transform ${isFav ? 'fill-red-500 text-red-500 scale-110' : ''}`} />
                        </button>

                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-white">
                          <p className="text-xs font-light italic leading-tight text-white/95">
                            {apt.highlight}
                          </p>
                        </div>
                      </div>

                      {/* Info Area */}
                      <div className="p-6 flex flex-col justify-between flex-grow">
                        <div className="space-y-3">
                          <div className="flex justify-between items-start gap-4">
                            <h4 className="text-lg sm:text-xl font-serif font-semibold text-primary group-hover:text-brand-accent transition-colors">
                              {apt.name}
                            </h4>
                            <div className="flex items-center gap-1 text-xs shrink-0 font-bold">
                              <span className="text-luxury-gold text-sm">★</span>
                              <span className="text-gray-700 font-mono">{apt.rating}</span>
                              <span className="text-gray-400 font-normal">({apt.reviewCount})</span>
                            </div>
                          </div>

                          <span className="text-xs text-gray-400 block font-mono">{apt.locationName}</span>

                          <p className="text-xs text-gray-500 font-light leading-relaxed line-clamp-2">
                            {apt.description}
                          </p>

                          {/* Stats and icons */}
                          <div className="flex items-center justify-between text-xs text-gray-400 font-mono pt-4 border-t border-gray-50 uppercase tracking-wider">
                            <div className="flex flex-wrap gap-x-4 gap-y-1">
                              <span>Bedrooms: {apt.bedrooms}</span>
                              <span>Bathrooms: {apt.bathrooms}</span>
                              <span>Size: {apt.sqft} sqft</span>
                            </div>
                            <div className="flex gap-2 text-brand-accent shrink-0">
                              <Wifi className="w-3.5 h-3.5" />
                              <Car className="w-3.5 h-3.5" />
                              <Coffee className="w-3.5 h-3.5" />
                            </div>
                          </div>
                        </div>

                        {/* Buttons Footer Row */}
                        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-150">
                          <div>
                            <span className="text-[9px] text-gray-400 block uppercase font-mono font-semibold">Luxury Rate</span>
                            <span className="text-base font-mono font-semibold text-primary">
                              ${apt.pricePerNight} <span className="text-[10px] text-gray-400 font-normal font-sans">/ night</span>
                            </span>
                          </div>

                          <div className="flex gap-2">
                            <button
                              onClick={(e) => { e.stopPropagation(); handleOpenDetail(apt); }}
                              className="px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-800 text-[10px] font-mono tracking-widest uppercase rounded-lg border border-gray-150 transition-colors"
                            >
                              View Details
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOpenDetail(apt);
                                // Set timeout to focus checkout form directly
                                setTimeout(() => {
                                  document.getElementById('form-booking-name')?.scrollIntoView({ behavior: 'smooth' });
                                }, 300);
                              }}
                              className="px-4 py-2 bg-primary hover:bg-brand-accent text-white text-[10px] font-mono tracking-widest uppercase rounded-lg shadow-sm transition-colors"
                            >
                              Book Now
                            </button>
                          </div>
                        </div>

                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="col-span-1 md:col-span-2 text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-150 space-y-4">
                  <SlidersHorizontal className="w-8 h-8 text-gray-400 mx-auto" />
                  <h4 className="text-lg font-serif font-black text-gray-600">No Suites Match Your Filters</h4>
                  <p className="text-xs text-gray-400 max-w-sm mx-auto">
                    Try adjusting your maximum budget price, reducing bedrooms size, or disabling specific amenity checkboxes to view available Abati collections.
                  </p>
                  <button
                    onClick={handleResetFilters}
                    className="px-6 py-2.5 bg-primary text-white text-xs font-mono font-bold tracking-widest uppercase rounded-full hover:bg-brand-accent"
                  >
                    Reset Search Parameters
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      ) : (
        
        /* SECTION 2: IMMERSIVE APARTMENT DETAILS PAGE */
        <div id="apartment-details-immersive" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Back trigger */}
          <button
            onClick={handleCloseDetail}
            className="inline-flex items-center gap-1 text-xs font-mono font-bold uppercase tracking-wider text-brand-accent hover:text-primary transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-brand-accent" /> Back to Residences Portfolio
          </button>

          {/* Detailed visual gallery */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Gallery Left Component */}
            <div className="lg:col-span-7 space-y-4">
              
              {/* Primary large visual display */}
              <div
                onClick={() => setIsLightboxOpen(true)}
                className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-md bg-zinc-950 cursor-zoom-in group"
              >
                <img
                  src={activeApartment.images[currentImageIndex]}
                  alt="Curated master interior setup"
                  className="w-full h-full object-cover transition-all group-hover:scale-102"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={(e) => { e.stopPropagation(); handlePrevImage(); }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/20 backdrop-blur-md hover:bg-white text-white hover:text-primary transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); handleNextImage(); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/20 backdrop-blur-md hover:bg-white text-white hover:text-primary transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                
                <span className="absolute bottom-4 right-4 px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-[10px] font-mono text-white">
                  Tap to view Fullscreen
                </span>
              </div>

              {/* Thumbnail Gallery rows */}
              <div className="grid grid-cols-4 gap-4">
                {activeApartment.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`aspect-video rounded-xl overflow-hidden bg-slate-100 border-2 transition-all ${
                      currentImageIndex === idx ? 'border-brand-accent scale-102' : 'border-transparent opacity-75'
                    }`}
                  >
                    <img
                      src={img}
                      alt="Interior thumbnail"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>

              {/* APARTMENT OVERVIEW */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-150 space-y-6 text-left">
                <div className="border-b border-gray-150 pb-4 flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-luxury-gold">Active Stay Portfolio</span>
                    <h2 className="text-2xl sm:text-3xl font-serif font-black text-primary leading-none">
                      {activeApartment.name}
                    </h2>
                  </div>
                  <span className="text-xs px-3 py-1.5 bg-teal-50 text-brand-accent rounded-full font-mono uppercase font-bold tracking-wider">
                    {activeApartment.type}
                  </span>
                </div>

                <p className="text-gray-500 font-light leading-relaxed text-sm sm:text-base">
                  {activeApartment.description}
                </p>

                {/* Grid Metadata */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-y border-gray-150 text-center text-primary font-mono text-sm">
                  <div className="space-y-1">
                    <span className="text-[10px] text-gray-400 block uppercase font-sans tracking-wide">Capacity</span>
                    <span className="font-bold block">{activeApartment.guests} Guests Max</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-gray-400 block uppercase font-sans tracking-wide">Bedrooms</span>
                    <span className="font-bold block">{activeApartment.bedrooms} Rooms ({activeApartment.bedsCount || 4} Beds)</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-gray-400 block uppercase font-sans tracking-wide">Bathrooms</span>
                    <span className="font-bold block">{activeApartment.bathrooms} Baths</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-gray-400 block uppercase font-sans tracking-wide">Residence size</span>
                    <span className="font-bold block">{activeApartment.sqft} sq ft</span>
                  </div>
                </div>

                {/* Additional detailed overview rows */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-accent" />
                    <span>Check-in: {activeApartment.checkInTime || '4:00 PM'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-accent" />
                    <span>Check-out: {activeApartment.checkOutTime || '11:00 AM'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wifi className="w-4 h-4 text-brand-accent" />
                    <span>Gigabit Fast Wi-Fi (Included)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Car className="w-4 h-4 text-brand-accent" />
                    <span>Secure Valet & Parking Gated Bays</span>
                  </div>
                </div>

                {/* Rules */}
                <div className="space-y-3 pt-4 border-t border-gray-100">
                  <h5 className="text-xs font-mono uppercase tracking-widest text-primary font-extrabold flex items-center gap-1">
                    <ShieldCheck className="w-4 text-brand-accent h-4" /> Guest & Residence Regulations
                  </h5>
                  <ul className="list-disc pl-5 text-xs text-gray-400 space-y-1.5 leading-snug">
                    {activeApartment.houseRules?.map((rule, idx) => (
                      <li key={idx}>{rule}</li>
                    ))}
                  </ul>
                </div>

                {/* PREMIUM AMENITIES GRID */}
                <div className="space-y-4 pt-6 border-t border-gray-150">
                  <h5 className="text-xs font-mono uppercase tracking-widest text-primary font-bold">Premium In-Room Amenities</h5>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3.5 gap-x-2 text-xs text-gray-500">
                    {activeApartment.amenities.map((amenity, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-brand-accent shrink-0" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* NEARBY ATTRACTIONS */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-150 space-y-6 text-left">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-accent">Travel Advisory Maps</span>
                  <h3 className="text-xl sm:text-2xl font-serif font-black text-primary">Nearby Attractions</h3>
                  <p className="text-xs text-gray-400">Handy distances to local miami hotspots from your suite door.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {attractions.map((attr, idx) => {
                    const AttrIcon = attr.icon;
                    return (
                      <div key={idx} className="flex items-start gap-3 p-4 bg-slate-50/50 border border-slate-100 rounded-2xl group hover:border-gray-200 hover:bg-white transition-all">
                        <div className="p-2.5 bg-teal-50 text-brand-accent rounded-xl group-hover:bg-brand-accent group-hover:text-white transition-colors shrink-0">
                          <AttrIcon className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-[9px] text-gray-400 font-mono uppercase font-semibold">{attr.type}</span>
                          <h5 className="text-sm font-serif font-bold text-primary mt-0.5">{attr.name}</h5>
                          <p className="text-[11px] text-gray-400 leading-tight mt-0.5">{attr.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Sticky Pricing Sidebar & Availability Calendar */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-white border border-gray-150 rounded-3xl p-6 sm:p-8 shadow-md text-left space-y-6">
                
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-widest text-gray-400">Stay Estimation</span>
                  <div className="flex items-end gap-1 mt-1">
                    <span className="text-3xl font-mono font-bold text-primary">${activeApartment.pricePerNight}</span>
                    <span className="text-sm text-gray-500 font-light mb-1">/ night</span>
                  </div>
                </div>

                {/* AVAILABILITY CALENDAR INTERACTION */}
                <div className="space-y-3 pt-4 border-t border-gray-150">
                  <div className="flex justify-between items-center text-xs font-mono font-bold text-primary uppercase tracking-wider">
                    <span>Availability Block</span>
                    <span className="text-brand-accent">June 2026</span>
                  </div>
                  
                  {/* Custom Month Grid */}
                  <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-650 pt-2 font-mono">
                    {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => (
                      <span key={d} className="font-bold text-gray-400 block pb-1 text-[10px]">{d}</span>
                    ))}
                    {calendarDays.map((num) => {
                      const isDisabled = disabledDates.includes(num);
                      const isSel = isDaySelected(num);
                      return (
                        <button
                          key={num}
                          type="button"
                          disabled={isDisabled}
                          onClick={() => handleCalendarClick(num)}
                          className={`py-1.5 rounded-lg text-xs transition-all flex items-center justify-center font-bold ${
                            isDisabled
                              ? 'bg-zinc-100 text-gray-300 border border-transparent cursor-not-allowed'
                              : isSel
                              ? 'bg-brand-accent text-white border border-brand-accent shadow-sm'
                              : 'bg-white text-primary border border-gray-100 hover:border-gray-350 hover:bg-slate-50'
                          }`}
                        >
                          {num}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-gray-400 pt-2 border-t border-gray-50 font-mono">
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded bg-zinc-100 inline-block border" /> Solid Booked
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded bg-white inline-block border border-gray-200" /> Available
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded bg-brand-accent inline-block" /> Selected
                    </span>
                  </div>
                </div>

                {/* Contact Reservation Form */}
                <form onSubmit={handleProcessBooking} className="space-y-4 pt-4 border-t border-gray-150">
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono font-semibold uppercase tracking-widest text-gray-400 mb-1">Check-in</label>
                      <input
                        type="date"
                        required
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full text-xs font-mono bg-zinc-50 border border-gray-200 rounded-lg p-2.5 focus:bg-white focus:border-brand-accent focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono font-semibold uppercase tracking-widest text-gray-400 mb-1">Check-out</label>
                      <input
                        type="date"
                        required
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full text-xs font-mono bg-zinc-50 border border-gray-200 rounded-lg p-2.5 focus:bg-white focus:border-brand-accent focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Guests Select */}
                  <div>
                    <label className="block text-[10px] font-mono font-semibold uppercase tracking-widest text-gray-400 mb-1">Total Guests</label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full text-xs bg-zinc-50 border border-gray-200 rounded-lg p-2.5 focus:bg-white focus:outline-none focus:border-brand-accent"
                    >
                      {[...Array(activeApartment.guests)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>
                          {i + 1} {i + 1 === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Form Contact details */}
                  <div className="space-y-3 pt-3 border-t border-gray-100">
                    <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-gray-400">Legal Credentials</span>
                    <input
                      type="text"
                      id="form-booking-name"
                      placeholder="Full Legal Name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full text-xs bg-zinc-50 border border-gray-200 rounded-xl p-2.5 focus:bg-white focus:border-brand-accent focus:outline-none"
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-xs bg-zinc-50 border border-gray-200 rounded-xl p-2.5 focus:bg-white focus:border-brand-accent focus:outline-none"
                    />
                    <input
                      type="tel"
                      placeholder="Mobile Number +1 (XXX) XXX-XXXX"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full text-xs bg-zinc-50 border border-gray-200 rounded-xl p-2.5 focus:bg-white focus:border-brand-accent focus:outline-none"
                    />
                    <textarea
                      placeholder="Special wishes (such as yacht reservation, custom food stockages, late checks)"
                      rows={2}
                      value={special}
                      onChange={(e) => setSpecial(e.target.value)}
                      className="w-full text-xs bg-zinc-50 border border-gray-200 rounded-xl p-2.5 focus:bg-white focus:border-brand-accent focus:outline-none resize-none"
                    />
                  </div>

                  {/* Summary math */}
                  {checkIn && checkOut && (
                    <div className="pt-4 border-t border-gray-100 text-xs text-gray-500 space-y-2 font-mono">
                      <div className="flex justify-between">
                        <span>${activeApartment.pricePerNight} x {currentFees.nights} Nights</span>
                        <span className="text-primary font-bold">${currentFees.subtotal}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>White-glove Resort Prep fee</span>
                        <span>${currentFees.cleaning}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Boutique Service fee</span>
                        <span>${currentFees.serviceFee}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Local Tourism & Stay Taxes (13%)</span>
                        <span>${currentFees.tax}</span>
                      </div>
                      <div className="flex justify-between text-sm text-primary font-bold pt-2 border-t border-dashed border-gray-200">
                        <span>Total Stay Cost</span>
                        <span className="text-brand-accent">${currentFees.total}</span>
                      </div>
                    </div>
                  )}

                  {error && (
                    <div className="text-xs text-red-600 bg-red-50 p-2 border border-red-100 rounded-lg font-mono">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    id="btn-confirm-booking-inquiry"
                    disabled={bookingInFlight}
                    className="w-full py-3 bg-primary text-white text-xs font-mono font-bold tracking-widest uppercase rounded-full hover:bg-brand-accent transition-colors shadow-lg disabled:opacity-50 flex items-center justify-center gap-1"
                  >
                    {bookingInFlight ? 'Securing Checkin...' : 'Book Your Stay'}
                  </button>

                  <span className="block text-[9px] text-gray-400 text-center leading-tight font-light font-sans mt-2">
                    Submit stays securely. Transmitted reservation will be locked and audited directly by our VIP Desk.
                  </span>

                </form>

              </div>

              {/* SIMILAR APARTMENTS PORTFOLIO */}
              <div className="bg-white border border-gray-150 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4 text-left">
                <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400 block font-bold">Recommendations</span>
                <h4 className="text-md sm:text-lg font-serif font-semibold text-primary">Similar Apartments</h4>
                <div className="flex flex-col gap-3">
                  {APARTMENTS.filter(a => a.id !== activeApartment.id).slice(0, 2).map(apt => (
                    <div
                      key={apt.id}
                      onClick={() => handleOpenDetail(apt)}
                      className="flex gap-3 cursor-pointer p-2.5 bg-slate-50 border border-slate-100 rounded-2xl hover:border-gray-250 hover:bg-white transition-all group"
                    >
                      <img
                        src={apt.images[0]}
                        alt={apt.name}
                        className="w-16 h-16 object-cover rounded-xl shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="my-auto">
                        <h5 className="text-xs font-serif font-bold text-primary group-hover:text-brand-accent transition-colors leading-snug">{apt.name}</h5>
                        <span className="block text-[10px] text-gray-400 font-mono mt-0.5">{apt.locationName}</span>
                        <span className="block text-[10px] text-brand-accent font-mono font-bold mt-1">${apt.pricePerNight} / night</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* Lightbox for Apartment details gallery images fullscreen view */}
          {isLightboxOpen && (
            <div
              id="gallery-photo-inspector"
              onClick={() => setIsLightboxOpen(false)}
              className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
            >
              <button
                onClick={() => setIsLightboxOpen(false)}
                className="absolute top-4 right-4 p-3 rounded-full bg-white/10 text-white hover:bg-white hover:text-primary transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="relative max-w-4xl max-h-[85vh] w-full text-center flex flex-col items-center">
                <img
                  src={activeApartment.images[currentImageIndex]}
                  alt="Fullscreen layout"
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl"
                />
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
