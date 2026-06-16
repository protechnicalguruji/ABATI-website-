/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Calendar, Phone, MapPin } from 'lucide-react';
import { ActivePage } from '../types';

interface NavigationProps {
  activePage: ActivePage;
  onChangePage: (page: ActivePage) => void;
  onOpenBookingModal: () => void;
}

export default function Navigation({ activePage, onChangePage, onOpenBookingModal }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; page: ActivePage }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Apartments', page: 'apartments' },
    { label: 'Gallery', page: 'gallery' },
    { label: 'About', page: 'about' },
    { label: 'FAQ', page: 'faq' },
    { label: 'Contact', page: 'contact' },
  ];

  const handleLinkClick = (page: ActivePage) => {
    onChangePage(page);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav
        id="navbar-main"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out font-sans ${
          isScrolled
            ? 'bg-slate-950/95 backdrop-blur-[16px] shadow-xl shadow-black/20 border-b border-white/10 py-3.5 text-white'
            : 'bg-slate-950/70 backdrop-blur-[16px] shadow-md shadow-black/10 border-b border-white/5 py-5 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex-shrink-0 cursor-pointer flex items-center gap-1 group" onClick={() => handleLinkClick('home')}>
              <span
                id="brand-logo-text"
                className="text-2xl sm:text-3xl font-serif tracking-widest font-semibold text-white transition-colors group-hover:text-luxury-gold"
              >
                ABATI
              </span>
              <span className="w-1.5 h-1.5 bg-brand-accent rounded-full self-end mb-1 animate-pulse"></span>
            </div>

            {/* Desktop Navigation */}
            <div id="desktop-menu" className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => {
                const isActive = activePage === item.page;
                return (
                  <button
                    key={item.page}
                    id={`nav-link-${item.page}`}
                    onClick={() => handleLinkClick(item.page)}
                    className={`relative font-mono text-xs tracking-widest uppercase transition-all duration-300 py-1.5 font-semibold cursor-pointer ${
                      isActive
                        ? 'text-luxury-gold'
                        : 'text-gray-300 hover:text-white hover:scale-105'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute bottom-0 left-0 w-full h-[1.5px] bg-luxury-gold transition-all duration-300 transform origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-5">
              <a
                id="nav-phone-link"
                href="tel:+17868827001"
                className="flex items-center gap-2 text-xs tracking-wider text-gray-350 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-luxury-gold shrink-0" />
                <span className="font-mono text-xs font-semibold">+1 (786) 882-7001</span>
              </a>
              <button
                id="btn-nav-book-now"
                onClick={onOpenBookingModal}
                className="px-6 py-2.5 bg-brand-accent text-white hover:bg-white hover:text-primary hover:scale-105 active:scale-95 transition-all duration-300 rounded-full text-xs font-mono font-bold tracking-widest uppercase shadow-md shadow-black/10 cursor-pointer"
              >
                Book Your Stay
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center space-x-3">
              <button
                id="btn-nav-book-now-mobile"
                onClick={onOpenBookingModal}
                className="px-4 py-2 bg-brand-accent text-white font-mono font-bold text-[10px] tracking-widest uppercase transition-all rounded-full hover:bg-white hover:text-primary shadow-sm"
              >
                Book
              </button>
              <button
                id="btn-mobile-menu-toggle"
                onClick={() => setIsOpen(!isOpen)}
                className="p-1.5 rounded-full text-white hover:bg-white/10 focus:outline-none transition-colors duration-200"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X className="w-5 h-5 text-luxury-gold" /> : <Menu className="w-5 h-5 text-white" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-out Menu Overlay */}
      <div
        id="mobile-drawer-overlay"
        className={`fixed inset-0 z-40 bg-zinc-950/80 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isOpen ? 'opacity-100 ease-out pointer-events-auto' : 'opacity-0 ease-in pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile Slide-out Menu */}
      <div
        id="mobile-drawer-container"
        className={`fixed top-0 bottom-0 right-0 z-50 w-full max-w-sm bg-slate-950 text-white shadow-2xl transition-transform duration-500 ease-in-out md:hidden flex flex-col justify-between ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="px-6 pt-6 pb-4">
          <div className="flex items-center justify-between pb-6 border-b border-white/5">
            <div className="flex items-center gap-1 cursor-pointer" onClick={() => handleLinkClick('home')}>
              <span className="text-2xl font-serif tracking-widest font-semibold text-white">ABATI</span>
              <span className="w-1.5 h-1.5 bg-brand-accent rounded-full self-end mb-1"></span>
            </div>
            <button
              id="btn-close-mobile-menu"
              onClick={() => setIsOpen(false)}
              className="p-2 -mr-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-luxury-gold" />
            </button>
          </div>

          <div id="mobile-menu-links" className="mt-8 space-y-4">
            {navItems.map((item) => {
              const isActive = activePage === item.page;
              return (
                <button
                  key={item.page}
                  id={`mobile-nav-link-${item.page}`}
                  onClick={() => handleLinkClick(item.page)}
                  className={`block w-full text-left py-2.5 text-base font-mono tracking-widest uppercase transition-all ${
                    isActive
                      ? 'text-luxury-gold pl-2 border-l-2 border-luxury-gold'
                      : 'text-gray-300 hover:text-white hover:pl-2'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-slate-900 p-6 border-t border-white/5 space-y-5">
          <div className="space-y-3 font-mono text-[11px] text-gray-400">
            <div className="flex items-center gap-2.5">
              <MapPin className="w-3.5 h-3.5 text-luxury-gold shrink-0" />
              <span>145 NE 25th St, Miami, FL 33137</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-3.5 h-3.5 text-luxury-gold shrink-0" />
              <span>+1 (786) 882-7001</span>
            </div>
          </div>
          <button
            id="mobile-drawer-book-cta"
            onClick={() => {
              setIsOpen(false);
              onOpenBookingModal();
            }}
            className="w-full py-3.5 bg-brand-accent text-white font-mono font-bold text-xs tracking-widest uppercase text-center rounded-full shadow-lg shadow-black/30 hover:bg-luxury-gold transition-colors cursor-pointer"
          >
            Book Your Stay Now
          </button>
        </div>
      </div>
    </>
  );
}
