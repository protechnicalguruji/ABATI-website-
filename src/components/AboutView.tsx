/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  HeartHandshake, Coffee, Award, ShieldCheck, Star,
  CheckCircle2, Sparkles, Heart, MapPin, Palette,
  Calendar, Briefcase, Users, Wifi, Shield, Phone, Compass
} from 'lucide-react';

export default function AboutView() {
  const coreValues = [
    {
      icon: HeartHandshake,
      title: 'Hospitality',
      desc: 'Genuine warmth and care, anticipating our guests’ desires before they arise.'
    },
    {
      icon: Coffee,
      title: 'Comfort',
      desc: 'Refining interiors with premium linens, soundproof barriers, and functional serenity.'
    },
    {
      icon: Award,
      title: 'Professionalism',
      desc: 'Adhering to strict, five-star hospitality standards and rigorous operational safety.'
    },
    {
      icon: ShieldCheck,
      title: 'Integrity',
      desc: 'Transparent pricing, accurate descriptions, and honest relationships with our guests.'
    },
    {
      icon: Star,
      title: 'Quality',
      desc: 'No corporate defaults. Hand-picked furnishing, smart devices, and custom styling.'
    },
    {
      icon: CheckCircle2,
      title: 'Reliability',
      desc: 'A guaranteed seamless digital self-check-in, secure storage, and active backups.'
    },
    {
      icon: Sparkles,
      title: 'Cleanliness',
      desc: 'Pristine, white-glove deep sanitisation following double-wash textile audits.'
    },
    {
      icon: Heart,
      title: 'Guest Satisfaction',
      desc: 'Every stay is backed by 24-hour ambassador support to ensure comfortable, smooth stays.'
    }
  ];

  const whyGuestsLoveUs = [
    {
      icon: MapPin,
      title: 'Prime Locations',
      desc: 'Centered in prestigious Miami districts, within walkable range of Biscayne Bay, luxury boutiques, and five-star coastal diners.'
    },
    {
      icon: Palette,
      title: 'Stylish Interiors',
      desc: 'Bespoke designs by local interior professionals, using natural marble, premium timber furniture, and soft organic textures.'
    },
    {
      icon: Calendar,
      title: 'Flexible Stays',
      desc: 'Options tailored around the traveler. Ideal for quick luxury weekend escapes or multi-month remote-work retreats.'
    },
    {
      icon: Briefcase,
      title: 'Business Friendly',
      desc: 'Quiet workspaces featuring executive study desks, noise-isolation walls, quick charging blocks, and ergonomic chairs.'
    },
    {
      icon: Users,
      title: 'Family Friendly',
      desc: 'Gated courtyards, secure layouts, saltwater pools, and easy rental setups for luxury cribs or child accessories on demand.'
    },
    {
      icon: Wifi,
      title: 'High-Speed Wi-Fi',
      desc: 'Dedicated 1Gbps premium fiber internet connections, ensuring flawless video calls, remote server streams, and leisure.'
    },
    {
      icon: Shield,
      title: 'Secure Booking',
      desc: '100% verified portfolios. Direct payments protected by top-tier encryption standards on our official luxury channel.'
    },
    {
      icon: Phone,
      title: 'Dedicated Guest Support',
      desc: 'Senior local hospitality specialists available 24/7 via phone or direct message to arrange dynamic local itineraries.'
    }
  ];

  return (
    <div id="about-page-view" className="w-full relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-24">
      
      {/* HERO SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 border border-teal-100 rounded-full text-xs font-semibold tracking-widest text-brand-accent uppercase font-mono">
            <Compass className="w-3 text-brand-accent h-3" />
            Our Vision & Journey
          </span>
          <h1 className="text-4xl sm:text-6xl font-serif font-semibold tracking-tight text-primary leading-tight">
            Luxury Stays Designed Around You
          </h1>
          <p className="text-gray-500 text-sm sm:text-lg font-light leading-relaxed">
            Abati represents a devotion to comfortable, beautifully styled, and professionally maintained short-term residences. We believe that discovering Miami should align with high-end hotel services, without sacrificing the private layout and functional space of home.
          </p>
        </div>

        {/* Hero image with frame style */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-zinc-100">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800"
              alt="Abati curated living lounge"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 hidden sm:flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-luxury-gold" />
            <span className="text-[11px] font-mono uppercase font-bold tracking-widest text-primary">Double-Audit Sanitation</span>
          </div>
        </div>
      </div>

      {/* OUR STORY SECTION */}
      <div id="about-our-story" className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center pt-8 border-t border-gray-100">
        <div className="space-y-6">
          <h2 className="text-3xl font-serif font-semibold tracking-tight text-primary">
            Our Story
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm font-light leading-relaxed">
            The idea for Abati came from a simple personal realization: the hospitality industry had separated. Sophisticated leisure travelers, remote-working professionals, and families were forced to choose between the generic, cramped confines of boutique hotels, or the inconsistent quality and questionable maintenance of typical online homes.
          </p>
          <p className="text-gray-500 text-xs sm:text-sm font-light leading-relaxed">
            We launched Abati to establish a superior compromise. Built on a passion for genuine hospitality, we hand-picked premium apartments across Miami's prime coastal neighborhoods. Each residence is selected for its high ceilings, natural ventilation, and beautiful vistas. We styled them with premium contemporary furniture and integrated advanced climate, keyless, and digital conveniences.
          </p>
          <p className="text-gray-500 text-xs sm:text-sm font-light leading-relaxed">
            By avoiding the temptation of mass-listing corporate scale, we maintain absolute white-glove watchfulness over every square inch. We deliver comfortable living spaces where guests can find absolute comfort, digital focus, and memorable beachside moments.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-zinc-100 shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=400"
              alt="Linen Master Bed"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-zinc-100 shadow-sm pt-8">
            <img
              src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=400"
              alt="Gaggenau Kitchen setup"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>

      {/* MISSION & VISION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
        <div className="p-8 bg-primary text-white rounded-3xl space-y-4">
          <span className="text-[10px] uppercase tracking-widest font-mono text-luxury-gold font-semibold">The Core Commitment</span>
          <h3 className="text-2xl font-serif font-black">Our Mission</h3>
          <p className="text-gray-200 text-xs sm:text-sm font-light leading-relaxed">
            To deliver exceptional short-term stays that gracefully combine luxury, flexibility, comfort, and convenience. We aim to elevate travelers’ residential standards through high-contrast interior styling, spotless double-wash maintenance, and dedicated local lifestyle support.
          </p>
        </div>

        <div className="p-8 bg-zinc-50 border border-zinc-100 text-primary rounded-3xl space-y-4">
          <span className="text-[10px] uppercase tracking-widest font-mono text-brand-accent font-semibold">The Future Horizon</span>
          <h3 className="text-2xl font-serif font-semibold">Our Vision</h3>
          <p className="text-gray-500 text-xs sm:text-sm font-light leading-relaxed">
            To become one of Miami's most trusted premium apartment rental providers, recognized by local owners and global travelers alike for our flawless quality guidelines, warm client-first hospitality, and distinct residential design.
          </p>
        </div>
      </div>

      {/* CORE VALUES SECTION */}
      <div id="about-core-values" className="space-y-10 pt-8 border-t border-gray-100">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold font-mono">Our Foundations</span>
          <h2 className="text-2xl sm:text-4xl font-serif font-semibold tracking-tight text-primary">
            Core Values
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm font-light">
            Behind every booking confirmation lies a team committed to absolute hospitality standards.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreValues.map((value, idx) => {
            const Icon = value.icon;
            return (
              <div
                key={idx}
                id={`core-value-${value.title.toLowerCase()}`}
                className="bg-white hover:bg-teal-50/10 p-6 rounded-2xl border border-gray-150 transition-all duration-300 space-y-3"
              >
                <div className="w-10 h-10 bg-teal-50 rounded-xl text-brand-accent flex items-center justify-center shrink-0">
                  <Icon className="w-5 text-brand-accent h-5" />
                </div>
                <h4 className="text-sm font-serif font-bold text-primary">
                  {value.title}
                </h4>
                <p className="text-xs text-gray-400 font-light leading-relaxed">
                  {value.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* WHY GUESTS LOVE US */}
      <div id="about-why-guests-love-us" className="space-y-10 pt-8 border-t border-gray-100">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs uppercase tracking-widest text-luxury-gold font-semibold font-mono">Verified Conveniences</span>
          <h2 className="text-2xl sm:text-4xl font-serif font-semibold tracking-tight text-primary">
            Why Guests Love Staying With Us
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm font-light">
            We anticipate your business travel, lifestyle amenities, and family requirements with bespoke care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyGuestsLoveUs.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                id={`premium-feature-card-${idx}`}
                className="group bg-zinc-50 hover:bg-white p-6 rounded-2xl border border-zinc-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300 space-y-4"
              >
                <div className="w-10 h-10 bg-white rounded-xl text-brand-accent flex items-center justify-center group-hover:bg-brand-accent group-hover:text-white shadow-sm transition-colors duration-300">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-serif font-semibold text-primary group-hover:text-brand-accent transition-colors">
                  {feature.title}
                </h4>
                <p className="text-xs text-gray-400 font-light leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
