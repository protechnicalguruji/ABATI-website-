/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, MessageSquare, PhoneCall } from 'lucide-react';
import { FAQS } from '../data';

interface FaqSectionProps {
  onContactClick: () => void;
}

export default function FaqSection({ onContactClick }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    if (openIndex === idx) {
      setOpenIndex(null);
    } else {
      setOpenIndex(idx);
    }
  };

  return (
    <div className="w-full py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      {/* Head */}
      <div className="text-center mb-16">
        <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold font-mono flex items-center justify-center gap-1.5 mb-2">
          <HelpCircle className="w-3.5 h-3.5 text-luxury-gold" />
          General Guest Advisory
        </span>
        <h2 className="text-3xl md:text-5xl font-serif font-semibold tracking-tight text-primary">
          Frequently Answered Inquiries
        </h2>
        <p className="mt-3 text-gray-500 text-sm sm:text-base font-light max-w-xl mx-auto">
          Need details regarding luxury check-ins, security deposits, standard configurations, or booking refunds? We have gathered answers to help plan your Miami stay.
        </p>
      </div>

      {/* Accordion List */}
      <div id="faq-accordions-list" className="space-y-4">
        {FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              id={`faq-item-${idx}`}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm"
            >
              <button
                id={`btn-toggle-faq-${idx}`}
                onClick={() => toggleAccordion(idx)}
                className="w-full flex items-center justify-between p-5 text-left font-serif font-semibold text-primary transition-colors hover:text-brand-accent cursor-pointer text-sm sm:text-base"
              >
                <span>{faq.question}</span>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-brand-accent shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
                )}
              </button>

              <div
                id={`faq-answer-container-${idx}`}
                className={`transition-all duration-300 ease-in-out ${
                  isOpen ? 'max-h-80 border-t border-gray-50 p-5' : 'max-h-0'
                } overflow-hidden`}
              >
                <p className="text-xs sm:text-sm text-gray-500 font-light leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA Box at Bottom */}
      <div className="bg-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-100 mt-16 text-center grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="text-left space-y-2">
          <h4 className="text-lg font-serif font-semibold text-primary">Still have unresolved requests?</h4>
          <p className="text-xs text-gray-500 leading-relaxed font-light">
            Our local reservation assistants are available around the clock to organize custom stays, yacht charters, or long-stay corporate bookings.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-end">
          <button
            id="btn-faq-contact-us"
            onClick={onContactClick}
            className="px-5 py-2.5 bg-primary text-white text-xs font-semibold tracking-wider uppercase rounded-full hover:bg-brand-accent transition-colors flex items-center justify-center gap-1.5"
          >
            <MessageSquare className="w-3.5 h-3.5 text-luxury-gold" />
            Submit Inquiry
          </button>
          
          <a
            id="btn-faq-phone"
            href="tel:+17868827001"
            className="px-5 py-2.5 bg-white border border-gray-200 text-gray-700 text-xs font-semibold tracking-wider uppercase rounded-full hover:bg-gray-50 transition-colors flex items-center justify-center gap-1.5"
          >
            <PhoneCall className="w-3.5 h-3.5 text-brand-accent" />
            +1 (786) 882-7001
          </a>
        </div>
      </div>
    </div>
  );
}
