'use client';

import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '@/lib/data';
import { TestimonialItem } from '@/models/types';
import VideoPlayerModal from '@/components/VideoPlayerModal';
import { Star, Sparkles, CheckCircle2, PlayCircle, ExternalLink, MapPin } from 'lucide-react';

export default function TestimonialsSection() {
  const [reviews, setReviews] = useState<TestimonialItem[]>(TESTIMONIALS);
  const [activeVideo, setActiveVideo] = useState<{
    title: string;
    subtitle?: string;
    videoUrl: string;
    liveUrl?: string;
  } | null>(null);

  const fullTitle = 'Client Reviews & Success Stories';

  useEffect(() => {
    fetch('/api/testimonials', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.testimonials) && data.testimonials.length > 0) {
          setReviews(data.testimonials);
        }
      })
      .catch(() => {});
  }, []);

  const avatarGradients = [
    'from-amber-500 to-orange-600',
    'from-blue-500 to-cyan-600',
    'from-emerald-500 to-teal-600',
    'from-purple-500 to-pink-600',
  ];

  return (
    <section
      id="reviews"
      className="py-12 sm:py-16 bg-white dark:bg-[#060d1f] relative overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 sm:mb-8 pb-2">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-slate-900 border border-amber-300 dark:border-amber-500/30 text-amber-800 dark:text-amber-400 text-[10px] font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3 h-3 text-amber-500" />
              <span>Verified Client Reviews</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              {fullTitle}
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <div className="flex items-center text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
              ))}
            </div>
            <span className="font-bold text-slate-800 dark:text-slate-200">4.9 / 5.0</span>
            <span className="hidden sm:inline text-slate-400">• 320+ Delivered Projects</span>
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2 ${reviews.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-4 sm:gap-5`}>
          {reviews.map((t, idx) => {
            const cleanForInitials = t.author.replace(/\(.*?\)/g, '').trim();
            const initials = cleanForInitials
              .split(/\s+/)
              .slice(0, 2)
              .map((n) => n[0] || '')
              .join('')
              .toUpperCase() || 'Z';
            const gradient = avatarGradients[idx % avatarGradients.length];
            const starCount = Math.min(5, Math.max(1, Number(t.rating) || 5));

            return (
              <div
                key={t.id || idx}
                className="group relative p-4 sm:p-5 rounded-2xl bg-slate-50/90 dark:bg-[#0b152d] border border-slate-200/80 dark:border-slate-800/80 hover:border-orange-500/50 shadow-xs hover:shadow-lg hover:shadow-orange-500/5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top: Avatar + Author Info + Verified Badge */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {t.avatarUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={t.avatarUrl}
                          alt={t.author}
                          className="w-10 h-10 rounded-xl object-cover border border-amber-500/30 shrink-0"
                        />
                      ) : (
                        <div
                          className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${gradient} text-white font-black text-xs flex items-center justify-center shadow-xs shrink-0`}
                        >
                          {initials}
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug">
                          {t.author}
                        </h3>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {t.role}, {t.company}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800/60 shrink-0">
                      <CheckCircle2 className="w-2.5 h-2.5" />
                      <span>Verified</span>
                    </span>
                  </div>

                  {/* Quote Text */}
                  <div className="relative pl-3 border-l-2 border-orange-500/40 my-2.5">
                    <p className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>

                  {/* Optional Video Review / Live Link Buttons */}
                  {(t.videoUrl || t.projectUrl) && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {t.videoUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            setActiveVideo({
                              title: `${t.author} — Client Video Review`,
                              subtitle: `${t.role}, ${t.company}`,
                              videoUrl: t.videoUrl!,
                              liveUrl: t.projectUrl,
                            })
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-600 text-white text-[11px] font-bold shadow-sm cursor-pointer transition-colors"
                        >
                          <PlayCircle className="w-3.5 h-3.5" />
                          <span>Watch Video Review</span>
                        </button>
                      )}
                      {t.projectUrl && (
                        <a
                          href={t.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-amber-500 text-[11px] font-bold transition-colors"
                        >
                          <span>View Project</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  )}
                </div>

                {/* Rating Stars & City Footer */}
                <div className="mt-3 pt-2.5 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400">
                  <div className="flex items-center gap-0.5">
                    {[...Array(starCount)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1 truncate max-w-[140px]">
                    {t.city ? (
                      <>
                        <MapPin className="w-3 h-3 text-amber-500 shrink-0" />
                        <span className="truncate">{t.city}</span>
                      </>
                    ) : (
                      'Verified Client'
                    )}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Video Player Modal */}
      {activeVideo && (
        <VideoPlayerModal
          isOpen={!!activeVideo}
          onClose={() => setActiveVideo(null)}
          title={activeVideo.title}
          subtitle={activeVideo.subtitle}
          videoUrl={activeVideo.videoUrl}
          liveUrl={activeVideo.liveUrl}
        />
      )}
    </section>
  );
}
