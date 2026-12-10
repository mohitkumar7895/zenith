'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ProjectCaseStudy } from '@/models/types';
import { CASE_STUDIES_DATA } from '@/lib/data';
import { parseVideoUrl } from '@/lib/videoUtils';
import VideoPlayerModal from '@/components/VideoPlayerModal';
import {
  TrendingUp,
  CheckCircle2,
  ExternalLink,
  Play,
  PlayCircle,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function ProjectsSection() {
  const { openConsultationModal } = useApp();
  const [caseStudies, setCaseStudies] = useState<ProjectCaseStudy[]>(CASE_STUDIES_DATA);
  const [activeVideo, setActiveVideo] = useState<{
    title: string;
    subtitle?: string;
    videoUrl: string;
    liveUrl?: string;
  } | null>(null);

  useEffect(() => {
    fetch('/api/projects', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.projects) && data.projects.length > 0) {
          setCaseStudies(data.projects);
        }
      })
      .catch(() => {});
  }, []);

  const displayedProjects = caseStudies.slice(0, 6);

  return (
    <section
      id="case-studies"
      className="py-14 sm:py-20 bg-white dark:bg-[#060d1f] border-t border-slate-200 dark:border-slate-900 relative transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800/60">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Proven Work &amp; Video Demos</span>
            </span>
            <h2 className="text-2xl xs:text-3xl sm:text-5xl font-black text-slate-900 dark:text-white mt-3 tracking-tight">
              Our Latest Work &amp; Case Studies
            </h2>
            <p className="mt-2.5 text-slate-600 dark:text-slate-400 text-xs sm:text-base font-medium">
              Live websites, Android apps, CRM dashboards, and client video demos engineered by Zenith Web Works.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            <Link
              href="/portfolio"
              className="px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-500 shadow-lg shadow-orange-500/20 transition-all flex items-center gap-2"
            >
              <span>View All Works</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => openConsultationModal('Portfolio Demo Request')}
              className="px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-slate-800 dark:text-white bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Request Quote</span>
              <ExternalLink className="w-4 h-4 text-amber-500" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {displayedProjects.map((project, idx) => {
            const parsedVideo = parseVideoUrl(project.videoUrl);
            const fallbackImgs = [
              '/services/crm.jpg',
              '/services/android-app.jpg',
              '/services/web-dev.jpg',
              '/services/seo.jpg',
              '/services/paid-ads.jpg',
              '/services/hosting.jpg',
            ];
            const imageSrc =
              project.imageUrl ||
              parsedVideo?.thumbnailUrl ||
              fallbackImgs[idx % fallbackImgs.length];

            return (
              <div
                key={project.id}
                className="rounded-2xl overflow-hidden bg-slate-50 dark:bg-[#0b152d] border border-slate-200 dark:border-slate-800/90 hover:border-amber-500/60 transition-all duration-300 flex flex-col justify-between group shadow-md hover:shadow-2xl hover:-translate-y-1.5"
              >
                <div>
                  {/* Project Visual Thumbnail + Play Video Trigger */}
                  <div className="relative w-full h-48 overflow-hidden bg-slate-950">
                    <Image
                      src={imageSrc}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-black/65 backdrop-blur-md text-amber-400 border border-white/10 truncate">
                        {project.clientIndustry}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-950/80 backdrop-blur-md text-emerald-300 text-[10px] font-bold border border-emerald-500/30 shrink-0">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>Live</span>
                      </span>
                    </div>

                    {/* Video Play Button Overlay if videoUrl exists */}
                    {project.videoUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveVideo({
                            title: project.title,
                            subtitle: project.clientName || project.clientIndustry,
                            videoUrl: project.videoUrl!,
                            liveUrl: project.liveUrl,
                          })
                        }
                        className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/35 transition-colors cursor-pointer"
                        aria-label={`Watch demo video for ${project.title}`}
                      >
                        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/95 hover:bg-orange-400 text-white font-bold text-xs shadow-xl shadow-orange-500/40 transform group-hover:scale-105 transition-all">
                          <Play className="w-4 h-4 fill-white" />
                          <span>Watch Demo Video</span>
                        </div>
                      </button>
                    )}
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    {project.clientName && (
                      <p className="text-[11px] font-bold text-amber-600 dark:text-amber-400 mb-1">
                        Client: {project.clientName}
                      </p>
                    )}
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors leading-snug">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed line-clamp-3">
                      {project.summary}
                    </p>

                    {/* Impact Metrics Banner */}
                    {project.impactMetrics && project.impactMetrics.length > 0 && (
                      <div className="mt-4 p-3 rounded-xl bg-white dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800/80 grid grid-cols-3 gap-2 text-center shadow-inner">
                        {project.impactMetrics.slice(0, 3).map((metric, mIdx) => (
                          <div key={mIdx} className="flex flex-col items-center justify-center">
                            <span className="text-xs sm:text-sm font-black text-slate-900 dark:text-white flex items-center gap-0.5">
                              <TrendingUp className="w-3 h-3 text-amber-500" />
                              {metric.value}
                            </span>
                            <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 font-medium">
                              {metric.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Tags & Actions */}
                <div className="p-6 pt-0 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags?.slice(0, 4).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200/70 dark:bg-[#070e22] text-slate-700 dark:text-slate-300 border border-slate-300/70 dark:border-slate-800 font-semibold"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-800/70">
                    {project.videoUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveVideo({
                            title: project.title,
                            subtitle: project.clientName || project.clientIndustry,
                            videoUrl: project.videoUrl!,
                            liveUrl: project.liveUrl,
                          })
                        }
                        className="flex-1 py-2 px-3 rounded-xl text-xs font-bold bg-rose-500 hover:bg-rose-600 text-white flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <PlayCircle className="w-3.5 h-3.5" />
                        <span>Video</span>
                      </button>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 px-3 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <span>Live Link</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => openConsultationModal(`Similar to: ${project.title}`)}
                      className="flex-1 py-2 px-3 rounded-xl text-xs font-bold bg-slate-200/80 dark:bg-slate-900 hover:bg-amber-500 hover:text-white text-slate-800 dark:text-slate-200 flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                    >
                      <span>Order Similar</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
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
