import React, { useState } from 'react';
import { TRAVEL_FAQS } from '../utils/seo';
import { ScreenId } from '../types/travel';
import { ChevronDown, HelpCircle, ArrowRight } from 'lucide-react';

interface TravelFaqSectionProps {
  onNavigate: (screen: ScreenId) => void;
  onOpenBookingModal: () => void;
}

export const TravelFaqSection: React.FC<TravelFaqSectionProps> = ({
  onNavigate,
  onOpenBookingModal,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="sri-lanka-travel-faq"
      aria-labelledby="faq-section-heading"
      className="py-16 bg-[#faf9f6] border-t border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.25em] text-[#a67b38]">
              <HelpCircle className="w-3.5 h-3.5" />
              SRI LANKA TRAVEL GUIDE
            </span>
            <h2
              id="faq-section-heading"
              className="font-heading text-3xl sm:text-4xl font-bold text-[#0f2d25] mt-2 leading-tight"
            >
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-gray-600 mt-3 leading-relaxed">
              Essential answers for planning your Sri Lanka luxury holiday, private chauffeur transfers, wildlife safaris, and boutique hotel stays with Ceylora Travels.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenBookingModal}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0f2d25] hover:bg-[#174236] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Plan Your Custom Trip</span>
                <ArrowRight className="w-4 h-4 text-[#d4a03a]" />
              </button>
              <a
                href="/explore-sri-lanka"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('explore');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-gray-300 hover:border-[#0f2d25] text-gray-700 hover:text-[#0f2d25] text-xs sm:text-sm font-semibold transition-colors"
              >
                Explore All 9 Provinces
              </a>
            </div>
          </div>

          {/* Right Expandable FAQ Accordion */}
          <div className="lg:col-span-8 space-y-3">
            {TRAVEL_FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className="bg-white rounded-xl border border-gray-200/80 overflow-hidden transition-shadow hover:shadow-sm"
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    >
                      <span className="font-heading font-bold text-base text-[#0f2d25] leading-snug">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#a67b38] flex-shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-0 text-sm text-gray-600 leading-relaxed border-t border-gray-100">
                      <p className="pt-3.5">{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
