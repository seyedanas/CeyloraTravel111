/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustValueStrip } from './components/TrustValueStrip';
import { PopularExperiences } from './components/PopularExperiences';
import { Footer } from './components/Footer';
import { HotelsScreen } from './components/screens/HotelsScreen';
import { ExploreSriLankaScreen } from './components/screens/ExploreSriLankaScreen';
import { ToursScreen } from './components/screens/ToursScreen';
import { TransportScreen } from './components/screens/TransportScreen';
import { AboutScreen } from './components/screens/AboutScreen';
import { ContactScreen } from './components/screens/ContactScreen';
import { BookingModal } from './components/BookingModal';
import { ExperienceDetailModal } from './components/ExperienceDetailModal';
import { SearchModal } from './components/SearchModal';
import { ReviewsSection } from './components/ReviewsSection';
import { ReviewModal } from './components/ReviewModal';
import { TravelFaqSection } from './components/TravelFaqSection';
import { CurrencyCode, ScreenId, ExperienceItem, HotelItem, ActiveTab, ReviewItem } from './types/travel';
import { getWhatsAppUrl, CEYLORA_WHATSAPP_DISPLAY } from './data/travelData';
import {
  loadStoredReviews,
  saveStoredReviews,
  loadHelpfulIds,
  saveHelpfulIds,
} from './data/reviewsData';
import {
  SCREEN_SEO,
  applyDynamicSeo,
  getScreenFromPathname,
} from './utils/seo';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>(() =>
    typeof window !== 'undefined' ? getScreenFromPathname(window.location.pathname) : 'home'
  );
  const [currency, setCurrency] = useState<CurrencyCode>('LKR');

  // Modals state
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingModalType, setBookingModalType] = useState('Tours & Experiences');
  const [bookingModalItem, setBookingModalItem] = useState('');

  const [selectedExperience, setSelectedExperience] = useState<ExperienceItem | null>(null);
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  // Traveler reviews state
  const [reviews, setReviews] = useState<ReviewItem[]>(() => loadStoredReviews());
  const [helpfulIds, setHelpfulIds] = useState<string[]>(() => loadHelpfulIds());
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [editingReview, setEditingReview] = useState<ReviewItem | null>(null);
  const [highlightedReviewId, setHighlightedReviewId] = useState<string | null>(null);

  const navigateTo = (screen: ScreenId) => {
    setSelectedExperience(null);
    setActiveScreen(screen);
    const nextPath = SCREEN_SEO[screen]?.path || '/';
    if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
      window.history.pushState({ screen }, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handlePopState = () => {
      setSelectedExperience(null);
      setActiveScreen(getScreenFromPathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    applyDynamicSeo({
      screen: activeScreen,
      selectedExperience,
      reviews,
    });
  }, [activeScreen, selectedExperience, reviews]);

  const handleHeroSearch = (params: {
    tab: ActiveTab;
    destination: string;
    checkIn: string;
    checkOut: string;
    guests: number;
  }) => {
    if (params.tab === 'hotels') {
      navigateTo('hotels');
    } else if (params.tab === 'transport') {
      navigateTo('transport');
    } else {
      navigateTo('tours');
    }
  };

  const handleOpenBooking = (type = 'Tours & Experiences', itemName = '') => {
    setBookingModalType(type);
    setBookingModalItem(itemName);
    setBookingModalOpen(true);
  };

  const handleBookHotel = (hotel: HotelItem) => {
    handleOpenBooking('Hotels & Villas', hotel.name);
  };

  const handleBookExperience = (exp: ExperienceItem) => {
    handleOpenBooking('Tours & Experiences', exp.title);
  };

  const handleBookPlace = (placeName: string, category = 'Tours & Experiences') => {
    handleOpenBooking(category, placeName);
  };

  const handleOpenAddReview = () => {
    setEditingReview(null);
    setReviewModalOpen(true);
  };

  const handleEditReview = (review: ReviewItem) => {
    setEditingReview(review);
    setReviewModalOpen(true);
  };

  const handleSubmitReview = (review: ReviewItem, isEdit: boolean) => {
    setReviews((prev) => {
      const next = isEdit
        ? prev.map((item) => (item.id === review.id ? review : item))
        : [review, ...prev];
      saveStoredReviews(next);
      return next;
    });
    setHighlightedReviewId(review.id);
  };

  const handleDeleteReview = (reviewId: string) => {
    setReviews((prev) => {
      const next = prev.filter((item) => item.id !== reviewId);
      saveStoredReviews(next);
      return next;
    });
    if (highlightedReviewId === reviewId) {
      setHighlightedReviewId(null);
    }
  };

  const handleToggleHelpful = (reviewId: string) => {
    const alreadyHelpful = helpfulIds.includes(reviewId);
    const nextHelpfulIds = alreadyHelpful
      ? helpfulIds.filter((id) => id !== reviewId)
      : [...helpfulIds, reviewId];

    setHelpfulIds(nextHelpfulIds);
    saveHelpfulIds(nextHelpfulIds);

    setReviews((prev) => {
      const next = prev.map((item) =>
        item.id === reviewId
          ? {
              ...item,
              helpfulCount: Math.max(0, item.helpfulCount + (alreadyHelpful ? -1 : 1)),
            }
          : item
      );
      saveStoredReviews(next);
      return next;
    });
  };

  const handleViewPublishedReview = (reviewId: string) => {
    setHighlightedReviewId(reviewId);
    if (activeScreen !== 'home') {
      setActiveScreen('home');
      if (typeof window !== 'undefined' && window.location.pathname !== '/') {
        window.history.pushState({ screen: 'home' }, '', '/');
      }
    }
    window.setTimeout(() => {
      const el = document.getElementById('traveler-reviews-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800 font-sans">
      {/* Universal Header with Navigation, Socials, Currency Selector */}
      <Header
        activeScreen={activeScreen}
        onNavigate={navigateTo}
        currency={currency}
        onCurrencyChange={setCurrency}
        onOpenBookingModal={() => handleOpenBooking('Custom Travel Package', 'Tailor-Made Sri Lanka Tour')}
        onOpenSearchModal={() => setSearchModalOpen(true)}
        onOpenReviewModal={handleOpenAddReview}
      />

      {/* Main Content Area based on Active Screen */}
      <main className="flex-grow">
        {activeScreen === 'home' && (
          <>
            {/* Exact replica of the screenshot hero */}
            <Hero
              onSearch={handleHeroSearch}
              onNavigate={navigateTo}
            />

            {/* 5-Item Value & Trust Strip */}
            <TrustValueStrip />

            {/* 6 Popular Experience Cards */}
            <PopularExperiences
              onNavigate={navigateTo}
              onSelectExperience={(exp) => setSelectedExperience(exp)}
              onBookPlace={handleBookPlace}
            />

            {/* Traveler Reviews & Add Review Dashboard Section */}
            <ReviewsSection
              reviews={reviews}
              helpfulIds={helpfulIds}
              highlightedReviewId={highlightedReviewId}
              onOpenAddReview={handleOpenAddReview}
              onEditReview={handleEditReview}
              onDeleteReview={handleDeleteReview}
              onToggleHelpful={handleToggleHelpful}
            />

            {/* Sri Lanka Travel FAQ Section (matches FAQPage Schema) */}
            <TravelFaqSection
              onNavigate={navigateTo}
              onOpenBookingModal={() =>
                handleOpenBooking('Custom Travel Package', 'Tailor-Made Sri Lanka Tour')
              }
            />
          </>
        )}

        {activeScreen === 'explore' && (
          <ExploreSriLankaScreen
            onNavigate={navigateTo}
            onSelectExperience={(exp) => setSelectedExperience(exp)}
            onBookExperience={handleBookExperience}
            onBookPlace={handleBookPlace}
          />
        )}

        {activeScreen === 'hotels' && (
          <HotelsScreen
            currency={currency}
            onBookHotel={handleBookHotel}
            onBookPlace={handleBookPlace}
          />
        )}

        {activeScreen === 'tours' && (
          <ToursScreen
            currency={currency}
            onBookExperience={handleBookExperience}
            onSelectExperience={(exp) => setSelectedExperience(exp)}
            onBookPlace={handleBookPlace}
          />
        )}

        {activeScreen === 'transport' && (
          <TransportScreen
            currency={currency}
            onOpenBookingModal={(prefill) => handleOpenBooking('Transport & Transfers', prefill || 'Airport Transfer')}
          />
        )}

        {activeScreen === 'about' && (
          <AboutScreen
            onNavigate={navigateTo}
            onOpenBookingModal={() => handleOpenBooking('Custom Travel Package', 'Bespoke Sri Lanka Holiday')}
          />
        )}

        {activeScreen === 'contact' && (
          <ContactScreen />
        )}
      </main>

      {/* Universal Footer */}
      <Footer
        onNavigate={navigateTo}
        onOpenBookingModal={() => handleOpenBooking('Custom Travel Package', 'General Inquiry')}
      />

      {/* Interactive Booking Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        currency={currency}
        initialType={bookingModalType}
        initialItemName={bookingModalItem}
      />

      {/* Experience Detail Modal */}
      {selectedExperience && (
        <ExperienceDetailModal
          key={selectedExperience.id}
          experience={selectedExperience}
          onClose={() => setSelectedExperience(null)}
          currency={currency}
          onBook={handleBookExperience}
        />
      )}

      {/* Quick Search Modal */}
      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        currency={currency}
        onSelectExperience={(exp) => setSelectedExperience(exp)}
        onSelectHotel={handleBookHotel}
        onNavigate={navigateTo}
      />

      {/* Interactive Add / Edit Review Modal */}
      <ReviewModal
        isOpen={reviewModalOpen}
        onClose={() => {
          setReviewModalOpen(false);
          setEditingReview(null);
        }}
        onSubmitReview={handleSubmitReview}
        editingReview={editingReview}
        onViewPublishedReview={handleViewPublishedReview}
      />

      {/* Floating WhatsApp Quick Connect Button */}
      <aside aria-label="WhatsApp Quick Connect" className="fixed bottom-6 right-6 z-50">
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Connect on WhatsApp (${CEYLORA_WHATSAPP_DISPLAY})`}
          className="flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white px-4 py-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 group cursor-pointer border-2 border-white/80"
          title={`Chat with Ceylora Travels on WhatsApp (${CEYLORA_WHATSAPP_DISPLAY})`}
        >
          <span className="relative flex items-center justify-center">
            <i className="fa-brands fa-whatsapp text-2xl text-white"></i>
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
            </span>
          </span>
          <span className="hidden sm:inline font-bold text-xs tracking-wide">
            {CEYLORA_WHATSAPP_DISPLAY}
          </span>
        </a>
      </aside>
    </div>
  );
}
