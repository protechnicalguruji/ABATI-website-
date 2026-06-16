/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ShieldCheck, Scale, ArrowLeft, Cookie, Accessibility, ArrowRight, CornerDownRight } from 'lucide-react';

interface PrivacyTermsProps {
  type: 'privacy' | 'terms' | 'cookies' | 'accessibility';
  onGoBack: () => void;
}

export default function PrivacyTerms({ type, onGoBack }: PrivacyTermsProps) {
  const [activeTab, setActiveTab] = useState('');

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 120; // accounting for navigation header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Section configurations based on the selected legal page type
  const getPageConfig = () => {
    switch (type) {
      case 'privacy':
        return {
          title: 'Privacy Policy',
          subtitle: 'Global Data Protection & Privacy Protocols',
          icon: ShieldCheck,
          headline: 'How Abati protects, compiles, and secures your traveler credentials.',
          sections: [
            {
              id: 'collect',
              title: '1. Information We Collect',
              text: 'Abati compiles personal identify details essential for securing luxury lodgings. This comprises your full legal name, active email coordinates, telephone numbers, financial credentials for automated lock charges, and home address. When requested, we also record bespoke requests—including accessibility requirements, child travel cots, or specific allergy-safe room provisions.'
            },
            {
              id: 'use',
              title: '2. How Information Is Used',
              text: 'Your credentials are strictly applied to fulfill reservation entries, process billing securely, deliver personalized visual check-in manuals 48 hours prior to check-in, and adapt luxury services to match dietary or travel profiles. We also utilize aggregated search patterns to enhance our website performance and optimize digital layout flows.'
            },
            {
              id: 'cookies',
              title: '3. Cookies',
              text: 'We apply small digital cookies to remember your chosen travel dates, neighborhood selections, and custom visitor layout preferences. These cookies make browsing responsive and eliminate repetitive query inputs. Review our dedicated Cookie Policy inside the footer for options regarding cookie management blocks.'
            },
            {
              id: 'security',
              title: '4. Data Security',
              text: 'Our systems prioritize maximum data defense. All private online interactions are encrypted using high-grade secure layers (SSL/TLS protocols) before streaming to fully firewalled cloud networks. Access is limited to authorized senior hospitality administrators on a strict need-to-know basis. Credit card records are never permanently stored directly on our servers; they are fully managed by PCI-DSS compliant processing structures.'
            },
            {
              id: 'third-party',
              title: '5. Third-Party Services',
              text: 'Abati partners only with industry-leading, verified travel partners to satisfy reservations—including smart lock manufacturers, payment gateway operators, and premium cleaning coordinators. We strictly forbid these entities from employing your personal files for independent promotional campaigns.'
            },
            {
              id: 'communication',
              title: '6. Guest Communication',
              text: 'By booking a stay with Abati, you grant authorization to receive operational, high-priority notifications regarding your upcoming reservation. This includes your specific keyless door codes, localized parking card guidance, and emergency weather advice. Guests may opt-out of luxury dining and seasonal promotion newsletters at any time.'
            },
            {
              id: 'rights',
              title: '7. Your Rights',
              text: 'Depending on your jurisdiction of residency, you possess rights to inspect the personal data we retain, demand correction of invalid records, or enforce full permanent records wipeout following stay completion. To voice these inquiries, transmit a notice marked "Privacy Desk" directly to our office.'
            },
            {
              id: 'contact',
              title: '8. Contact Information',
              text: 'For queries regarding coordinates encryption, digital privacy controls, or to exercise administrative rights, please write to us at Abati Lodges Inc., Attn: Privacy Compliance, 145 NE 25th St, Miami, FL 33137, or email legal@abati.com.'
            }
          ]
        };
      case 'terms':
        return {
          title: 'Terms & Conditions',
          subtitle: 'Guest Rental Covenant & Operational Policy',
          icon: Scale,
          headline: 'Covenants, rules, and operational policies governing luxury short-term rentals.',
          sections: [
            {
              id: 'reservations',
              title: '1. Reservations',
              text: 'Direct reservation booking is finalized on our website. Stays remain tentative and subject to direct guest identity checks. You agree to submit a copy of government-issued credentials upon request. Stays are restricted to authorized number of travelers listed in the invoice.'
            },
            {
              id: 'payments',
              title: '2. Payments',
              text: 'Full lodging charges, cleaning fees, and applicable Miami resort taxes (13%) are collected upon booking approval. Secure check-in codes will only generate for fully reconciled invoices. We reserve the authorization to place a temporary security deposit block on your credit card for incidentals.'
            },
            {
              id: 'cancellation',
              title: '3. Cancellation Policy',
              text: 'Cancellations completed 14 or more days in advance of arrival receive a 100% refund. Cancellations between 7 and 13 days in advance receive a 50% refund. Cancellations made inside 7 days before check-in date are fully non-refundable. We strongly advise travelers to obtain luxury travel insurance packages.'
            },
            {
              id: 'guest-resp',
              title: '4. Guest Responsibilities',
              text: 'Guests agree to use Abati suites with care and respect. You are responsible for preserving all smart machines, premium furniture, bath linens, and custom layout artwork. Cleanliness is inspected immediately following check-out by our white-glove cleaning agents.'
            },
            {
              id: 'rules',
              title: '5. Property Rules',
              text: 'Strict community standards dictate quiet hours from 10:00 PM to 8:00 AM EST. Corporate commercial photography, house parties, loud gatherings, and unauthorized animals are strictly prohibited. Smells of smoke within the residences incur a mandatory structural cleaning charge of $500 USD.'
            },
            {
              id: 'liability',
              title: '6. Liability',
              text: 'Abati is not liable for structural amenity faults—including building elevator maintenance, neighborhood power outages, public water works, or loss of individual belongings. Guests agree to hold Abati harmless regarding any accidents or injuries occurring on the property.'
            },
            {
              id: 'damage',
              title: '7. Damage Policy',
              text: 'In the event of accidental damage—broken dishes, stained upholstery, or scratched surfaces—guests are requested to contact their VIP Concierge immediately. Structural repairs or deep art recovery costs are fully charged to the card on record.'
            },
            {
              id: 'refunds',
              title: '8. Refund Information',
              text: 'Refund entries are credited directly to the primary financial card used upon booking. Standard institutions take between 5 to 10 commercial business days to reconcile transaction records. Direct cash or alternative bank payouts are strictly unavailable.'
            },
            {
              id: 'force-majeure',
              title: '9. Force Majeure',
              text: 'Abati shall not be declared in default or liable for stay delays caused by Acts of God, including coastal natural disasters, cyclones, tropical hurricanes, regional state closures, epidemics, or structural blockades beyond our direct operational domain.'
            },
            {
              id: 'contact',
              title: '10. Contact',
              text: 'To obtain detailed legal interpretations or query rules, contact our operations office at Abati Hospitality, 145 NE 25th St, Miami, FL 33137, or phone our front desk at +1 (786) 882-7001.'
            }
          ]
        };
      case 'cookies':
        return {
          title: 'Cookie Policy',
          subtitle: 'Digital Tracking & Personal Preference Systems',
          icon: Cookie,
          headline: 'How we deploy cookies to ease layouts, prefill searches, and secure forms.',
          sections: [
            {
              id: 'types',
              title: 'Types of Cookies We Use',
              text: 'Abati uses three tiers of cookie cookies: Necessary Cookies (which secure user logins, protect active forms, and stream checkouts), Functional Cookies (which remember guest counts, selected Miami neighborhoods, and selected dates), and Performance Analytics (which track slow pages and loading patterns).'
            },
            {
              id: 'functional',
              title: 'Functional Prefill Cookies',
              text: 'These specific cookies cache date entries so when you tab from the home page screen to the Apartments portfolio, we auto-populate matching availability cards. No raw credit values or legal ID information are cached on these cookies.'
            },
            {
              id: 'consent',
              title: 'Managing Your Choices',
              text: 'Guests are free to block, purge, or configure cookies in their browser settings. However, note that blocking functional cookies might cause calendar errors or slow down page transitions across active suites.'
            }
          ]
        };
      case 'accessibility':
        return {
          title: 'Accessibility Statement',
          subtitle: 'Digital Equity & WCAG Compliance Standards',
          icon: Accessibility,
          headline: 'Ensuring luxury hospitality is fully navigable, digital-first, and inclusive.',
          sections: [
            {
              id: 'commitment',
              title: 'Our Commitment',
              text: 'Abati believes coastal luxury and elite experiences must be accessible to everyone, including guests with sensory, visual, motor, or cognitive limits. We design our online booking desks to be fully navigable via keyboard, screen reader machines, and responsive display layouts.'
            },
            {
              id: 'standards',
              title: 'WCAG 2.2 AA Compliance',
              text: 'We target and continuously audit our web channels against Web Content Accessibility Guidelines (WCAG) 2.2 Level AA requirements. This includes keeping high text contrast ratios (minimum 4.5:1), using descriptive ARIA tags, and ensuring form inputs are fully paired with logical tags.'
            },
            {
              id: 'feedback',
              title: 'Feedback',
              text: 'We welcome comments regarding digital barriers, accessibility problems, or improvements. If you encounter difficulties booking an apartment on our website, please notify us immediately so we can prioritize patches: accessibility@abati.com or call +1 (786) 882-7001.'
            }
          ]
        };
    }
  };

  const config = getPageConfig();
  const IconComponent = config.icon;

  return (
    <div className="w-full bg-background-soft py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Back navigation button */}
        <button
          id="btn-policy-back"
          onClick={onGoBack}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-primary border border-gray-150 hover:bg-slate-50 hover:scale-105 transition-all duration-300 rounded-full text-xs font-mono font-bold tracking-widest uppercase cursor-pointer shadow-sm mb-12"
        >
          <ArrowLeft className="w-4 h-4 text-brand-accent shrink-0" />
          Return to Home
        </button>

        {/* Page Hero Header block */}
        <div className="text-center md:text-left max-w-4xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-accent/10 border border-brand-accent/20 rounded-full text-xs font-semibold tracking-wider text-brand-accent uppercase font-mono max-w-fit mx-auto md:mx-0">
            <IconComponent className="w-3.5 h-3.5 shrink-0" />
            <span>{config.subtitle}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-black tracking-tight text-primary">
            {config.title}
          </h1>
          <p className="text-gray-400 text-sm sm:text-base font-light max-w-2xl leading-relaxed">
            {config.headline}
          </p>
        </div>

        {/* Two Column Layout: Sidebar + Narrative Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* EASY NAVIGATION SIDEBAR (Sticky layout for large screen) */}
          <aside className="lg:col-span-4 bg-white border border-gray-100 p-6 rounded-3xl shadow-sm lg:sticky lg:top-28 space-y-6">
            <div className="border-b border-gray-100 pb-3">
              <h3 className="text-xs font-mono uppercase tracking-widest text-primary font-bold">
                Document Sections
              </h3>
              <p className="text-[10px] text-gray-400 font-light mt-0.5">
                Quick jump to specific legal protocols.
              </p>
            </div>

            <nav className="flex flex-col gap-1">
              {config.sections.map((sect) => {
                const isActive = activeTab === sect.id;
                return (
                  <button
                    key={sect.id}
                    onClick={() => scrollToSection(sect.id)}
                    className={`flex items-center gap-2 text-left py-2.5 px-3.5 rounded-xl text-xs font-mono tracking-wide uppercase transition-all max-w-full duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-primary text-white font-bold'
                        : 'text-gray-500 hover:text-primary hover:bg-slate-50'
                    }`}
                  >
                    <CornerDownRight className={`w-3 h-3 shrink-0 ${isActive ? 'text-luxury-gold' : 'text-gray-300'}`} />
                    <span className="truncate">{sect.title.replace(/^\d+\.\s*/, '')}</span>
                  </button>
                );
              })}
            </nav>

            <div className="bg-slate-50 rounded-2xl p-4.5 border border-slate-100 text-center space-y-3">
              <h4 className="text-[11px] font-mono font-bold uppercase text-primary">
                Need Fast Clarification?
              </h4>
              <p className="text-[10px] text-gray-500 font-light leading-relaxed">
                Our operations counsels are available to interpret residency covenants and secure travel records.
              </p>
              <a
                href="mailto:legal@abati.com"
                className="inline-flex items-center gap-1 text-[10px] font-mono font-bold tracking-wider text-brand-accent hover:underline uppercase"
              >
                legal@abati.com <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </aside>

          {/* MAIN NARRATIVE CONTENT */}
          <div className="lg:col-span-8 bg-white border border-gray-150 rounded-3xl p-6 sm:p-12 shadow-sm space-y-12">
            
            <div className="border-b border-gray-100 pb-4 text-xs font-mono text-gray-400 flex flex-wrap justify-between items-center gap-4">
              <span>Jurisdiction: Miami, Dade County, Florida, USA</span>
              <span>Effective Date: June 16, 2026</span>
            </div>

            <div className="space-y-12 divide-y divide-gray-100">
              {config.sections.map((sect, sIdx) => (
                <div
                  key={sect.id}
                  id={sect.id}
                  className={`pt-10 first:pt-0 space-y-4 transition-all duration-300 ${
                    activeTab === sect.id ? 'bg-slate-50/50 p-4 rounded-2xl border-l-4 border-brand-accent' : ''
                  }`}
                >
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-primary tracking-tight">
                    {sect.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 font-light leading-relaxed whitespace-pre-line">
                    {sect.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Ending covenant seal */}
            <div className="pt-8 border-t border-gray-100 text-center">
              <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">
                Official Document Seal of Abati Lodges Inc.
              </span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
