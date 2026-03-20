"use client";

import { useState } from "react";
import type { Metadata } from "next";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Youtube,
  Send,
  CheckCircle,
} from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

/* -------------------------------------------------------
   Contact Page – form, location, map, social media
------------------------------------------------------- */

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  /* Simple client-side validation */
  function validate(): boolean {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email address.";
    if (!form.message.trim()) e.message = "Message is required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    /* In production, POST to an API route or form service (e.g. Resend, Formspree) */
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
    setForm(INITIAL_FORM);
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  return (
    <div>
      {/* ── Page Hero ── */}
      <section className="py-24 bg-linear-to-br from-slate-800 to-sky-900 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <p className="text-sky-300 font-semibold text-sm uppercase tracking-widest mb-3">
            We&apos;d Love to Hear from You
          </p>
          <h1 className="font-merriweather font-black text-4xl sm:text-5xl mb-4">
            Contact Us
          </h1>
          <p className="text-sky-100 text-lg max-w-xl mx-auto leading-relaxed">
            Have a question, prayer request, or want to visit? Reach out — our
            doors and hearts are open.
          </p>
        </div>
      </section>

      {/* ── Contact grid ── */}
      <section className="py-20 bg-gray-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">

            {/* ── Left: Info + Map ── */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <SectionHeader
                  eyebrow="Our Location"
                  title="Find Us"
                  centered={false}
                />

                <address className="not-italic space-y-4 text-sm text-gray-700 dark:text-slate-300">
                  <p className="flex items-start gap-3">
                    <MapPin size={18} className="text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      123 Church Street<br />
                      Pikeville, KY 41501
                    </span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Phone size={18} className="text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
                    <a href="tel:+16065551234" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                      (606) 555-1234
                    </a>
                  </p>
                  <p className="flex items-center gap-3">
                    <Mail size={18} className="text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
                    <a
                      href="mailto:info@pikecountycoc.org"
                      className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      info@pikecountycoc.org
                    </a>
                  </p>
                </address>
              </div>

              {/* Service times */}
              <div className="p-5 rounded-2xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800">
                <div className="flex items-center gap-2 mb-3">
                  <Clock size={16} className="text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                    Service Times
                  </h3>
                </div>
                <div className="space-y-2 text-sm text-gray-700 dark:text-slate-300">
                  <div className="flex justify-between">
                    <span>Sunday Bible Classes</span>
                    <span className="font-medium">9:00 AM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday Worship</span>
                    <span className="font-medium">10:00 AM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday Evening</span>
                    <span className="font-medium">6:00 PM</span>
                  </div>
                  <div className="flex justify-between border-t border-blue-200 dark:border-blue-700 pt-2 mt-2">
                    <span>Wednesday Bible Study</span>
                    <span className="font-medium">7:00 PM</span>
                  </div>
                </div>
              </div>

              {/* Social media */}
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-3">
                  Follow Us
                </h3>
                <div className="flex gap-3">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors"
                    aria-label="Follow us on Facebook"
                  >
                    <Facebook size={15} aria-hidden="true" /> Facebook
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors"
                    aria-label="Watch us on YouTube"
                  >
                    <Youtube size={15} aria-hidden="true" /> YouTube
                  </a>
                </div>
              </div>

              {/* Embedded Google Map placeholder */}
              <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-slate-700 shadow-sm" aria-label="Church location map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3156.345!2d-82.519!3d37.479!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDI4JzQ0LjQiTiA4MsKwMzEnMDguNCJX!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Pike County Church of Christ location on Google Maps"
                />
              </div>
            </div>

            {/* ── Right: Contact Form ── */}
            <div className="lg:col-span-3">
              <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-700 p-8">
                {submitted ? (
                  /* Success state */
                  <div className="text-center py-12" role="alert" aria-live="polite">
                    <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle size={32} className="text-green-600 dark:text-green-400" aria-hidden="true" />
                    </div>
                    <h2 className="font-merriweather font-bold text-2xl text-gray-900 dark:text-white mb-2">
                      Message Received!
                    </h2>
                    <p className="text-gray-600 dark:text-slate-400 mb-6 leading-relaxed">
                      Thank you for reaching out. A member of our team will respond
                      within 1–2 business days. God bless you!
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-full border border-gray-300 dark:border-slate-600 text-sm font-medium text-gray-700 dark:text-slate-300 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="font-merriweather font-bold text-2xl text-gray-900 dark:text-white mb-1">
                      Send Us a Message
                    </h2>
                    <p className="text-sm text-gray-500 dark:text-slate-400 mb-6">
                      Fill in the form below and we&apos;ll get back to you soon.
                    </p>

                    <form onSubmit={handleSubmit} noValidate>
                      <div className="grid sm:grid-cols-2 gap-5 mb-5">
                        {/* Name */}
                        <div>
                          <label
                            htmlFor="name"
                            className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5"
                          >
                            Full Name <span aria-hidden="true" className="text-red-500">*</span>
                          </label>
                          <input
                            id="name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            value={form.name}
                            onChange={handleChange}
                            className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                              errors.name
                                ? "border-red-400 dark:border-red-500"
                                : "border-gray-300 dark:border-slate-600"
                            }`}
                            placeholder="John Smith"
                            aria-required="true"
                            aria-describedby={errors.name ? "name-error" : undefined}
                          />
                          {errors.name && (
                            <p id="name-error" className="text-xs text-red-600 dark:text-red-400 mt-1" role="alert">
                              {errors.name}
                            </p>
                          )}
                        </div>

                        {/* Email */}
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5"
                          >
                            Email Address <span aria-hidden="true" className="text-red-500">*</span>
                          </label>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={form.email}
                            onChange={handleChange}
                            className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                              errors.email
                                ? "border-red-400 dark:border-red-500"
                                : "border-gray-300 dark:border-slate-600"
                            }`}
                            placeholder="john@example.com"
                            aria-required="true"
                            aria-describedby={errors.email ? "email-error" : undefined}
                          />
                          {errors.email && (
                            <p id="email-error" className="text-xs text-red-600 dark:text-red-400 mt-1" role="alert">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        {/* Phone */}
                        <div>
                          <label
                            htmlFor="phone"
                            className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5"
                          >
                            Phone Number <span className="text-gray-400">(optional)</span>
                          </label>
                          <input
                            id="phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            value={form.phone}
                            onChange={handleChange}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-slate-600 text-sm bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                            placeholder="(606) 555-0000"
                          />
                        </div>

                        {/* Subject */}
                        <div>
                          <label
                            htmlFor="subject"
                            className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5"
                          >
                            Subject
                          </label>
                          <select
                            id="subject"
                            name="subject"
                            value={form.subject}
                            onChange={handleChange}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-slate-600 text-sm bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                          >
                            <option value="">Select a topic…</option>
                            <option value="general">General Inquiry</option>
                            <option value="visit">Planning a Visit</option>
                            <option value="prayer">Prayer Request</option>
                            <option value="baptism">Question About Baptism</option>
                            <option value="ministry">Ministry Interest</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </div>

                      {/* Message */}
                      <div className="mb-6">
                        <label
                          htmlFor="message"
                          className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5"
                        >
                          Message <span aria-hidden="true" className="text-red-500">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={6}
                          value={form.message}
                          onChange={handleChange}
                          className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none transition-colors ${
                            errors.message
                              ? "border-red-400 dark:border-red-500"
                              : "border-gray-300 dark:border-slate-600"
                          }`}
                          placeholder="Write your message here…"
                          aria-required="true"
                          aria-describedby={errors.message ? "message-error" : undefined}
                        />
                        {errors.message && (
                          <p id="message-error" className="text-xs text-red-600 dark:text-red-400 mt-1" role="alert">
                            {errors.message}
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="flex items-center gap-2 px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold text-sm transition-colors"
                        aria-busy={loading}
                      >
                        {loading ? (
                          <>
                            <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                            </svg>
                            Sending…
                          </>
                        ) : (
                          <>
                            <Send size={15} aria-hidden="true" /> Send Message
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
