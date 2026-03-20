import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionHeader from "@/components/SectionHeader";
import {
  Clock,
  MapPin,
  Car,
  Baby,
  Accessibility,
  HelpCircle,
  Music,
  BookOpen,
  Heart,
  Coffee,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Service Times",
  description:
    "Find out when Pike County Church of Christ meets, where we are located, and what to expect on your first visit.",
};

/* -------------------------------------------------------
   Weekly schedule
------------------------------------------------------- */
const SCHEDULE = [
  {
    day: "Sunday",
    accent: "bg-blue-600",
    services: [
      {
        name: "Bible Classes",
        time: "9:00 AM",
        desc: "In-depth study for all ages — adults, teens, and children in separate age-appropriate classrooms.",
        icon: BookOpen,
      },
      {
        name: "Morning Worship",
        time: "10:00 AM",
        desc: "Our main assembly: a cappella singing, prayer, the Lord's Supper, giving, and a message from Scripture.",
        icon: Music,
      },
      {
        name: "Evening Worship",
        time: "6:00 PM",
        desc: "A more intimate assembly with additional Bible teaching, singing, and congregational prayer.",
        icon: Heart,
      },
    ],
  },
  {
    day: "Wednesday",
    accent: "bg-sky-500",
    services: [
      {
        name: "Midweek Bible Study",
        time: "7:00 PM",
        desc: "Classes for every age group to grow deeper in God's Word together mid-week.",
        icon: BookOpen,
      },
    ],
  },
];

/* -------------------------------------------------------
   First-visit FAQs
------------------------------------------------------- */
const FAQS = [
  {
    q: "What should I wear?",
    a: "Come as you are. Some members dress formally; others casually. There is no dress code — what matters is that you come.",
  },
  {
    q: "How long is the Sunday morning service?",
    a: "Bible classes run about 45 minutes. The morning worship service is typically 60–70 minutes.",
  },
  {
    q: "Is there anything for my children?",
    a: "Yes! We have age-appropriate Bible classes for toddlers through teenagers, staffed by caring, screened volunteers.",
  },
  {
    q: "Do you use instruments in worship?",
    a: "No. We worship with voice only (a cappella), following the New Testament pattern of singing to God from the heart.",
  },
  {
    q: "Will I be put on the spot as a visitor?",
    a: "Never. Visitors are warmly welcomed but never singled out or pressured. Come, observe, and feel at home.",
  },
  {
    q: "Where do I park?",
    a: "We have a free parking lot directly adjacent to the building, with reserved spaces near the entrance for visitors and those with disabilities.",
  },
];

/* -------------------------------------------------------
   Amenities
------------------------------------------------------- */
const AMENITIES = [
  { icon: Baby, label: "Nursery Available" },
  { icon: Accessibility, label: "Wheelchair Accessible" },
  { icon: Car, label: "Free Parking" },
  { icon: Coffee, label: "Fellowship After Service" },
];

/* -------------------------------------------------------
   Services Page
------------------------------------------------------- */
export default function ServicesPage() {
  return (
    <div>
      {/* ── Page Hero ── */}
      <section className="relative py-24 bg-linear-to-br from-slate-800 to-sky-800 text-white text-center overflow-hidden">
        <div className="absolute inset-0 opacity-20" aria-hidden="true">
          <Image
            src="https://images.unsplash.com/photo-1438032005730-c779502df39b?w=1920&q=60"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <p className="text-sky-300 font-semibold text-sm uppercase tracking-widest mb-3">
            Join Us in Worship
          </p>
          <h1 className="font-merriweather font-black text-4xl sm:text-5xl mb-4">
            Service Times
          </h1>
          <p className="text-sky-100 text-lg max-w-xl mx-auto leading-relaxed">
            We gather every week to worship God, study His Word, and encourage
            one another in Christ. All are welcome.
          </p>
        </div>
      </section>

      {/* ── Weekly Schedule ── */}
      <section className="py-20 bg-white dark:bg-slate-900" aria-labelledby="schedule-heading">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Weekly Gatherings"
            title="Our Schedule"
            subtitle="Every service is an opportunity to worship God and grow together as His people."
          />

          <div className="space-y-10">
            {SCHEDULE.map((day) => (
              <div key={day.day}>
                {/* Day label */}
                <div className="flex items-center gap-3 mb-5">
                  <span className={`${day.accent} text-white text-sm font-bold px-4 py-1.5 rounded-full`}>
                    {day.day}
                  </span>
                  <div className="flex-1 h-px bg-gray-200 dark:bg-slate-700" />
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {day.services.map((svc) => {
                    const Icon = svc.icon;
                    return (
                      <div
                        key={svc.name}
                        className="bg-gray-50 dark:bg-slate-800 rounded-2xl p-6 border border-gray-100 dark:border-slate-700 hover:border-blue-200 dark:hover:border-blue-700 hover:shadow-sm transition-all"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center">
                            <Icon size={18} className="text-blue-600 dark:text-blue-400" aria-hidden="true" />
                          </div>
                          <span className="text-sm font-bold text-blue-600 dark:text-blue-400 tabular-nums">
                            {svc.time}
                          </span>
                        </div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                          {svc.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed">
                          {svc.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Location ── */}
      <section className="py-20 bg-gray-50 dark:bg-slate-800" aria-labelledby="location-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Find Us"
            title="Our Location"
            subtitle="We are conveniently located in the heart of Pikeville, Kentucky."
          />

          <div className="grid lg:grid-cols-2 gap-10 items-start">
            {/* Map embed */}
            <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-slate-700 shadow-sm" aria-label="Map showing church location">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3156.345!2d-82.519!3d37.479!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDI4JzQ0LjQiTiA4MsKwMzEnMDguNCJX!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="360"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Pike County Church of Christ on Google Maps"
              />
            </div>

            {/* Address + amenities */}
            <div className="space-y-6">
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-gray-100 dark:border-slate-700">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <MapPin size={17} className="text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  Address
                </h3>
                <address className="not-italic text-gray-700 dark:text-slate-300 leading-relaxed text-sm mb-4">
                  123 Church Street<br />
                  Pikeville, KY 41501
                </address>
                <a
                  href="https://maps.google.com/?q=123+Church+Street+Pikeville+KY+41501"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline"
                >
                  <Car size={14} aria-hidden="true" /> Get Directions
                </a>
              </div>

              {/* Amenities */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-gray-100 dark:border-slate-700">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                  Facilities & Amenities
                </h3>
                <ul className="grid grid-cols-2 gap-3" role="list">
                  {AMENITIES.map(({ icon: Icon, label }) => (
                    <li key={label} className="flex items-center gap-2 text-sm text-gray-700 dark:text-slate-300">
                      <Icon size={15} className="text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
                      {label}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact shortcut */}
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-5 border border-blue-100 dark:border-blue-800">
                <p className="text-sm text-gray-700 dark:text-slate-300 mb-3">
                  <strong className="text-gray-900 dark:text-white">Need to reach us?</strong><br />
                  Call <a href="tel:+16065551234" className="text-blue-600 dark:text-blue-400 hover:underline">(606) 555-1234</a> or{" "}
                  <a href="mailto:info@pikecountycoc.org" className="text-blue-600 dark:text-blue-400 hover:underline">email us</a>.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Send us a message →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── What to Expect ── */}
      <section className="py-20 bg-white dark:bg-slate-900" aria-labelledby="first-visit-heading">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="First Visit"
            title="What to Expect"
            subtitle="We want your first visit to feel warm and comfortable. Here are answers to the questions visitors ask most."
          />

          <div className="grid sm:grid-cols-2 gap-5">
            {FAQS.map(({ q, a }, i) => (
              <div
                key={i}
                className="bg-gray-50 dark:bg-slate-800 rounded-2xl p-6 border border-gray-100 dark:border-slate-700"
              >
                <div className="flex items-start gap-3 mb-2">
                  <HelpCircle size={17} className="text-blue-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm leading-snug">
                    {q}
                  </h3>
                </div>
                <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed pl-8">
                  {a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Plan Your Visit CTA ── */}
      <section className="py-16 bg-linear-to-br from-blue-700 to-sky-600 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-merriweather font-bold text-2xl sm:text-3xl mb-3">
            Ready to Visit?
          </h2>
          <p className="text-blue-100 mb-7 leading-relaxed">
            We&apos;d love to meet you. Let us know you&apos;re coming and we&apos;ll make
            sure someone is ready to welcome you at the door.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-3 rounded-full bg-white text-blue-700 font-semibold text-sm hover:bg-blue-50 transition-colors"
            >
              Contact Us
            </Link>
            <a
              href="https://maps.google.com/?q=123+Church+Street+Pikeville+KY+41501"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-full border-2 border-white/60 hover:border-white text-white font-semibold text-sm transition-colors"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
