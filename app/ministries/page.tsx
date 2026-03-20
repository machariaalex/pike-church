import type { Metadata } from "next";
import Image from "next/image";
import MinistryCard, { type Ministry } from "@/components/MinistryCard";
import SectionHeader from "@/components/SectionHeader";
import {
  Users,
  BookOpen,
  Globe,
  Heart,
  Baby,
  Music2,
  GraduationCap,
  HandHeart,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Ministries",
  description:
    "Discover the ministries of Pike County Church of Christ — from youth programs to evangelism, Bible study, and community service.",
};

/* -------------------------------------------------------
   Ministry data
------------------------------------------------------- */
const MINISTRIES: Ministry[] = [
  {
    id: "youth",
    title: "Youth Ministry",
    description:
      "Our youth program builds a strong foundation of faith for children and teenagers through weekly classes, devotionals, summer camps, and fun activities that keep them rooted in Christ.",
    icon: Baby,
    color: "from-green-500 to-emerald-500",
    meetingTime: "Sundays 9 AM & Wednesdays 7 PM",
    contact: "Bro. Marcus Greene",
  },
  {
    id: "bible-study",
    title: "Adult Bible Study",
    description:
      "Dive deeper into God's Word with our adult Bible classes. We study Scripture systematically — book by book — equipping every member to understand, apply, and teach the Bible.",
    icon: BookOpen,
    color: "from-blue-500 to-blue-600",
    meetingTime: "Sundays 9 AM & Wednesdays 7 PM",
    contact: "Elder Robert Coleman",
  },
  {
    id: "evangelism",
    title: "Evangelism",
    description:
      "The Great Commission compels us to go. Our evangelism ministry trains members to share their faith, conducts community outreach, and supports mission work both locally and globally.",
    icon: Globe,
    color: "from-sky-500 to-cyan-500",
    meetingTime: "Monthly planning meetings",
    contact: "Bro. James Wilson",
  },
  {
    id: "womens",
    title: "Women's Ministry",
    description:
      "Our women's ministry provides a loving community for women to grow in faith together through Bible study, prayer, service projects, and fellowship events throughout the year.",
    icon: Heart,
    color: "from-pink-500 to-rose-500",
    meetingTime: "Second Saturday of each month",
    contact: "Sister Carol Harmon",
  },
  {
    id: "mens",
    title: "Men's Ministry",
    description:
      "Iron sharpens iron. Our men gather regularly for prayer, accountability, Bible study, and service — encouraging one another to lead their families and community with godly character.",
    icon: Users,
    color: "from-slate-600 to-slate-700",
    meetingTime: "First Saturday of each month",
    contact: "Elder Thomas Harmon",
  },
  {
    id: "worship-leading",
    title: "Worship Leading",
    description:
      "We worship God in song without instruments, led by men who are trained to lead the congregation in heartfelt, scripturally grounded a cappella praise. Singing training available.",
    icon: Music2,
    color: "from-violet-500 to-purple-600",
    meetingTime: "Sundays & Wednesdays",
    contact: "Contact the church office",
  },
  {
    id: "college",
    title: "College & Young Adults",
    description:
      "Navigating life after high school in Christ. This ministry connects young adults ages 18–30 through Bible study, social events, and mentorship as they build their independent faith.",
    icon: GraduationCap,
    color: "from-amber-500 to-orange-500",
    meetingTime: "Bi-weekly gatherings",
    contact: "Bro. Marcus Greene",
  },
  {
    id: "benevolence",
    title: "Benevolence & Service",
    description:
      "Following Christ's example, we serve those in need — providing food, clothing, assistance, and encouragement to families in Pike County and surrounding areas.",
    icon: HandHeart,
    color: "from-red-500 to-rose-600",
    meetingTime: "Ongoing — contact for needs",
    contact: "Elder David Muncy",
  },
];

/* -------------------------------------------------------
   Ministries Page
------------------------------------------------------- */
export default function MinistriesPage() {
  return (
    <div>
      {/* ── Page Hero ── */}
      <section className="relative py-24 bg-linear-to-br from-slate-800 to-green-900 text-white text-center overflow-hidden">
        <div className="absolute inset-0 opacity-20" aria-hidden="true">
          <Image
            src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1920&q=60"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <p className="text-green-300 font-semibold text-sm uppercase tracking-widest mb-3">
            Serve & Grow
          </p>
          <h1 className="font-merriweather font-black text-4xl sm:text-5xl mb-4">
            Our Ministries
          </h1>
          <p className="text-green-100 text-lg max-w-xl mx-auto leading-relaxed">
            Every member is a minister. Find your place to serve and grow within
            the body of Christ here at Pike County.
          </p>
        </div>
      </section>

      {/* ── Ministry cards ── */}
      <section className="py-20 bg-gray-50 dark:bg-slate-800" aria-labelledby="ministries-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Get Involved"
            title="Find Your Ministry"
            subtitle="From the youngest child to the most seasoned elder, there is a place for everyone to serve God and serve others."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {MINISTRIES.map((ministry) => (
              <MinistryCard key={ministry.id} ministry={ministry} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Get Involved CTA ── */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-video">
              <Image
                src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800&q=80"
                alt="Church members serving together in the community"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">
                Join Us
              </p>
              <h2 className="font-merriweather font-bold text-3xl text-gray-900 dark:text-white mb-4 leading-tight">
                Ready to Serve?
              </h2>
              <div className="h-1 w-14 rounded-full bg-linear-to-r from-blue-500 to-sky-400 mb-6" />
              <p className="text-gray-600 dark:text-slate-400 leading-relaxed mb-4">
                Every ministry at Pike County Church of Christ is built on the
                conviction that every Christian is called to serve. Whether you
                have a visible gift or prefer to serve behind the scenes, there
                is a place for you.
              </p>
              <p className="text-gray-600 dark:text-slate-400 leading-relaxed mb-6">
                Reach out to us and we will help you find the best way to plug in
                and make a difference for the kingdom of God right here in Pike
                County.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition-colors"
              >
                Get Connected
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Scripture encouragement ── */}
      <section className="py-12 bg-blue-700 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <blockquote className="font-merriweather italic text-xl leading-relaxed mb-3">
            &ldquo;And whatever you do, in word or deed, do everything in the name of
            the Lord Jesus, giving thanks to God the Father through him.&rdquo;
          </blockquote>
          <cite className="text-blue-200 text-sm not-italic">
            — Colossians 3:17
          </cite>
        </div>
      </section>
    </div>
  );
}
