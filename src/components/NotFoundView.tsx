/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowLeft, Search, HelpCircle, MapPin } from 'lucide-react';
import { ActivePage } from '../types';

interface NotFoundViewProps {
  onNavigate: (page: ActivePage) => void;
}

export default function NotFoundView({ onNavigate }: NotFoundViewProps) {
  return (
    <div id="not-found-view" className="min-h-[80vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-24 bg-background-soft">
      <div className="max-w-xl text-center space-y-8 animate-fade-in">
        
        {/* Large stylized high-end hotel keys outline illustration */}
        <div className="relative mx-auto w-48 h-48 flex items-center justify-center text-primary/10 select-none">
          <div className="absolute inset-0 bg-brand-accent/5 rounded-full blur-2xl animate-pulse" />
          <svg
            className="w-40 h-40 text-luxury-gold stroke-1 opacity-80"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m-2-2a2 2 0 00-2 2m2-2V5a2 2 0 10-4 0v2m4 0h3.586a1 1 0 01.707.293l2.414 2.414a1 1 0 01.293.707V19a2 2 0 01-2 2H5a2 2 0 01-2-2V9a2 2 0 012-2h2m2-4h5.586a1 1 0 01.707.293l2.414 2.414a1 1 0 01.293.707V15M9 11h.01M12 11h.01M15 11h.01M9 14h.01M12 14h.01M15 14h.01M9 17h.01M12 17h.01" />
          </svg>
          <div className="absolute bottom-6 flex items-center justify-center p-3 bg-white border border-gray-150 rounded-2xl shadow-lg ring-4 ring-slate-100">
            <HelpCircle className="w-6 h-6 text-brand-accent animate-bounce" />
          </div>
        </div>

        {/* Headline details */}
        <div className="space-y-3">
          <span className="text-[11px] font-mono font-bold tracking-widest text-brand-accent uppercase px-3 py-1 bg-brand-accent/10 border border-brand-accent/20 rounded-full">
            ERROR CODE 404 • SUITE NOT MATCHED
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-black tracking-tight text-primary">
            Oops! This Page Has Checked Out.
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm font-light max-w-md mx-auto leading-relaxed">
            The coastal retreat coordinates you requested are temporarily offline, archived, or checked out ahead of schedule. Let our virtual concierge guide you back to secure pathways.
          </p>
        </div>

        {/* Buttons and Action paths */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center pt-2">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="w-full sm:w-auto px-8 py-3.5 bg-brand-accent text-white hover:bg-white hover:text-primary transition-all duration-300 rounded-full font-mono font-bold text-xs tracking-widest uppercase shadow-lg shadow-black/10 cursor-pointer flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            Go Home
          </button>
          
          <button
            type="button"
            onClick={() => onNavigate('apartments')}
            className="w-full sm:w-auto px-8 py-3.5 bg-white border border-gray-200 text-primary hover:bg-slate-50 transition-all duration-300 rounded-full font-mono font-bold text-xs tracking-widest uppercase cursor-pointer flex items-center justify-center gap-2 shadow-sm"
          >
            <Search className="w-4 h-4 shrink-0 text-brand-accent" />
            Browse Apartments
          </button>
        </div>

        {/* Auxiliary helpful links */}
        <div className="pt-6 border-t border-gray-100 flex flex-wrap justify-center gap-6 text-[11px] font-mono text-gray-400">
          <button onClick={() => onNavigate('contact')} className="hover:text-primary flex items-center gap-1">
            <MapPin className="w-3 h-3 text-luxury-gold" />
            Connect Office
          </button>
          <span>•</span>
          <button onClick={() => onNavigate('faq')} className="hover:text-primary">
            Advisory FAQs
          </button>
        </div>

      </div>
    </div>
  );
}
