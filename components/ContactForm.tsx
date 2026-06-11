"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";

const requirements = [
  "Influencer Marketing Campaign",
  "Government / Public Outreach",
  "Political Communication",
  "Tourism Promotion",
  "Social Media Management",
  "Reputation Management",
  "Crisis Communication",
  "Other",
];

const budgets = [
  "Under ₹5 Lakhs",
  "₹5 – ₹25 Lakhs",
  "₹25 Lakhs – ₹1 Crore",
  "₹1 Crore+",
  "To be discussed",
];

const inputClass =
  "w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-300 transition-all duration-300 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/25";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-4 rounded-2xl border border-navy-100 bg-white p-12 text-center shadow-card"
        role="status"
      >
        <CheckCircle2 className="h-12 w-12 text-gold-500" aria-hidden />
        <h3 className="font-display text-2xl text-navy-900">Request Received</h3>
        <p className="max-w-sm text-sm leading-relaxed text-navy-600">
          Thank you for reaching out. A senior strategist from our team will
          contact you within one business day to schedule your consultation.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="grid gap-5 rounded-2xl border border-navy-100 bg-white p-6 shadow-card sm:grid-cols-2 sm:p-8"
    >
      <div>
        <label htmlFor="fullName" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-700">
          Full Name *
        </label>
        <input id="fullName" name="fullName" required autoComplete="name" placeholder="Your full name" className={inputClass} />
      </div>

      <div>
        <label htmlFor="organization" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-700">
          Organization *
        </label>
        <input id="organization" name="organization" required autoComplete="organization" placeholder="Department, company or institution" className={inputClass} />
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-700">
          Email *
        </label>
        <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@organization.gov.in" className={inputClass} />
      </div>

      <div>
        <label htmlFor="mobile" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-700">
          Mobile Number *
        </label>
        <input id="mobile" name="mobile" type="tel" required autoComplete="tel" placeholder="+91 98XXX XXXXX" className={inputClass} />
      </div>

      <div>
        <label htmlFor="requirement" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-700">
          Campaign Requirement *
        </label>
        <select id="requirement" name="requirement" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Select requirement
          </option>
          {requirements.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="budget" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-700">
          Estimated Budget
        </label>
        <select id="budget" name="budget" defaultValue="" className={inputClass}>
          <option value="" disabled>
            Select budget range
          </option>
          {budgets.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-700">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell us about your objectives, audience and timelines…"
          className={inputClass}
        />
      </div>

      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary w-full sm:w-auto">
          Request Consultation
          <Send className="h-4 w-4" aria-hidden />
        </button>
        <p className="mt-3 text-xs text-navy-400">
          Your information is kept strictly confidential and used only to respond to your enquiry.
        </p>
      </div>
    </form>
  );
}
