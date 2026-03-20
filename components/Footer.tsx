import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Facebook, Youtube } from "lucide-react";

/* -------------------------------------------------------
   Footer – quick links, contact info, scripture, social
------------------------------------------------------- */
const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/sermons", label: "Sermons" },
  { href: "/ministries", label: "Ministries" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
];

const MINISTRIES = [
  { href: "/ministries#youth", label: "Youth Ministry" },
  { href: "/ministries#bible-study", label: "Bible Study" },
  { href: "/ministries#evangelism", label: "Evangelism" },
  { href: "/ministries#womens", label: "Women's Ministry" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="bg-slate-900 dark:bg-slate-950 text-slate-300"
      role="contentinfo"
    >
      {/* ── Scripture banner ── */}
      <div className="bg-blue-700 dark:bg-blue-900 py-6 px-4 text-center">
        <blockquote className="max-w-2xl mx-auto font-merriweather italic text-white text-lg leading-relaxed">
          &ldquo;So then faith comes by hearing, and hearing by the word of God.&rdquo;
        </blockquote>
        <cite className="block mt-2 text-blue-200 text-sm not-italic">
          — Romans 10:17 (NKJV)
        </cite>
      </div>

      {/* ── Main footer grid ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Column 1 – Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="flex items-center justify-center w-10 h-10 rounded-full overflow-hidden border-2 border-blue-800">
                <Image
                  src="/pike_logo.jpg"
                  alt="Pike County Church of Christ logo"
                  width={40}
                  height={40}
                  className="object-cover w-full h-full"
                />
              </span>
              <span className="font-merriweather font-bold text-white text-sm leading-tight">
                Pike County<br />
                <span className="text-blue-400 font-normal">Church of Christ</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              A congregation committed to worshipping God according to His Word —
              welcoming all who seek truth, fellowship, and eternal life in Christ.
            </p>

            {/* Social links */}
            <div className="flex gap-3 mt-5">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="p-2 rounded-full bg-slate-800 hover:bg-blue-600 text-slate-400 hover:text-white transition-colors"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="p-2 rounded-full bg-slate-800 hover:bg-red-600 text-slate-400 hover:text-white transition-colors"
              >
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Column 2 – Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2" role="list">
              {QUICK_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-slate-400 hover:text-blue-400 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 – Ministries */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Ministries
            </h3>
            <ul className="space-y-2" role="list">
              {MINISTRIES.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-slate-400 hover:text-blue-400 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 – Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Find Us
            </h3>
            <address className="not-italic space-y-3 text-sm text-slate-400">
              <p className="flex items-start gap-2">
                <MapPin size={15} className="shrink-0 mt-0.5 text-blue-400" aria-hidden="true" />
                123 Church Street<br />
                Pikeville, KY 41501
              </p>
              <p className="flex items-center gap-2">
                <Phone size={15} className="shrink-0 text-blue-400" aria-hidden="true" />
                <a href="tel:+16065551234" className="hover:text-blue-400 transition-colors">
                  (606) 555-1234
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail size={15} className="shrink-0 text-blue-400" aria-hidden="true" />
                <a
                  href="mailto:info@pikecountycoc.org"
                  className="hover:text-blue-400 transition-colors"
                >
                  info@pikecountycoc.org
                </a>
              </p>
            </address>

            {/* Service times */}
            <div className="mt-5 p-3 rounded-lg bg-slate-800 text-sm">
              <p className="text-white font-semibold mb-1">Service Times</p>
              <p className="text-slate-400">Sunday: 9 AM &amp; 10 AM</p>
              <p className="text-slate-400">Wednesday: 7 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-slate-800 py-4 px-4 text-center text-xs text-slate-500">
        <p>
          &copy; {year} Pike County Church of Christ. All rights reserved.
        </p>
        <p className="mt-1">
          Built to glorify God and serve our community.
        </p>
      </div>
    </footer>
  );
}
