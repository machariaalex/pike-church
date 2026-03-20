import Link from "next/link";
import { BookOpen, Calendar, Users, Phone, Clock, Info, ArrowRight } from "lucide-react";

/* -------------------------------------------------------
   QuickLinksSection – home page navigation hub
------------------------------------------------------- */
const LINKS = [
  {
    href: "/about",
    icon: Info,
    title: "About Us",
    desc: "Learn who we are, what we believe, and meet our leadership.",
    gradient: "from-blue-500 to-blue-700",
    glow: "hover:shadow-blue-200",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    accent: "bg-blue-600",
  },
  {
    href: "/services",
    icon: Clock,
    title: "Service Times",
    desc: "When we meet, where we are, and what to expect on your first visit.",
    gradient: "from-sky-500 to-cyan-600",
    glow: "hover:shadow-sky-200",
    iconBg: "bg-sky-50",
    iconColor: "text-sky-600",
    accent: "bg-sky-500",
  },
  {
    href: "/sermons",
    icon: BookOpen,
    title: "Sermons",
    desc: "Watch or listen to messages straight from the Word of God.",
    gradient: "from-emerald-500 to-green-600",
    glow: "hover:shadow-emerald-200",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    accent: "bg-emerald-500",
  },
  {
    href: "/ministries",
    icon: Users,
    title: "Ministries",
    desc: "Find your place to serve and grow within the body of Christ.",
    gradient: "from-violet-500 to-purple-700",
    glow: "hover:shadow-violet-200",
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
    accent: "bg-violet-500",
  },
  {
    href: "/events",
    icon: Calendar,
    title: "Events",
    desc: "Stay connected with upcoming gatherings and activities.",
    gradient: "from-amber-500 to-orange-600",
    glow: "hover:shadow-amber-200",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    accent: "bg-amber-500",
  },
  {
    href: "/contact",
    icon: Phone,
    title: "Contact",
    desc: "Reach out to us — we would love to hear from you.",
    gradient: "from-rose-500 to-pink-600",
    glow: "hover:shadow-rose-200",
    iconBg: "bg-rose-50",
    iconColor: "text-rose-600",
    accent: "bg-rose-500",
  },
];

export default function QuickLinksSection() {
  return (
    <section
      className="relative py-24 overflow-hidden bg-gray-50"
      aria-labelledby="quick-links-heading"
    >
      {/* Subtle dot-grid pattern */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle, #cbd5e1 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />

      {/* Soft colour blobs for depth */}
      <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-blue-100 blur-3xl opacity-50" aria-hidden="true" />
      <div className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full bg-sky-100 blur-3xl opacity-50" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section header ── */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold uppercase tracking-widest mb-4">
            Explore
          </span>
          <h2
            id="quick-links-heading"
            className="font-merriweather font-black text-4xl sm:text-5xl text-gray-900 leading-tight"
          >
            How Can We{" "}
            <span className="relative inline-block">
              Help You?
              {/* Underline accent */}
              <span className="absolute -bottom-1 left-0 right-0 h-1 rounded-full bg-linear-to-r from-blue-500 to-sky-400" aria-hidden="true" />
            </span>
          </h2>
          <p className="mt-6 text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
            Whether you&apos;re visiting for the first time or looking to get more
            involved, you&apos;ll find what you need below.
          </p>
        </div>

        {/* ── Cards ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {LINKS.map(({ href, icon: Icon, title, desc, gradient, glow, iconBg, iconColor, accent }) => (
            <Link
              key={href}
              href={href}
              className={`group relative bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl ${glow} hover:-translate-y-2 transition-all duration-300 flex flex-col`}
              aria-label={`${title} – ${desc}`}
            >
              {/* Top colour bar that slides in on hover */}
              <div className={`h-1 w-full bg-linear-to-r ${gradient} scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} aria-hidden="true" />

              <div className="p-7 flex flex-col flex-1">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl ${iconBg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`} aria-hidden="true">
                  <Icon size={26} className={iconColor} strokeWidth={1.8} />
                </div>

                {/* Text */}
                <h3 className="font-merriweather font-bold text-xl text-gray-900 mb-2 group-hover:text-blue-700 transition-colors duration-200">
                  {title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed flex-1">
                  {desc}
                </p>

                {/* CTA row */}
                <div className="mt-6 flex items-center justify-between">
                  <span className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${iconColor} group-hover:gap-3 transition-all duration-200`}>
                    Visit page
                    <ArrowRight size={14} aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200" />
                  </span>

                  {/* Small coloured dot */}
                  <span className={`w-2.5 h-2.5 rounded-full ${accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} aria-hidden="true" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
