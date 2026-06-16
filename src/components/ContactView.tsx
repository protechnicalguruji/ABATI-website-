/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, Globe, Calendar, Users } from 'lucide-react';

export default function ContactView() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');
  const [message, setMessage] = useState('');

  const [formSent, setFormSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Field audits
    if (!fullName.trim()) {
      setErrorMsg('Full legal name is required.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('A valid email address is required.');
      return;
    }
    if (!phoneNumber.trim()) {
      setErrorMsg('Contact phone number is required.');
      return;
    }

    if (checkIn && checkOut) {
      const d1 = new Date(checkIn);
      const d2 = new Date(checkOut);
      if (d2 <= d1) {
        setErrorMsg('Departure date must exceed check-in date.');
        return;
      }
    }

    setLoading(true);

    // Simulate sending transmission
    setTimeout(() => {
      setLoading(false);
      setFormSent(true);
      setFullName('');
      setEmail('');
      setPhoneNumber('');
      setCheckIn('');
      setCheckOut('');
      setGuests('2');
      setMessage('');
    }, 1500);
  };

  const contactCards = [
    {
      title: 'Call Us',
      subtitle: '+1 (786) 882-7001',
      description: 'Available of-course 24/7 for urgent traveler needs and active stay support.',
      icon: Phone,
      action: 'tel:+17868827001',
      label: 'Tap to Dial'
    },
    {
      title: 'Visit Us',
      subtitle: '145 NE 25th St, Miami, FL',
      description: 'Concierge advisory office located moments from the Brickell-Edgewater boulevard.',
      icon: MapPin,
      action: 'https://maps.google.com/?q=145+NE+25th+St,+Miami,+FL+33137',
      label: 'Open in Maps'
    },
    {
      title: 'Email Us',
      subtitle: 'stay@abati.com',
      description: 'Direct and partner inquiries, media kits, or long-term lease calculations.',
      icon: Mail,
      action: 'mailto:stay@abati.com',
      label: 'Send Email'
    },
    {
      title: 'Business Hours',
      subtitle: 'Daily: 8:00 AM - Midnight EST',
      description: 'Travel team responds directly inside two business hours.',
      icon: Clock,
      action: null,
      label: 'Operational Period'
    }
  ];

  return (
    <div id="contact-page-view" className="w-full py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      
      {/* Title */}
      <div className="text-center">
        <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold font-mono flex items-center justify-center gap-1.5 mb-2">
          <Globe className="w-3.5 h-3.5 text-luxury-gold animate-spin-slow" />
          The Abati Hospitality Desk
        </span>
        <h2 className="text-3xl md:text-5xl font-serif font-semibold tracking-tight text-primary">
          We're Here to Help
        </h2>
        <p className="mt-3 text-gray-500 max-w-xl mx-auto text-sm sm:text-base font-light">
          Organize your custom coastal stay, reserve yacht charters, or set up bespoke itineraries. Reach out to our dedicated Miami local team today.
        </p>
      </div>

      {/* Grid of Call, Visit, Email, Hours cards */}
      <div id="contact-info-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {contactCards.map((card, idx) => {
          const Icon = card.icon;
          const isLink = !!card.action;
          const Wrapper: any = isLink ? 'a' : 'div';
          return (
            <Wrapper
              key={idx}
              id={`contact-card-${card.title.toLowerCase().replace(' ', '-')}`}
              href={card.action || undefined}
              target={isLink && card.action?.startsWith('http') ? '_blank' : undefined}
              rel={isLink && card.action?.startsWith('http') ? 'noreferrer' : undefined}
              className={`block bg-white p-6 rounded-2xl border border-gray-150 text-left space-y-4 hover:-translate-y-1 hover:border-gray-350 hover:shadow-lg transition-all duration-300 ${
                isLink ? 'cursor-pointer' : ''
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-brand-accent flex items-center justify-center shadow-inner shrink-0">
                <Icon className="w-4.5 h-4.5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold tracking-wider text-gray-400 font-mono uppercase">{card.title}</h4>
                <p className="text-base font-serif font-bold text-primary mt-1 break-words">{card.subtitle}</p>
                <p className="text-xs text-gray-500 font-light mt-2 leading-relaxed">{card.description}</p>
              </div>
              {isLink && (
                <span className="inline-block text-[10px] font-mono font-medium text-brand-accent uppercase tracking-widest pt-1 border-t border-gray-50 w-full group">
                  {card.label} →
                </span>
              )}
            </Wrapper>
          );
        })}
      </div>

      {/* Main Form and Interactive Grid Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Contact Form Section */}
        <div id="contact-form-container" className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-gray-150 shadow-sm">
          {!formSent ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-xl font-serif font-semibold text-primary">Inquire Direct Availability</h3>
                <p className="text-xs text-gray-400 font-light">
                  Submit this inquiry form and our senior travel directors will respond within two business hours.
                </p>
              </div>

              {errorMsg && (
                <div className="p-3.5 bg-red-50 border border-red-100 text-red-700 rounded-xl font-mono text-xs">
                  {errorMsg}
                </div>
              )}

              {/* Grid block */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fullName" className="block text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-1">Full Legal Name</label>
                  <input
                    type="text"
                    id="fullName"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your legal name"
                    className="w-full text-xs sm:text-sm bg-slate-50/70 border border-gray-200 rounded-xl p-3 focus:bg-white focus:border-brand-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-1">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email address"
                    className="w-full text-xs sm:text-sm bg-slate-50/70 border border-gray-200 rounded-xl p-3 focus:bg-white focus:border-brand-accent focus:outline-none"
                  />
                </div>
              </div>

              {/* Phone number & Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phoneNumber" className="block text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    id="phoneNumber"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="e.g. +1 (786) 555-0199"
                    className="w-full text-xs sm:text-sm bg-slate-50/70 border border-gray-200 rounded-xl p-3 focus:bg-white focus:border-brand-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="guests" className="block text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-1">Number of Guests</label>
                  <div className="relative">
                    <select
                      id="guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full text-xs sm:text-sm bg-slate-50/70 border border-gray-200 rounded-xl p-3 focus:bg-white focus:border-brand-accent focus:outline-none appearance-none"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="6">6 Guests</option>
                      <option value="8">8 Guests Max</option>
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                      <Users className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Dates block */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="checkIn" className="block text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-1">Check-in Date (Optional)</label>
                  <div className="relative">
                    <input
                      type="date"
                      id="checkIn"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full text-xs sm:text-sm bg-slate-50/70 border border-gray-200 rounded-xl p-3 focus:bg-white focus:border-brand-accent focus:outline-none font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="checkOut" className="block text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-1">Check-out Date (Optional)</label>
                  <div className="relative">
                    <input
                      type="date"
                      id="checkOut"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full text-xs sm:text-sm bg-slate-50/70 border border-gray-200 rounded-xl p-3 focus:bg-white focus:border-brand-accent focus:outline-none font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Message block */}
              <div>
                <label htmlFor="message" className="block text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-1">Your Message</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your upcoming trip, property preferences, or personal concierge requests..."
                  className="w-full text-xs sm:text-sm bg-slate-50/70 border border-gray-200 rounded-xl p-3 focus:bg-white focus:border-brand-accent focus:outline-none resize-none"
                />
              </div>

              {/* Submit btn */}
              <button
                type="submit"
                id="btn-submit-contact-message"
                disabled={loading}
                className="w-full py-3.5 bg-primary hover:bg-brand-accent text-white text-xs font-semibold tracking-widest uppercase rounded-full shadow-md flex items-center justify-center gap-2 cursor-pointer transition-colors duration-300 disabled:opacity-50"
              >
                {loading ? (
                  'Transmitting Inquiry...'
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5 text-luxury-gold" />
                    Send Inquiry
                  </>
                )}
              </button>
            </form>
          ) : (
            <div id="contact-success-screen" className="text-center py-12 space-y-6 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-teal-50 text-brand-accent flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-8 h-8 text-brand-accent" />
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-luxury-gold font-bold">Secured Message Transmitted</span>
                <h3 className="text-2xl font-serif font-black text-primary">Inquiry Sent Successfully</h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed font-light">
                  Thank you for starting your trip with Abati. A professional hospitality advisor has received your details and will connect with you via email or phone within two hours.
                </p>
              </div>
              <button
                id="btn-close-contact-success"
                onClick={() => setFormSent(false)}
                className="px-6 py-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-semibold tracking-wider font-mono uppercase rounded-full transition-colors"
              >
                Assemble New Message
              </button>
            </div>
          )}
        </div>

        {/* Custom Interactive Mock Map Section */}
        <div className="lg:col-span-5 space-y-6">
          <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-square rounded-3xl overflow-hidden shadow-sm border border-gray-150 group">
            {/* Styled vector grid coordinate layout */}
            <div className="absolute inset-0 bg-slate-50 flex flex-col justify-between p-6">
              
              {/* Dots and line grid representing map streets */}
              <div className="w-full h-full relative opacity-40 select-none pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:20px_20px]" />
                <div className="absolute left-1/3 top-0 bottom-0 w-1 bg-gray-200" />
                <div className="absolute left-2/3 top-0 bottom-0 w-1 bg-gray-200" />
                <div className="absolute top-1/4 left-0 right-0 h-1 bg-gray-200" />
                <div className="absolute top-2/4 left-0 right-0 h-1 bg-gray-200" />
                <div className="absolute top-3/4 left-0 right-0 h-1 bg-gray-200 text-right pr-4"></div>
                {/* Coastal Bay Representation */}
                <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-teal-100/60 to-white/10 border-l border-teal-200/50" />
              </div>

              {/* Custom styled pulsing locator pin */}
              <div className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="w-7 h-7 rounded-full bg-brand-accent border-4 border-white animate-pulse flex items-center justify-center text-white text-[9px] font-bold shadow-md">
                  ★
                </div>
                <div className="bg-primary text-white text-[10px] font-mono px-3 py-1 rounded shadow-lg mt-1 whitespace-nowrap font-semibold border border-white/10">
                  ABATI OFFICE
                </div>
                <span className="text-[9px] text-gray-400 mt-0.5">Edgewater Miami</span>
              </div>

              {/* Dynamic Map Details footer */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-md border border-gray-100 flex items-center justify-between">
                <div>
                  <span className="text-[9px] text-gray-400 font-mono uppercase tracking-widest font-semibold block">Office address</span>
                  <p className="text-xs font-serif font-black text-primary">145 NE 25th St, Miami</p>
                </div>
                <a
                  id="btn-google-maps-directions"
                  href="https://maps.google.com/?q=145+NE+25th+St,+Miami,+FL+33137"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-mono font-bold text-brand-accent hover:underline pointer-events-auto"
                >
                  Directions →
                </a>
              </div>

            </div>
          </div>

          <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl space-y-3">
            <h5 className="text-xs font-mono uppercase tracking-widest text-primary font-bold">In-Office Consultations</h5>
            <p className="text-xs text-gray-500 font-light leading-relaxed">
              While we handle 100% of check-in, bookings, and concierge guides digitally, you are always welcome to schedule a custom stay consultation at our physical Edgewater desk. Please schedule via email first to ensure a Senior Travel Director is allocated to you.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
