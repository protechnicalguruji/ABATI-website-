/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, MouseEvent } from 'react';
import { Camera, Eye, X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { GalleryItem } from '../types';
import { GALLERY_ITEMS } from '../data';

export default function GalleryView() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);
  
  // Custom list of the 10 categories user requested
  const categories = [
    'All',
    'Living Rooms',
    'Bedrooms',
    'Kitchens',
    'Bathrooms',
    'Balconies',
    'Pools',
    'Gym',
    'Miami Views',
    'Exterior',
    'Lifestyle'
  ];

  const filteredItems = GALLERY_ITEMS.filter(item => {
    if (selectedCategory === 'All') return true;
    return item.category === selectedCategory;
  });

  // Find index of photo inside current filter to support back/forward inside Lightbox
  const getIndexInFilter = (id: string) => {
    return filteredItems.findIndex(item => item.id === id);
  };

  const handleNextPhoto = (e: MouseEvent) => {
    e.stopPropagation();
    if (!activePhoto) return;
    const currentIdx = getIndexInFilter(activePhoto.id);
    const nextIdx = (currentIdx + 1) % filteredItems.length;
    setActivePhoto(filteredItems[nextIdx]);
  };

  const handlePrevPhoto = (e: MouseEvent) => {
    e.stopPropagation();
    if (!activePhoto) return;
    const currentIdx = getIndexInFilter(activePhoto.id);
    const prevIdx = (currentIdx - 1 + filteredItems.length) % filteredItems.length;
    setActivePhoto(filteredItems[prevIdx]);
  };

  return (
    <div id="gallery-page-view" className="w-full py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      
      {/* Title */}
      <div className="text-center">
        <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold font-mono flex items-center justify-center gap-1.5 mb-2">
          <Camera className="w-3.5 h-3.5 text-luxury-gold animate-pulse" />
          The Abati Visual Journal
        </span>
        <h2 className="text-3xl md:text-5xl font-serif font-semibold tracking-tight text-primary">
          Immerse Yourself in Miami Refinement
        </h2>
        <p className="mt-3 text-gray-500 max-w-2xl mx-auto text-sm sm:text-base font-light">
          Let your memories start here. Browse high-fidelity captures of our tailored interior setups, coastal pools, and the surrounding bright vistas that define the Abati lifestyle.
        </p>
      </div>

      {/* Categories Bar */}
      <div 
        id="gallery-categories-scroller" 
        className="flex overflow-x-auto scroller-hidden items-center justify-start md:justify-center gap-2 pb-4 border-b border-gray-50"
      >
        {categories.map((category) => (
          <button
            key={category}
            id={`gallery-cat-${category.toLowerCase().replace(' ', '-')}`}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-xs font-medium tracking-wider uppercase transition-all whitespace-nowrap ${
              selectedCategory === category
                ? 'bg-primary text-white shadow-md shadow-gray-200'
                : 'bg-white text-gray-600 hover:bg-slate-50 border border-gray-150'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Masonry-like dynamic responsive grid */}
      <div id="gallery-masonry-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <div
              key={item.id}
              id={`gallery-card-${item.id}`}
              onClick={() => setActivePhoto(item)}
              className="group relative cursor-pointer aspect-square bg-slate-100 overflow-hidden rounded-2xl border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              {/* Image */}
              <img
                src={item.imageUrl}
                alt={item.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Hover overlay details */}
              <div className="absolute inset-0 bg-primary/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white text-left">
                <span className="text-[10px] uppercase tracking-widest font-mono text-luxury-gold mb-1">
                  {item.category}
                </span>
                <h4 className="text-lg font-serif font-semibold text-white tracking-tight flex items-center gap-1.5">
                  {item.title}
                  <Eye className="w-4 h-4 text-brand-accent scale-75 group-hover:scale-100 transition-transform" />
                </h4>
                <p className="text-xs text-gray-200 mt-1 lines-clamp-2 leading-relaxed font-light">
                  {item.description}
                </p>
                <div className="absolute top-4 right-4 p-2 bg-white/10 backdrop-blur-md rounded-full text-white/80 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-1 sm:col-span-2 lg:col-span-3 text-center py-20 bg-zinc-50 rounded-2xl border-2 border-dashed border-zinc-200">
            <h4 className="text-lg font-serif font-bold text-gray-600">Captured Suites Coming Soon</h4>
            <p className="text-xs text-gray-400 mt-1">We are actively photographing additional master suites for the {selectedCategory} collection.</p>
            <button
              onClick={() => setSelectedCategory('All')}
              className="mt-4 px-4 py-2 bg-primary text-white text-[10px] font-mono uppercase tracking-widest rounded-full hover:bg-brand-accent transition-all"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Highly Immersive Lightbox Modal with Fullscreen navigation capabilities */}
      {activePhoto && (
        <div
          id="gallery-photo-inspector"
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 cursor-zoom-out select-none"
        >
          {/* Header Controls */}
          <div className="flex justify-between items-center w-full max-w-7xl mx-auto py-2 z-10">
            <span className="text-xs font-mono text-gray-400">
              Viewing Category: <span className="text-white font-bold">{activePhoto.category}</span>
            </span>
            <button
              id="btn-close-gallery-inspector"
              onClick={() => setActivePhoto(null)}
              className="p-3 bg-white/10 hover:bg-white text-white hover:text-primary transition-all rounded-full cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Core Slider Row */}
          <div className="flex items-center justify-between w-full max-w-7xl mx-auto my-auto relative">
            
            {/* Left Nav Button */}
            <button
              onClick={handlePrevPhoto}
              className="absolute left-2 md:left-4 p-3 bg-white/10 hover:bg-white hover:text-primary text-white rounded-full transition-all z-10 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Middle Main Visual */}
            <div className="mx-auto max-w-4xl max-h-[70vh] flex items-center justify-center p-2">
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="max-h-[65vh] max-w-full rounded-xl object-contain shadow-2xl border border-white/5 animate-fade-in"
              />
            </div>

            {/* Right Nav Button */}
            <button
              onClick={handleNextPhoto}
              className="absolute right-2 md:right-4 p-3 bg-white/10 hover:bg-white hover:text-primary text-white rounded-full transition-all z-10 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Footer Metadata Capture and indicators */}
          <div className="w-full max-w-2xl mx-auto text-center space-y-2 pb-6 z-10 text-white">
            <h4 className="text-xl sm:text-2xl font-serif text-white tracking-tight">{activePhoto.title}</h4>
            <p className="text-xs text-gray-400 font-light max-w-lg mx-auto leading-relaxed">
              {activePhoto.description}
            </p>
            <div className="flex items-center justify-center gap-1.5 pt-2">
              {filteredItems.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePhoto(item);
                  }}
                  className={`h-1 rounded-full transition-all ${
                    activePhoto.id === item.id ? 'bg-luxury-gold w-6' : 'bg-white/20 w-1.5'
                  }`}
                />
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
