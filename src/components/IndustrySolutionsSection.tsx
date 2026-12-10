'use client';

import React from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  Stethoscope,
  ShoppingBag,
  Building,
  Plane,
  Factory,
  ArrowRight,
  Phone,
  MessageCircle,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

const INDUSTRIES = [
  {
    icon: GraduationCap,
    title: 'Schools & Coaching Institutes',
    desc: 'Student admission forms, online fee collection, result portals, notice boards, and study material downloads.',
    tags: ['Admission CRM', 'Online Fees', 'Student Portal'],
    color: 'from-blue-500/20 to-indigo-500/20 text-blue-400 border-blue-500/30',
  },
  {
    icon: Stethoscope,
    title: 'Hospitals, Clinics & Doctors',
    desc: 'Online patient appointment booking, doctor schedule, emergency helpline, OPD timing & Google Maps ranking.',
    tags: ['Doctor Booking', 'OPD Timings', 'Google Maps SEO'],
    color: 'from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30',
  },
  {
    icon: ShoppingBag,
    title: 'E-Commerce & Retail Stores',
    desc: 'Sell products online across India. Razorpay/UPI/Card payment, WhatsApp order notifications, easy mobile admin.',
    tags: ['UPI Payments', 'Order Tracking', 'Mobile Admin'],
    color: 'from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30',
  },
  {
    icon: Building,
    title: 'Real Estate & Builders',
    desc: 'Plot/Flat listings, project brochures, floor plans, 360 virtual tours, direct WhatsApp site visit bookings.',
    tags: ['Property Listings', 'Lead CRM', 'Site Visits'],
    color: 'from-purple-500/20 to-pink-500/20 text-purple-400 border-purple-500/30',
  },
  {
    icon: Plane,
    title: 'Hotels, Resorts & Tours',
    desc: 'Direct room booking engines without OTA commissions, tour packages, car rental booking & customer reviews.',
    tags: ['Direct Booking', 'Zero Commission', 'Tour Packages'],
    color: 'from-sky-500/20 to-cyan-500/20 text-sky-400 border-sky-500/30',
  },
  {
    icon: Factory,
    title: 'Manufacturers & B2B MSMEs',
    desc: 'Industrial product catalogs, bulk RFQ quotation inquiries, ISO certificates, client testimonials & export showcase.',
    tags: ['B2B Catalog', 'RFQ Inquiries', 'Export Ready'],
    color: 'from-rose-500/20 to-orange-500/20 text-rose-400 border-rose-500/30',
  },
];

export default function IndustrySolutionsSection() {
  const { openConsultationModal } = useApp();

  return (
    <section className="py-14 sm:py-20 bg-slate-100/70 dark:bg-[#040816] relative overflow-hidden border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-500 border border-amber-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Tailored Solutions For High-Growth Sectors</span>
          </div>

          <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Websites &amp; Software Built For Your Industry
          </h2>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Every industry has unique workflows. We build conversion-focused websites and mobile apps tailored specifically to your business model.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <div
                key={idx}
                className="rounded-3xl p-6 sm:p-7 bg-white dark:bg-[#071128] border border-slate-200 dark:border-slate-800 shadow-sm hover:border-amber-500/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${ind.color} border flex items-center justify-center mb-4 shadow-sm`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors">
                    {ind.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                    {ind.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {ind.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                  <a
                    href={`https://wa.me/917895094129?text=Namaste%20Zenith%20team,%20mujhe%20${encodeURIComponent(ind.title)}%20ke%20liye%20website%20ya%20app%20banwani%20hai.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Inquire on WhatsApp</span>
                  </a>

                  <button
                    onClick={() => openConsultationModal()}
                    className="inline-flex items-center gap-1 text-xs font-bold text-amber-500 hover:text-amber-400 cursor-pointer"
                  >
                    <span>Get Scope</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Immediate Call Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h4 className="text-xl sm:text-2xl font-black">
              Need a Custom Solution for Your Industry?
            </h4>
            <p className="text-xs sm:text-sm text-emerald-100">
              We engineer bespoke web applications, portals, and mobile software for every business category. Call our team directly for a free technical roadmap.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href="tel:+917895094129"
              className="px-6 py-3 rounded-xl bg-slate-950 hover:bg-slate-900 text-white font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>Call: +91 7895094129</span>
            </a>
            <a
              href="https://wa.me/917895094129?text=Namaste%20Zenith%20team,%20mujhe%20apne%20business%20ke%20liye%20website%20banwani%20hai."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-white text-emerald-800 hover:bg-emerald-50 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

