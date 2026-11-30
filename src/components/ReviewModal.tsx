import React, { useState, useEffect, useRef } from 'react';
import { ReviewCategory, ReviewItem, TravelerType } from '../types/travel';
import { EXPERIENCE_SUGGESTIONS, REVIEW_CATEGORIES } from '../data/reviewsData';
import {
  X,
  Star,
  Camera,
  CheckCircle2,
  Trash2,
  ThumbsUp,
  ThumbsDown,
  MapPin,
  Calendar,
  Sparkles,
  AlertCircle,
} from 'lucide-react';

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitReview: (review: ReviewItem, isEdit: boolean) => void;
  editingReview?: ReviewItem | null;
  onViewPublishedReview?: (reviewId: string) => void;
}

const RATING_LABELS: Record<number, { text: string; tone: string }> = {
  1: { text: 'Poor — Needs Improvement', tone: 'text-red-600' },
  2: { text: 'Fair — Below Expectations', tone: 'text-orange-600' },
  3: { text: 'Good — Pleasant Experience', tone: 'text-amber-600' },
  4: { text: 'Very Good — Loved It!', tone: 'text-emerald-700' },
  5: { text: 'Exceptional — Unforgettable!', tone: 'text-[#0f2d25]' },
};

const TRAVELER_TYPES: TravelerType[] = ['Couple', 'Family', 'Friends', 'Solo', 'Business'];

function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 720;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(ev.target?.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.75));
      };
      img.onerror = () => reject(new Error('Invalid image file'));
      img.src = ev.target?.result as string;
    };
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.readAsDataURL(file);
  });
}

export const ReviewModal: React.FC<ReviewModalProps> = ({
  isOpen,
  onClose,
  onSubmitReview,
  editingReview = null,
  onViewPublishedReview,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [step, setStep] = useState<'form' | 'submitted'>('form');
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);

  const [serviceRating, setServiceRating] = useState<number>(0);
  const [hoverServiceRating, setHoverServiceRating] = useState<number>(0);
  const [valueRating, setValueRating] = useState<number>(0);
  const [hoverValueRating, setHoverValueRating] = useState<number>(0);
  const [experienceRating, setExperienceRating] = useState<number>(0);
  const [hoverExperienceRating, setHoverExperienceRating] = useState<number>(0);

  const [category, setCategory] = useState<ReviewCategory>('Hotels & Villas');
  const [experienceName, setExperienceName] = useState<string>('Cape Weligama');
  const [reviewerName, setReviewerName] = useState<string>('');
  const [reviewerLocation, setReviewerLocation] = useState<string>('');
  const [travelDate, setTravelDate] = useState<string>(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  });
  const [travelerType, setTravelerType] = useState<TravelerType>('Couple');
  const [title, setTitle] = useState<string>('');
  const [comment, setComment] = useState<string>('');
  const [wouldRecommend, setWouldRecommend] = useState<boolean>(true);
  const [photos, setPhotos] = useState<string[]>([]);

  const [errorMsg, setErrorMsg] = useState<string>('');
  const [uploadingPhoto, setUploadingPhoto] = useState<boolean>(false);
  const [publishedReview, setPublishedReview] = useState<ReviewItem | null>(null);

  const resetForm = () => {
    const now = new Date();
    const defaultMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    setStep('form');
    setRating(0);
    setHoverRating(0);
    setServiceRating(0);
    setHoverServiceRating(0);
    setValueRating(0);
    setHoverValueRating(0);
    setExperienceRating(0);
    setHoverExperienceRating(0);
    setCategory('Hotels & Villas');
    setExperienceName('Cape Weligama');
    setReviewerName('');
    setReviewerLocation('');
    setTravelDate(defaultMonth);
    setTravelerType('Couple');
    setTitle('');
    setComment('');
    setWouldRecommend(true);
    setPhotos([]);
    setErrorMsg('');
    setPublishedReview(null);
  };

  useEffect(() => {
    if (!isOpen) return;
    if (editingReview) {
      setStep('form');
      setRating(editingReview.rating);
      setHoverRating(0);
      setServiceRating(editingReview.serviceRating ?? 0);
      setHoverServiceRating(0);
      setValueRating(editingReview.valueRating ?? 0);
      setHoverValueRating(0);
      setExperienceRating(editingReview.experienceRating ?? 0);
      setHoverExperienceRating(0);
      setCategory(editingReview.category);
      setExperienceName(editingReview.experienceName);
      setReviewerName(editingReview.reviewerName);
      setReviewerLocation(editingReview.reviewerLocation);
      setTravelDate(editingReview.travelDate);
      setTravelerType(editingReview.travelerType);
      setTitle(editingReview.title);
      setComment(editingReview.comment);
      setWouldRecommend(editingReview.wouldRecommend);
      setPhotos(editingReview.photos || []);
      setErrorMsg('');
      setPublishedReview(null);
    } else {
      resetForm();
    }
  }, [isOpen, editingReview]);

  if (!isOpen) return null;

  const activeDisplayRating = hoverRating || rating;
  const ratingMeta = activeDisplayRating > 0 ? RATING_LABELS[activeDisplayRating] : null;
  const suggestions = EXPERIENCE_SUGGESTIONS[category] || [];

  const handleCategoryChange = (nextCategory: ReviewCategory) => {
    setCategory(nextCategory);
    const nextSuggestions = EXPERIENCE_SUGGESTIONS[nextCategory];
    if (nextSuggestions && nextSuggestions.length > 0 && !editingReview) {
      setExperienceName(nextSuggestions[0]);
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const remainingSlots = 3 - photos.length;
    if (remainingSlots <= 0) {
      setErrorMsg('You can upload up to 3 photos per review.');
      return;
    }

    setUploadingPhoto(true);
    setErrorMsg('');
    try {
      const selectedFiles = Array.from(files).slice(0, remainingSlots);
      const compressed = await Promise.all(selectedFiles.map((file) => compressImageFile(file)));
      setPhotos((prev) => [...prev, ...compressed].slice(0, 3));
    } catch {
      setErrorMsg('Could not process one of the selected images. Please try a JPG or PNG photo.');
    } finally {
      setUploadingPhoto(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleRemovePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = reviewerName.trim();
    const trimmedTitle = title.trim();
    const trimmedComment = comment.trim();
    const trimmedExperience = experienceName.trim();

    if (rating < 1 || rating > 5) {
      setErrorMsg('Please select a star rating between 1 and 5.');
      return;
    }
    if (!trimmedName) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!trimmedExperience) {
      setErrorMsg('Please specify the place, hotel, or tour you experienced.');
      return;
    }
    if (trimmedTitle.length < 4) {
      setErrorMsg('Please add a short headline for your review (at least 4 characters).');
      return;
    }
    if (trimmedComment.length < 15) {
      setErrorMsg('Please write at least 15 characters sharing your experience.');
      return;
    }

    const reviewPayload: ReviewItem = editingReview
      ? {
          ...editingReview,
          reviewerName: trimmedName,
          reviewerLocation: reviewerLocation.trim() || 'Sri Lanka Traveler',
          rating,
          serviceRating: serviceRating > 0 ? serviceRating : undefined,
          valueRating: valueRating > 0 ? valueRating : undefined,
          experienceRating: experienceRating > 0 ? experienceRating : undefined,
          category,
          experienceName: trimmedExperience,
          travelDate,
          travelerType,
          title: trimmedTitle,
          comment: trimmedComment,
          wouldRecommend,
          photos,
        }
      : {
          id: `rev-user-${Date.now()}`,
          reviewerName: trimmedName,
          reviewerLocation: reviewerLocation.trim() || 'Sri Lanka Traveler',
          rating,
          serviceRating: serviceRating > 0 ? serviceRating : undefined,
          valueRating: valueRating > 0 ? valueRating : undefined,
          experienceRating: experienceRating > 0 ? experienceRating : undefined,
          category,
          experienceName: trimmedExperience,
          travelDate,
          travelerType,
          title: trimmedTitle,
          comment: trimmedComment,
          wouldRecommend,
          photos,
          createdAt: new Date().toISOString(),
          helpfulCount: 0,
          isUserSubmitted: true,
          verified: true,
        };

    onSubmitReview(reviewPayload, Boolean(editingReview));
    setPublishedReview(reviewPayload);
    setStep('submitted');
  };

  const handleViewMyReview = () => {
    const id = publishedReview?.id;
    onClose();
    if (id && onViewPublishedReview) {
      onViewPublishedReview(id);
    }
  };

  const renderMiniStarRow = (
    label: string,
    value: number,
    hoverValue: number,
    onHover: (val: number) => void,
    onChange: (val: number) => void
  ) => {
    const activeVal = hoverValue || value;
    return (
      <div className="flex items-center justify-between gap-2 bg-[#faf9f6] px-3 py-2 rounded-lg border border-gray-100">
        <span className="text-[11px] font-semibold text-gray-700">{label}</span>
        <div
          className="flex items-center gap-0.5"
          onMouseLeave={() => onHover(0)}
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onMouseEnter={() => onHover(star)}
              onClick={() => onChange(star)}
              className="p-0.5 cursor-pointer transition-transform hover:scale-110 focus:outline-none"
              aria-label={`${label}: ${star} stars`}
            >
              <Star
                className={`w-4 h-4 transition-colors ${
                  star <= activeVal
                    ? 'fill-[#d4a03a] text-[#d4a03a]'
                    : 'fill-white text-gray-300 stroke-[1.5]'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl border border-gray-100">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close review modal"
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'form' ? (
          <div>
            {/* Modal Header */}
            <div className="mb-6 pr-8">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#a67b38]">
                <Sparkles className="w-3.5 h-3.5" />
                {editingReview ? 'UPDATE YOUR REVIEW' : 'SHARE YOUR JOURNEY'}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0f2d25] mt-1">
                {editingReview ? 'Edit Your Travel Review' : 'Write a Traveler Review'}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Tell fellow travelers about your experience with Ceylora Travels in Sri Lanka.
              </p>
            </div>

            {errorMsg && (
              <div className="mb-5 flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 px-3.5 py-2.5 rounded-xl text-xs">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Overall Star Rating */}
              <div className="bg-[#faf7f2] border border-[#e9dec9] rounded-xl p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#0f2d25] uppercase tracking-wider">
                      Overall Rating *
                    </label>
                    <p
                      className={`text-xs font-semibold mt-0.5 ${
                        ratingMeta ? ratingMeta.tone : 'text-gray-500'
                      }`}
                    >
                      {ratingMeta
                        ? `${activeDisplayRating}.0 / 5.0 — ${ratingMeta.text}`
                        : 'Select a star to rate your experience'}
                    </p>
                  </div>
                  <div
                    className="flex items-center gap-1.5"
                    onMouseLeave={() => setHoverRating(0)}
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onMouseEnter={() => setHoverRating(star)}
                        onClick={() => setRating(star)}
                        className="p-1 cursor-pointer transition-transform hover:scale-110 focus:outline-none"
                        aria-label={`Rate ${star} out of 5 stars`}
                      >
                        <Star
                          className={`w-8 h-8 transition-colors ${
                            star <= activeDisplayRating
                              ? 'fill-[#d4a03a] text-[#d4a03a] drop-shadow-xs'
                              : 'fill-white text-gray-300 stroke-[1.5]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Detailed Sub-Ratings */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-4 pt-3.5 border-t border-[#e9dec9]/70">
                  {renderMiniStarRow(
                    'Hospitality',
                    serviceRating,
                    hoverServiceRating,
                    setHoverServiceRating,
                    setServiceRating
                  )}
                  {renderMiniStarRow(
                    'Experience',
                    experienceRating,
                    hoverExperienceRating,
                    setHoverExperienceRating,
                    setExperienceRating
                  )}
                  {renderMiniStarRow(
                    'Value',
                    valueRating,
                    hoverValueRating,
                    setHoverValueRating,
                    setValueRating
                  )}
                </div>
              </div>

              {/* Category & Place Visited */}
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Experience Category *
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {REVIEW_CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => handleCategoryChange(cat)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                          category === cat
                            ? 'bg-[#0f2d25] text-white border-[#0f2d25] shadow-xs'
                            : 'bg-white text-gray-700 border-gray-200 hover:border-[#a67b38]'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Place, Hotel, or Tour Experienced *
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#a67b38] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      maxLength={90}
                      placeholder="e.g. Cape Weligama, Yala Leopard Safari, Ella Blue Train..."
                      value={experienceName}
                      onChange={(e) => setExperienceName(e.target.value)}
                      className="w-full text-xs sm:text-sm pl-9 pr-3.5 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#0f2d25] font-medium text-gray-900"
                    />
                  </div>
                  {suggestions.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 mt-2">
                      <span className="text-[11px] text-gray-400">Quick select:</span>
                      {suggestions.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setExperienceName(s)}
                          className={`text-[11px] px-2 py-0.5 rounded-md border transition-colors cursor-pointer ${
                            experienceName === s
                              ? 'bg-[#a67b38]/15 border-[#a67b38] text-[#0f2d25] font-semibold'
                              : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-gray-300'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Reviewer Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={60}
                    placeholder="e.g. Sarah Jenkins"
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#0f2d25]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    City &amp; Country
                  </label>
                  <input
                    type="text"
                    maxLength={60}
                    placeholder="e.g. Colombo, Sri Lanka or London, UK"
                    value={reviewerLocation}
                    onChange={(e) => setReviewerLocation(e.target.value)}
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#0f2d25]"
                  />
                </div>
              </div>

              {/* Travel Date & Traveler Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    When Did You Travel?
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="month"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full text-xs sm:text-sm pl-9 pr-3.5 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#0f2d25]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Who Did You Travel With?
                  </label>
                  <div className="grid grid-cols-5 gap-1.5">
                    {TRAVELER_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setTravelerType(type)}
                        className={`py-2 px-1 rounded-lg text-[11px] font-medium border text-center transition-all cursor-pointer ${
                          travelerType === type
                            ? 'bg-[#0f2d25] text-white border-[#0f2d25] font-semibold'
                            : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Review Title & Comment */}
              <div className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Review Headline *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    placeholder="Summarize your trip in one catchy line..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#0f2d25] font-medium"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Your Review *
                    </label>
                    <span
                      className={`text-[11px] ${
                        comment.trim().length < 15 ? 'text-gray-400' : 'text-emerald-700 font-medium'
                      }`}
                    >
                      {comment.length} / 600 chars
                    </span>
                  </div>
                  <textarea
                    rows={4}
                    required
                    maxLength={600}
                    placeholder="What stood out about the stays, guide, scenery, transport, or service?"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#0f2d25] leading-relaxed"
                  />
                </div>
              </div>

              {/* Optional Trip Photos */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Add Trip Photos <span className="font-normal text-gray-400">(Optional, up to 3)</span>
                  </label>
                  <span className="text-[11px] text-gray-400">{photos.length}/3 uploaded</span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {photos.map((photoSrc, idx) => (
                    <div
                      key={idx}
                      className="relative w-20 h-20 rounded-xl overflow-hidden border border-gray-200 group"
                    >
                      <img
                        src={photoSrc}
                        alt={`Trip photo ${idx + 1}`}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemovePhoto(idx)}
                        aria-label={`Remove photo ${idx + 1}`}
                        className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/70 text-white flex items-center justify-center opacity-90 hover:bg-red-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}

                  {photos.length < 3 && (
                    <button
                      type="button"
                      disabled={uploadingPhoto}
                      onClick={() => fileInputRef.current?.click()}
                      className="w-20 h-20 rounded-xl border-2 border-dashed border-gray-300 hover:border-[#a67b38] hover:bg-[#faf7f2] flex flex-col items-center justify-center gap-1 text-gray-500 hover:text-[#a67b38] transition-colors cursor-pointer"
                    >
                      <Camera className="w-5 h-5" />
                      <span className="text-[10px] font-semibold">
                        {uploadingPhoto ? 'Adding...' : 'Add Photo'}
                      </span>
                    </button>
                  )}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </div>
              </div>

              {/* Would Recommend Toggle */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#faf9f6] border border-gray-100 rounded-xl p-3.5">
                <span className="text-xs font-semibold text-gray-800">
                  Would you recommend Ceylora Travels to friends &amp; family?
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setWouldRecommend(true)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                      wouldRecommend
                        ? 'bg-[#0f2d25] text-white border-[#0f2d25]'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    Yes, definitely
                  </button>
                  <button
                    type="button"
                    onClick={() => setWouldRecommend(false)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                      !wouldRecommend
                        ? 'bg-gray-800 text-white border-gray-800'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <ThumbsDown className="w-3.5 h-3.5" />
                    Not sure
                  </button>
                </div>
              </div>

              {/* Submit Actions */}
              <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3 pt-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3 rounded-lg bg-[#a67b38] hover:bg-[#90682b] text-white text-xs sm:text-sm font-bold shadow-sm hover:shadow transition-all cursor-pointer"
                >
                  {editingReview ? 'Save Updated Review' : 'Publish Review'}
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Confirmation Step */
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#a67b38]">
              {editingReview ? 'REVIEW UPDATED' : 'REVIEW PUBLISHED'}
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0f2d25] mt-1">
              Thank You, {publishedReview?.reviewerName}!
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1.5 max-w-md mx-auto">
              Your review is now live on the Ceylora Travels dashboard and helps future travelers plan their Sri Lanka journey.
            </p>

            {/* Published Preview Card */}
            {publishedReview && (
              <div className="my-6 bg-[#faf7f2] border border-[#e9dec9] rounded-xl p-5 text-left space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= publishedReview.rating
                            ? 'fill-[#d4a03a] text-[#d4a03a]'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                    <span className="text-xs font-bold text-[#0f2d25] ml-1.5">
                      {publishedReview.rating}.0 / 5
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#a67b38]">
                    {publishedReview.category}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-base text-[#0f2d25]">
                  {publishedReview.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                  “{publishedReview.comment}”
                </p>
                <div className="pt-2 border-t border-[#e9dec9]/70 flex items-center justify-between text-[11px] text-gray-500">
                  <span>{publishedReview.experienceName}</span>
                  <span>
                    {publishedReview.reviewerName} • {publishedReview.reviewerLocation}
                  </span>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleViewMyReview}
                className="w-full sm:w-auto px-6 py-2.5 bg-[#0f2d25] hover:bg-[#163f34] text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                View My Review on Dashboard
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="w-full sm:w-auto px-5 py-2.5 bg-[#faf7f2] hover:bg-[#f2eadc] text-[#0f2d25] border border-[#e9dec9] text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Write Another Review
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
