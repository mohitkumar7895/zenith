'use client';

import React from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { ArrowRight, CheckCircle2, Phone, MessageCircle, Sparkles } from 'lucide-react';

export default function HeroSection() {
  const { openConsultationModal } = useApp();

  return (
    <section className="relative w-full">
      <div className="w-full">
        <div className="relative w-full overflow-hidden">
          <div className="relative w-full min-h-[600px] sm:min-h-[650px] lg:min-h-[700px]">
            <Image
              src="/hero-bg.jpg"
              alt="Zenith Web Works - Digital Agency"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#060d1f]/85 via-[#060d1f]/35 to-transparent" />

            <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-12">
              <div className="max-w-5xl">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium mb-6">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Trusted by 100+ Businesses</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight mb-4">
                  We Build{' '}
                  <span className="theme-gradient-text">Digital Excellence</span>
                </h1>

                <p className="text-lg sm:text-xl lg:text-2xl text-white/90 max-w-3xl mb-8 leading-relaxed">
                  Custom websites, mobile apps, and business solutions that convert visitors into customers.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-10">
                  <a
                    href="tel:+919193648939"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-all active:scale-95"
                  >
                    <Phone className="w-5 h-5" />
                    <span>Call Now</span>
                  </a>

                  <a
                    href="https://wa.me/919193648939?text=Namaste%20Zenith%20team,%20mujhe%20website%20ya%20app%20ke%20liye%20baat%20karni%20hai."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold transition-all active:scale-95"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>WhatsApp</span>
                  </a>

                  <button
                    onClick={() => openConsultationModal()}
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg theme-gradient-bg text-white font-semibold transition-all active:scale-95"
                  >
                    <span>Get Quote</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-6 text-sm text-white/80">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span>Next.js Development</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-amber-400" />
                    <span>Android Apps</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-sky-400" />
                    <span>Custom CRM</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span>Free Hosting</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
