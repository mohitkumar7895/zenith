'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, Phone, MessageCircle } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface DistrictInquiryFormProps {
  districtName: string;
}

export default function DistrictInquiryForm({ districtName }: DistrictInquiryFormProps) {
  const { submitContactForm, isSubmitting } = useApp();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    companyName: '',
    serviceRequired: 'Custom Website Development',
    budgetRange: '₹10,000 - ₹25,000 (Dynamic / Store)',
    projectDetails: `Inquiry for digital project / software solution in ${districtName}.`,
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const services = [
    'Custom Website Development',
    'Android App Development',
    'Web App & Custom CRM',
    'SEO & Performance Optimization',
    'Paid Ads (Google & Meta)',
    'Graphic Designing & Brand Identity',
    'Hosting & Cloudflare Setup',
    'Website Maintenance & Support',
  ];

  const budgetRanges = [
    '₹4,999 - ₹10,000 (Starter Website)',
    '₹10,000 - ₹25,000 (Dynamic / Store)',
    '₹25,000 - ₹60,000 (Custom Portal / App)',
    '₹60,000 - ₹1,50,000 (Enterprise)',
    '₹1,50,000+',
    'Flexible / Discuss on Call',
  ];


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.fullName.trim() || !formData.email.trim() || !formData.projectDetails.trim()) {
      setErrorMessage('Please fill in your name, email, and project details.');
      return;
    }

    const success = await submitContactForm({
      fullName: formData.fullName,
      email: formData.email,
      phoneNumber: formData.phoneNumber || undefined,
      companyName: formData.companyName || undefined,
      serviceRequired: `${formData.serviceRequired} (${districtName})`,
      budgetRange: formData.budgetRange,
      projectDetails: formData.projectDetails,
    });

    if (success) {
      setSubmitted(true);
      // Direct WhatsApp alert to Founder Dhani Ram Singh (+91 7895094129)
      const waText = encodeURIComponent(
        `🚀 *New District Inquiry (${districtName}) - Zenith Web Works*\n\n` +
        `👤 *Name:* ${formData.fullName}\n` +
        `📧 *Email:* ${formData.email}\n` +
        `📞 *Phone / WhatsApp:* ${formData.phoneNumber || 'Not provided'}\n` +
        `📍 *Location:* ${districtName}\n` +
        `💼 *Service:* ${formData.serviceRequired}\n` +
        `💰 *Budget Range:* ${formData.budgetRange}\n` +
        `📝 *Scope:* ${formData.projectDetails}\n\n` +
        `Kripya mujhe direct quotation & consultation provide karein.`
      );
      const waUrl = `https://wa.me/917895094129?text=${waText}`;
      try {
        window.open(waUrl, '_blank');
      } catch (_) {}
    } else {
      setErrorMessage('Failed to submit inquiry. Please call directly at +91 7895094129 / +91 9193648939.');
    }
  };

  if (submitted) {
    return (
      <div className="p-8 sm:p-10 rounded-3xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Inquiry Sent Directly to 7895094129!
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
          Thank you, <strong className="text-emerald-500">{formData.fullName}</strong>. Your project details for {districtName} have been logged and sent directly to Founder Dhani Ram Singh at <strong>+91 7895094129</strong>.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
          <a
            href={`https://wa.me/917895094129?text=${encodeURIComponent(
              `Namaste Dhani Ram ji,\nMaine ${districtName} page par inquiry submit ki hai:\nName: ${formData.fullName}\nPhone: ${formData.phoneNumber || 'N/A'}\nService: ${formData.serviceRequired}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] text-white text-xs font-bold shadow-md shadow-emerald-500/20"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Chat on WhatsApp: 7895094129</span>
          </a>
          <a
            href="tel:+917895094129"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-xs font-bold hover:bg-slate-800 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-emerald-400" />
            <span>Call Founder: +91 7895094129</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errorMessage && (
        <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Full Name <span className="text-amber-500">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="e.g. Rahul Sharma"
            className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Business Email <span className="text-amber-500">*</span>
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="e.g. rahul@company.com"
            className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Phone / WhatsApp Number
          </label>
          <input
            type="tel"
            value={formData.phoneNumber}
            onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
            placeholder="e.g. +91 98765 43210"
            className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Company / Business Name
          </label>
          <input
            type="text"
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
            placeholder={`e.g. Apex Enterprises (${districtName})`}
            className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Service Required
          </label>
          <select
            value={formData.serviceRequired}
            onChange={(e) => setFormData({ ...formData, serviceRequired: e.target.value })}
            className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            {services.map((srv) => (
              <option key={srv} value={srv}>
                {srv}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Estimated Budget
          </label>
          <select
            value={formData.budgetRange}
            onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
            className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            {budgetRanges.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
          Project Brief &amp; Requirements <span className="text-amber-500">*</span>
        </label>
        <textarea
          rows={3}
          required
          value={formData.projectDetails}
          onChange={(e) => setFormData({ ...formData, projectDetails: e.target.value })}
          placeholder="Briefly describe what features or design you need..."
          className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-amber-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending Details...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Submit Project Inquiry →</span>
            </>
          )}
        </button>

        <a
          href={`https://wa.me/917895094129?text=${encodeURIComponent(
            `Namaste Zenith team! Mera naam ${formData.fullName || '[Aapka Naam]'} hai. Mujhe ${districtName} ke liye ${formData.serviceRequired} (${formData.budgetRange}) ki jankari chahiye.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 shrink-0"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Chat on WhatsApp</span>
        </a>
      </div>


      <p className="text-[11px] text-center text-slate-500 dark:text-slate-400">
        🔒 100% Confidential. NDA Protected. Direct response from senior architects within 2 hours.
      </p>
    </form>
  );
}
