import React, { useMemo, useState } from 'react';
import { ReviewCategory, ReviewItem } from '../types/travel';
import { REVIEW_CATEGORIES } from '../data/reviewsData';
import {
  Star,
  PlusCircle,
  ThumbsUp,
  BadgeCheck,
  MapPin,
  Pencil,
  Trash2,
  X,
  SlidersHorizontal,
  MessageSquarePlus,
  Users,
} from 'lucide-react';

interface ReviewsSectionProps {
  reviews: ReviewItem[];
  helpfulIds: string[];
  highlightedReviewId?: string | null;
  onOpenAddReview: () => void;
  onEditReview: (review: ReviewItem) => void;
  onDeleteReview: (reviewId: string) => void;
  onToggleHelpful: (reviewId: string) => void;
}

type SortOption = 'newest' | 'highest' | 'helpful';

function formatTravelDate(ym: string): string {
  if (!ym) return '';
  const [year, month] = ym.split('-');
  const monthNum = Number(month);
  if (!year || !monthNum || monthNum < 1 || monthNum > 12) return ym;
  const monthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  return `${monthNames[monthNum - 1]} ${year}`;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'CT';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  reviews,
  helpfulIds,
  highlightedReviewId,
  onOpenAddReview,
  onEditReview,
  onDeleteReview,
  onToggleHelpful,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ReviewCategory>('All');
  const [selectedStarFilter, setSelectedStarFilter] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<string | null>(null);

  const stats = useMemo(() => {
    const total = reviews.length;
    if (total === 0) {
      return {
        total: 0,
        average: '0.0',
        recommendPercent: 100,
        counts: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } as Record<number, number>,
      };
    }
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    const recommendCount = reviews.filter((r) => r.wouldRecommend).length;
    const counts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    for (const r of reviews) {
      const rounded = Math.min(5, Math.max(1, Math.round(r.rating)));
      counts[rounded] = (counts[rounded] || 0) + 1;
    }
    return {
      total,
      average: (sum / total).toFixed(1),
      recommendPercent: Math.round((recommendCount / total) * 100),
      counts,
    };
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    let list = [...reviews];
    if (selectedCategory !== 'All') {
      list = list.filter((r) => r.category === selectedCategory);
    }
    if (selectedStarFilter !== null) {
      list = list.filter((r) => Math.round(r.rating) === selectedStarFilter);
    }
    if (sortBy === 'newest') {
      list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (sortBy === 'highest') {
      list.sort((a, b) => b.rating - a.rating || b.helpfulCount - a.helpfulCount);
    } else if (sortBy === 'helpful') {
      list.sort((a, b) => b.helpfulCount - a.helpfulCount);
    }
    return list;
  }, [reviews, selectedCategory, selectedStarFilter, sortBy]);

  return (
    <section
      id="traveler-reviews-section"
      className="py-16 bg-white border-t border-gray-100"
      data-purpose="traveler-reviews"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header with Primary Add Review Button */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#a67b38]">
              VERIFIED GUEST STORIES
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0f2d25] mt-1">
              Traveler Reviews &amp; Ratings
            </h2>
            <p className="text-sm text-gray-500 mt-1.5 max-w-2xl">
              Real impressions from guests who explored Sri Lanka with Ceylora Travels. Share your own journey and help fellow travelers plan with confidence.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAddReview}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0f2d25] hover:bg-[#174236] text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer whitespace-nowrap self-start md:self-auto"
          >
            <PlusCircle className="w-4 h-4 text-[#d4a03a]" />
            <span>Add Review</span>
          </button>
        </div>

        {/* Rating Summary & Breakdown Dashboard Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#faf9f6] border border-[#ece6da] rounded-2xl p-6 sm:p-7 mb-8">
          {/* Overall Score */}
          <div className="lg:col-span-4 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#e5dfd2] pb-5 lg:pb-0 lg:pr-6">
            <div>
              <div className="flex items-baseline gap-3">
                <span className="font-heading text-5xl font-bold text-[#0f2d25]">
                  {stats.average}
                </span>
                <div>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= Math.round(Number(stats.average))
                            ? 'fill-[#d4a03a] text-[#d4a03a]'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Based on <strong className="text-gray-800">{stats.total}</strong> traveler{' '}
                    {stats.total === 1 ? 'review' : 'reviews'}
                  </p>
                </div>
              </div>

              <div className="mt-4 inline-flex items-center gap-2 text-xs text-[#0f2d25] bg-white border border-[#e5dfd2] px-3 py-1.5 rounded-lg">
                <BadgeCheck className="w-4 h-4 text-emerald-700" />
                <span>
                  <strong>{stats.recommendPercent}%</strong> of guests recommend Ceylora Travels
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenAddReview}
              className="mt-5 inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg bg-[#a67b38] hover:bg-[#90682b] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>Write Your Review</span>
            </button>
          </div>

          {/* Interactive 5-Star to 1-Star Distribution Bars */}
          <div className="lg:col-span-8 flex flex-col justify-center space-y-2.5">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-600">
                Rating Breakdown
              </span>
              {selectedStarFilter !== null && (
                <button
                  type="button"
                  onClick={() => setSelectedStarFilter(null)}
                  className="text-xs font-semibold text-[#a67b38] hover:text-[#0f2d25] cursor-pointer"
                >
                  Clear {selectedStarFilter}-star filter
                </button>
              )}
            </div>

            {[5, 4, 3, 2, 1].map((star) => {
              const count = stats.counts[star] || 0;
              const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
              const isSelected = selectedStarFilter === star;
              return (
                <button
                  key={star}
                  type="button"
                  onClick={() => setSelectedStarFilter(isSelected ? null : star)}
                  className={`w-full flex items-center gap-3 px-2 py-1 rounded-lg transition-colors cursor-pointer text-left ${
                    isSelected ? 'bg-[#0f2d25]/8 ring-1 ring-[#0f2d25]/25' : 'hover:bg-white'
                  }`}
                  title={`Filter by ${star}-star reviews`}
                >
                  <span className="w-14 text-xs font-semibold text-gray-700 flex items-center gap-1 flex-shrink-0">
                    {star}
                    <Star className="w-3.5 h-3.5 fill-[#d4a03a] text-[#d4a03a]" />
                  </span>
                  <div className="flex-grow h-2.5 bg-gray-200/80 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0f2d25] rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-16 text-right text-xs text-gray-500 tabular-nums flex-shrink-0">
                    {count} ({pct}%)
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter & Sort Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7 pb-4 border-b border-gray-100">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                selectedCategory === 'All'
                  ? 'bg-[#0f2d25] text-white border-[#0f2d25]'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-[#0f2d25]/40'
              }`}
            >
              All ({reviews.length})
            </button>
            {REVIEW_CATEGORIES.map((cat) => {
              const catCount = reviews.filter((r) => r.category === cat).length;
              if (catCount === 0 && selectedCategory !== cat) return null;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer border ${
                    selectedCategory === cat
                      ? 'bg-[#0f2d25] text-white border-[#0f2d25] font-semibold'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-[#0f2d25]/40'
                  }`}
                >
                  {cat} ({catCount})
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <SlidersHorizontal className="w-4 h-4 text-gray-400" />
            <label htmlFor="review-sort" className="text-xs font-medium text-gray-500">
              Sort:
            </label>
            <select
              id="review-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="text-xs font-semibold text-gray-800 bg-white border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#0f2d25] cursor-pointer"
            >
              <option value="newest">Most Recent</option>
              <option value="highest">Highest Rated</option>
              <option value="helpful">Most Helpful</option>
            </select>
          </div>
        </div>

        {/* Reviews Grid */}
        {filteredReviews.length === 0 ? (
          <div className="text-center py-14 bg-[#faf9f6] rounded-2xl border border-dashed border-gray-200">
            <Star className="w-9 h-9 text-[#d4a03a] mx-auto mb-3 opacity-80" />
            <h3 className="font-heading text-xl font-bold text-[#0f2d25]">
              No reviews match this filter yet
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-1 mb-5">
              Try clearing your filters or be the first to review this experience.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedStarFilter(null);
                }}
                className="px-4 py-2 rounded-lg border border-gray-300 text-xs font-semibold text-gray-700 hover:bg-white cursor-pointer"
              >
                Reset Filters
              </button>
              <button
                type="button"
                onClick={onOpenAddReview}
                className="px-5 py-2 rounded-lg bg-[#a67b38] hover:bg-[#90682b] text-white text-xs font-semibold cursor-pointer"
              >
                Add Review
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReviews.map((review) => {
              const isHelpful = helpfulIds.includes(review.id);
              const isHighlighted = highlightedReviewId === review.id;
              const isDeleting = confirmDeleteId === review.id;

              return (
                <article
                  key={review.id}
                  className={`bg-white rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 border ${
                    isHighlighted
                      ? 'border-[#a67b38] ring-2 ring-[#a67b38]/25 shadow-lg'
                      : 'border-gray-200/80 hover:border-[#a67b38]/40 card-shadow hover:shadow-md'
                  }`}
                >
                  <div>
                    {/* Reviewer Top Row */}
                    <div className="flex items-start justify-between gap-3 mb-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#0f2d25] text-[#f3dfb8] font-bold text-xs flex items-center justify-center flex-shrink-0">
                          {getInitials(review.reviewerName)}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <h3 className="text-sm font-bold text-gray-900 leading-tight">
                              {review.reviewerName}
                            </h3>
                            {review.verified && (
                              <BadgeCheck
                                className="w-4 h-4 text-emerald-600 flex-shrink-0"
                                aria-label="Verified Traveler"
                              />
                            )}
                          </div>
                          <p className="text-[11px] text-gray-500 mt-0.5">
                            {review.reviewerLocation}
                            {review.travelDate ? ` • ${formatTravelDate(review.travelDate)}` : ''}
                          </p>
                        </div>
                      </div>

                      {/* Star Score */}
                      <div className="flex items-center gap-0.5 bg-[#faf7f2] border border-[#ece2cf] px-2 py-1 rounded-md flex-shrink-0">
                        <Star className="w-3.5 h-3.5 fill-[#d4a03a] text-[#d4a03a]" />
                        <span className="text-xs font-bold text-[#0f2d25]">
                          {review.rating}.0
                        </span>
                      </div>
                    </div>

                    {/* Experience & Meta */}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#a67b38] font-semibold mb-2.5">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {review.experienceName}
                      </span>
                      <span className="text-gray-300">|</span>
                      <span className="text-gray-500 font-medium inline-flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {review.travelerType}
                      </span>
                    </div>

                    {/* Review Headline & Body */}
                    <h4 className="font-heading font-bold text-base text-[#0f2d25] leading-snug">
                      {review.title}
                    </h4>
                    <p className="text-xs sm:text-[13px] text-gray-600 mt-2 leading-relaxed">
                      {review.comment}
                    </p>

                    {/* Sub-Rating Summary if present */}
                    {(review.serviceRating || review.experienceRating || review.valueRating) && (
                      <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-gray-100 text-[11px] text-gray-500">
                        <div>
                          <span className="block text-[10px] uppercase tracking-wider text-gray-400">
                            Hospitality
                          </span>
                          <span className="font-bold text-gray-800">
                            {review.serviceRating ?? review.rating}/5
                          </span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase tracking-wider text-gray-400">
                            Experience
                          </span>
                          <span className="font-bold text-gray-800">
                            {review.experienceRating ?? review.rating}/5
                          </span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase tracking-wider text-gray-400">
                            Value
                          </span>
                          <span className="font-bold text-gray-800">
                            {review.valueRating ?? review.rating}/5
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Attached Photos */}
                    {review.photos && review.photos.length > 0 && (
                      <div className="flex items-center gap-2 mt-4">
                        {review.photos.map((photo, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setLightboxPhoto(photo)}
                            className="w-16 h-16 rounded-lg overflow-hidden border border-gray-200 hover:opacity-90 transition-opacity cursor-pointer"
                            title="View full photo"
                          >
                            <img
                              src={photo}
                              alt={`${review.experienceName} traveler photo ${idx + 1}`}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Card Footer: Helpful + Edit/Delete for User's Own Reviews */}
                  <div className="mt-5 pt-3.5 border-t border-gray-100 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleHelpful(review.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        isHelpful
                          ? 'bg-[#0f2d25] text-white'
                          : 'bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-[#0f2d25]'
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>Helpful ({review.helpfulCount})</span>
                    </button>

                    {review.isUserSubmitted ? (
                      isDeleting ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteReview(review.id);
                              setConfirmDeleteId(null);
                            }}
                            className="px-2.5 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white text-[11px] font-semibold cursor-pointer"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2 py-1 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700 text-[11px] font-medium cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onEditReview(review)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#0f2d25] hover:bg-gray-100 transition-colors cursor-pointer"
                            title="Edit your review"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(review.id)}
                            className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                            title="Delete your review"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )
                    ) : (
                      <span className="text-[11px] text-gray-400 font-medium">
                        {review.category}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Photo Lightbox Modal */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxPhoto(null)}
            aria-label="Close photo preview"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxPhoto}
            alt="Traveler review photo enlarged"
            className="max-w-full max-h-[85vh] rounded-xl shadow-2xl object-contain"
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};
