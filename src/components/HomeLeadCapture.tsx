'use client';

import React, { useState } from 'react';
import { Phone, MessageCircle, Send, CheckCircle2, Clock, ShieldCheck, Sparkles, AlertCircle, Star } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function HomeLeadCapture() {
  const { submitContactForm } = useApp();

  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    serviceRequired: 'Custom Website Development',
    city: '',
    notes: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const services = [
    'Custom Website Development',
    'Android App Development',
    'E-Commerce Online Store',
    'Custom CRM & Billing Portal',
    'SEO & Google Map Ranking',
    'Website Redesign & Speed Optimization',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.fullName.trim() || !formData.phoneNumber.trim()) {
      setError('Kripya apna naam aur mobile number enter karein.');
      return;
    }

    setSubmitting(true);
    try {
      const success = await submitContactForm({
        fullName: formData.fullName,
        email: `${formData.phoneNumber.replace(/\D/g, '')}@lead.zenithwebworks.in`,
        phoneNumber: formData.phoneNumber,
        serviceRequired: formData.serviceRequired,
        budgetRange: 'Standard Quote Request',
        projectDetails: `[Instant Homepage Lead] City: ${formData.city || 'Not specified'}. Requirement: ${formData.notes || formData.serviceRequired}.`,
      });

      if (success) {
        setSubmitted(true);
        // Direct WhatsApp alert to Founder Dhani Ram Singh (+91 7895094129)
        const waText = encodeURIComponent(
          `🚀 *New Website Callback Inquiry - Zenith Web Works*\n\n` +
          `👤 *Name:* ${formData.fullName}\n` +
          `📞 *Phone Number:* ${formData.phoneNumber}\n` +
          `📍 *City / Area:* ${formData.city || 'Not specified'}\n` +
          `💼 *Service Required:* ${formData.serviceRequired}\n` +
          `📝 *Project Scope:* ${formData.notes || 'Immediate callback requested'}\n\n` +
          `Kripya mujhe direct call / free quotation provide karein.`
        );
        const waUrl = `https://wa.me/917895094129?text=${waText}`;
        try {
          window.open(waUrl, '_blank');
        } catch (_) {}
      } else {
        setError('Submission failed. Kripya direct call karein: +91 7895094129');
      }
    } catch {
      setError('Submission error. Kripya direct call karein: +91 7895094129');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-12 sm:py-16 bg-gradient-to-b from-slate-900 via-[#071126] to-slate-950 text-white relative overflow-hidden border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Direct Founder Helplines & Trust */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span>Available Now: Direct Founder Consultation</span>
              </div>
              <a
                href="https://maps.google.com/?q=Zenith+Web+Works+Bharthana+Etawah"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/30 hover:bg-amber-500/20 transition-colors"
              >
                <div className="flex text-amber-400">
                  <Star className="w-3 h-3 fill-amber-400" />
                  <Star className="w-3 h-3 fill-amber-400" />
                  <Star className="w-3 h-3 fill-amber-400" />
                  <Star className="w-3 h-3 fill-amber-400" />
                  <Star className="w-3 h-3 fill-amber-400" />
                </div>
                <span>4.9 on Google Maps</span>
              </a>
            </div>

            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              Website Ya App Banwani Hai?{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500">
                Direct Baat Karein.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Middleman ya sales agents ke chakkar me na padein. Direct hamare technical lead aur co-founders se phone ya WhatsApp par baat karein. Instant technical scope aur live demo milega.
            </p>

            {/* Direct Calling Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <a
                href="tel:+917895094129"
                className="p-4 rounded-2xl bg-slate-800/80 hover:bg-emerald-600/20 border border-slate-700/80 hover:border-emerald-500/50 transition-all flex items-center gap-3 group"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Founder &amp; Tech Lead</span>
                  <span className="text-sm font-extrabold text-white group-hover:text-emerald-400">+91 7895094129</span>
                </div>
              </a>

              <a
                href="tel:+919193648939"
                className="p-4 rounded-2xl bg-slate-800/80 hover:bg-blue-600/20 border border-slate-700/80 hover:border-blue-500/50 transition-all flex items-center gap-3 group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Co-Founder &amp; Support</span>
                  <span className="text-sm font-extrabold text-white group-hover:text-blue-400">+91 9193648939</span>
                </div>
              </a>
            </div>

            {/* WhatsApp Direct Action */}
            <div className="pt-1">
              <a
                href="https://wa.me/917895094129?text=Namaste%20Zenith%20team,%20mujhe%20website%20ya%20app%20ke%20liye%20baat%20karni%20hai.%20Quotation%20aur%20samples%20bhejiye."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-emerald-500/25 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>One-Tap WhatsApp Chat: +91 7895094129</span>
              </a>
            </div>

            {/* Guarantees */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-2">
              <span className="flex items-center gap-1.5 text-slate-300">
                <Clock className="w-3.5 h-3.5 text-amber-400" /> Response in 5 Mins
              </span>
              <span className="flex items-center gap-1.5 text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> 100% Free Consultation
              </span>
              <span className="flex items-center gap-1.5 text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" /> Full Code Ownership
              </span>
            </div>
          </div>

          {/* Right Column: Instant Call Back Form */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/95 border border-slate-700/80 shadow-2xl relative">
              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/40">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    Inquiry Sent Directly to 7895094129!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-sm mx-auto leading-relaxed">
                    Shukriya <strong>{formData.fullName}</strong>. Aapki details seedhe Founder Dhani Ram Singh ke mobile number <strong>(+91 7895094129)</strong> par dispatch ho chuki hain. Hum agle 5-10 minute me call karenge.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
                    <a
                      href={`https://wa.me/917895094129?text=${encodeURIComponent(
                        `Namaste Dhani Ram ji,\nMaine website par callback request submit ki hai:\nName: ${formData.fullName}\nPhone: ${formData.phoneNumber}\nCity: ${formData.city || 'India'}\nService: ${formData.serviceRequired}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold shadow-lg shadow-emerald-500/25 transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Chat on WhatsApp: 7895094129</span>
                    </a>
                    <a
                      href="tel:+917895094129"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-bold transition-all"
                    >
                      <Phone className="w-4 h-4 text-emerald-400" />
                      <span>Direct Call: 7895094129</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: '',
                        phoneNumber: '',
                        serviceRequired: 'Custom Website Development',
                        city: '',
                        notes: '',
                      });
                    }}
                    className="text-xs text-slate-400 hover:text-slate-200 underline mt-2 block mx-auto cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-slate-800 pb-3">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <span>Request Free Call Back / Estimate</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Apni detail enter karein, hum turant call karke scope aur timeline bataenge.
                    </p>
                  </div>

                  {error && (
                    <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Aapka Naam <span className="text-rose-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/90 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Mobile / WhatsApp No. <span className="text-rose-400">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phoneNumber}
                        onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                        placeholder="e.g. 9876543210"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/90 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Service Required
                      </label>
                      <select
                        value={formData.serviceRequired}
                        onChange={(e) => setFormData({ ...formData, serviceRequired: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/90 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-400"
                      >
                        {services.map((s, idx) => (
                          <option key={idx} value={s} className="bg-slate-900">
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Aapka City / Location
                      </label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="e.g. Lucknow, Noida, Patna"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/90 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Project Requirement (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="e.g. Coaching institute website chahiye jisme online admission aur WhatsApp button ho..."
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-800/90 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-amber-400 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xl shadow-orange-500/30 transition-all cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? (
                      <span>Sending Request...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Request Call Back in 5 Mins</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

