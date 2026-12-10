'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Phone, MessageCircle } from 'lucide-react';

export const HOME_FAQS = [
  {
    q: 'How is project pricing and timeline decided for a custom website or app?',
    a: 'Every project at Zenith Web Works is tailored to your exact business goals—whether you need a responsive business website, a high-converting e-commerce store, or a custom CRM platform. We provide transparent milestone quotes, free technical consultation, and 100% source code ownership. Call or WhatsApp +91 7895094129 for an instant custom estimate.',
  },
  {
    q: 'How fast can my business website or mobile app go live?',
    a: 'Standard business websites launch live on Google within 3 to 5 working days. Dynamic e-commerce stores take 5 to 7 days, and custom Android applications or CRM portals are delivered in 10 to 20 days with live staging previews at every stage.',
  },
  {
    q: 'Will my website rank on Google Search and Google Maps (Local SEO)?',
    a: 'Yes! Every website includes technical On-Page SEO, Google Search Console indexing, XML sitemap submission, JSON-LD structured schema markup, and Google Business Profile optimization so local and pan-India customers find your business and call directly.',
  },
  {
    q: 'Can I speak directly with the founders before starting my project?',
    a: 'Absolutely. You can call or WhatsApp our co-founders Dhani Ram Singh (+91 7895094129) or Mohit Kumar (+91 9193648939) directly—zero middlemen. We provide a free 15-minute architecture review and roadmap tailored to your business.',
  },
];

export default function HomeFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  return (
    <section className="py-12 sm:py-20 bg-white dark:bg-[#060d1f] relative overflow-hidden transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-3 sm:space-y-4 mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions? We Have Answers</span>
          </div>

          <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Frequently Asked Questions (FAQs)
          </h2>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Clear answers to your most common questions. Reach out anytime for direct technical guidance.
          </p>
        </div>

        {/* FAQs Accordion (Exactly 4 FAQs) */}
        <div className="space-y-3.5">
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-slate-50 dark:bg-[#0b152d] border border-slate-200 dark:border-slate-800 overflow-hidden transition-all duration-200 shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 dark:text-white hover:text-amber-500 dark:hover:text-amber-400 transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-amber-500 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
                      }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/60 dark:border-slate-800/80 pt-4">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick Helpline Strip */}
        <div className="mt-10 p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-amber-500/10 to-blue-500/10 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-white">Still have questions? Speak directly with our team:</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Available Monday to Sunday, 8:00 AM – 10:00 PM</p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="tel:+917895094129"
              className="py-2 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>+91 7895094129</span>
            </a>
            <a
              href="https://wa.me/917895094129?text=Namaste%20Zenith%20team,%20mujhe%20ek%20sawal%20puchhna%20hai."
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs flex items-center gap-1.5 shadow-md"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
