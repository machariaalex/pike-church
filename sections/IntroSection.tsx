import Image from "next/image";
import Link from "next/link";
import { BookOpen, Heart, Users } from "lucide-react";

/* -------------------------------------------------------
   IntroSection – brief "who we are" with image and pillars
------------------------------------------------------- */
const PILLARS = [
  {
    icon: BookOpen,
    title: "Bible-Centered",
    desc: "Every sermon, class, and practice is grounded in the authority of Scripture.",
  },
  {
    icon: Heart,
    title: "Christ-Focused",
    desc: "Jesus Christ is the cornerstone of all we do — our hope and our salvation.",
  },
  {
    icon: Users,
    title: "Community-Driven",
    desc: "We are a family. We serve, encourage, and grow together in love.",
  },
];

export default function IntroSection() {
  return (
    <section
      className="py-20 bg-white dark:bg-slate-900"
      aria-labelledby="intro-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Image */}
          <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/3]">
            <Image
              src="https://images.unsplash.com/photo-1438032005730-c779502df39b?w=800&q=80"
              alt="Members of Pike County Church of Christ in fellowship"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Floating scripture card */}
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
              <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-1">
                Our Foundation
              </p>
              <p className="font-merriweather italic text-gray-800 dark:text-white text-sm leading-relaxed">
                &ldquo;For no one can lay a foundation other than that which is laid,
                which is Jesus Christ.&rdquo;
              </p>
              <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
                — 1 Corinthians 3:11
              </p>
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">
              Who We Are
            </p>
            <h2
              id="intro-heading"
              className="font-merriweather font-bold text-3xl sm:text-4xl text-gray-900 dark:text-white mb-5 leading-tight"
            >
              A Family Rooted in the Word of God
            </h2>
            <div className="h-1 w-14 rounded-full bg-linear-to-r from-blue-500 to-sky-400 mb-6" />

            <p className="text-gray-600 dark:text-slate-400 leading-relaxed mb-4">
              For over a century, Pike County Church of Christ has been a beacon of
              light in eastern Kentucky. We are a congregation of believers who
              strive to worship God according to His Word — with singing, prayer,
              the Lord&apos;s Supper, giving, and preaching.
            </p>
            <p className="text-gray-600 dark:text-slate-400 leading-relaxed mb-8">
              Whether you are searching for faith for the first time or looking
              for a community to call home, our doors are open to you. Come as
              you are — and grow as God intends.
            </p>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition-colors"
            >
              Learn More About Us
            </Link>
          </div>
        </div>

        {/* Three pillars */}
        <div className="grid sm:grid-cols-3 gap-6 mt-16">
          {PILLARS.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="text-center p-6 rounded-2xl bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 mb-4">
                <Icon size={22} aria-hidden="true" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                {title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
