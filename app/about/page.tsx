import type { Metadata } from "next";
import Image from "next/image";
import SectionHeader from "@/components/SectionHeader";
import { CheckCircle, BookOpen, Music, Users, ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Pike County Church of Christ — our history, mission, beliefs, and leadership.",
};

/* -------------------------------------------------------
   What We Believe – Church of Christ doctrinal points
------------------------------------------------------- */
const BELIEFS = [
  {
    title: "The Bible as Sole Authority",
    desc: "We accept the Bible — Old and New Testaments — as the inspired, inerrant Word of God and the only rule of faith and practice (2 Timothy 3:16–17).",
  },
  {
    title: "Jesus Christ as Lord and Savior",
    desc: "We confess that Jesus is the Christ, the Son of the living God, and the only way of salvation (John 14:6; Acts 4:12).",
  },
  {
    title: "Baptism for the Remission of Sins",
    desc: "We practice baptism by immersion for the forgiveness of sins and the gift of the Holy Spirit, as commanded in Acts 2:38.",
  },
  {
    title: "A Cappella Worship",
    desc: "We worship God in song without mechanical instruments, following the New Testament pattern of singing and making melody in the heart (Ephesians 5:19; Colossians 3:16).",
  },
  {
    title: "The Lord's Supper Every Sunday",
    desc: "We observe the Lord's Supper each first day of the week in remembrance of Christ's death and in anticipation of His return (Acts 20:7; 1 Corinthians 11:23–26).",
  },
  {
    title: "Autonomy of the Local Congregation",
    desc: "Each congregation is self-governing under elders, with no earthly denominational headquarters, following the New Testament church model.",
  },
  {
    title: "Christians Only",
    desc: "We seek to be Christians only — not members of any denomination — wearing only the name of Christ and following only His Word.",
  },
];

/* -------------------------------------------------------
   Leadership
------------------------------------------------------- */
const ELDERS = [
  { name: "Elder Thomas Harmon", role: "Elder",            tenure: "Elder since 2008" },
  { name: "Elder Robert Coleman", role: "Elder",           tenure: "Elder since 2015" },
  { name: "Elder David Muncy",    role: "Elder",           tenure: "Elder since 2019" },
];

const MINISTERS = [
  { name: "Bro. James Wilson",  role: "Preaching Minister", tenure: "Serving since 2012" },
  { name: "Bro. Marcus Greene", role: "Youth Minister",     tenure: "Serving since 2018" },
];

/* Returns the initials for a name string, e.g. "Elder Thomas Harmon" → "TH" */
function initials(name: string) {
  const words = name.replace(/^(Elder|Bro\.|Sister)\s+/i, "").split(" ");
  return words.map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}

/* -------------------------------------------------------
   About Page
------------------------------------------------------- */
export default function AboutPage() {
  return (
    <div>
      {/* ── Page Hero ── */}
      <section
        className="relative py-24 bg-linear-to-br from-slate-800 to-blue-900 text-white text-center overflow-hidden"
        aria-label="About page header"
      >
        <div className="absolute inset-0 opacity-20" aria-hidden="true">
          <Image
            src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=1920&q=60"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <p className="text-blue-300 font-semibold text-sm uppercase tracking-widest mb-3">
            Our Story
          </p>
          <h1 className="font-merriweather font-black text-4xl sm:text-5xl mb-4">
            About Our Congregation
          </h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto leading-relaxed">
            Rooted in faith, grounded in scripture, and devoted to one another
            and to Christ.
          </p>
        </div>
      </section>

      {/* ── Who We Are ── */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader
                eyebrow="Who We Are"
                title="A Family of Believers in Eastern Kentucky"
                centered={false}
              />
              <p className="text-gray-600 dark:text-slate-400 leading-relaxed mb-4">
                Pike County Church of Christ has been a pillar of faith in eastern Kentucky
                for over 100 years. We are a congregation of ordinary people who serve an
                extraordinary God — coming together each week to worship, learn, pray, and
                encourage one another.
              </p>
              <p className="text-gray-600 dark:text-slate-400 leading-relaxed mb-4">
                Our roots go back to the Restoration Movement of the early 19th century,
                a call to return to the New Testament pattern of the church as established
                by Christ and His apostles — no creeds but Christ, no book but the Bible.
              </p>
              <p className="text-gray-600 dark:text-slate-400 leading-relaxed">
                We welcome everyone — from those exploring faith for the first time, to
                long-time Christians seeking a home. Come worship with us and experience
                the warmth of our church family.
              </p>
            </div>
            <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-video">
              <Image
                src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=800&q=80"
                alt="Congregation gathered in worship at Pike County Church of Christ"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission & Vision ── */}
      <section className="py-20 bg-gray-50 dark:bg-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Purpose"
            title="Mission & Vision"
            subtitle="Everything we do flows from two great commandments: love God and love our neighbor."
          />
          <div className="grid sm:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-gray-100 dark:border-slate-700 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center mb-5">
                <BookOpen size={22} className="text-blue-600 dark:text-blue-400" aria-hidden="true" />
              </div>
              <h3 className="font-merriweather font-bold text-xl text-gray-900 dark:text-white mb-3">
                Our Mission
              </h3>
              <p className="text-gray-600 dark:text-slate-400 leading-relaxed">
                To glorify God by proclaiming the gospel of Jesus Christ, making disciples
                through baptism and teaching, and edifying one another in love — all
                according to the pattern of the New Testament church.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-gray-100 dark:border-slate-700 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center mb-5">
                <Users size={22} className="text-green-600 dark:text-green-400" aria-hidden="true" />
              </div>
              <h3 className="font-merriweather font-bold text-xl text-gray-900 dark:text-white mb-3">
                Our Vision
              </h3>
              <p className="text-gray-600 dark:text-slate-400 leading-relaxed">
                To be a thriving, Spirit-filled congregation that reaches Pike County and
                beyond with the good news of Christ — a community where the lost are found,
                the broken are healed, and every member grows to maturity in Christ.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── What We Believe ── */}
      <section className="py-20 bg-white dark:bg-slate-900" aria-labelledby="beliefs-heading">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Doctrine"
            title="What We Believe"
            subtitle="Our beliefs are drawn entirely from the New Testament — we strive to speak where the Bible speaks and be silent where the Bible is silent."
          />

          {/* Worship note */}
          <div className="flex items-start gap-4 p-5 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 mb-8">
            <Music size={20} className="text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-gray-900 dark:text-white text-sm">
                Note on Worship
              </p>
              <p className="text-sm text-gray-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                We worship a cappella (voice only) because the New Testament instructs
                Christians to sing — not to play instruments. This is not a preference
                but a sincere conviction to follow the pattern of the early church.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {BELIEFS.map((belief, i) => (
              <div
                key={i}
                className="flex gap-4 p-5 rounded-xl bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 hover:border-blue-200 dark:hover:border-blue-700 transition-colors"
              >
                <CheckCircle
                  size={20}
                  className="text-blue-600 dark:text-blue-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1 flex items-center gap-1">
                    <ChevronRight size={14} className="text-blue-400" aria-hidden="true" />
                    {belief.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed">
                    {belief.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Leadership ── */}
      <section className="py-20 bg-gray-50 dark:bg-slate-800" aria-labelledby="leadership-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Leadership"
            title="Elders & Ministers"
            subtitle="Our congregation is led by godly men who serve, shepherd, and protect our church family."
          />

          {/* Elders */}
          <h3 className="font-merriweather font-bold text-xl text-gray-900 dark:text-white mb-6 text-center">
            Elders
          </h3>
          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            {ELDERS.map((person) => (
              <div
                key={person.name}
                className="bg-white dark:bg-slate-900 rounded-2xl p-6 text-center shadow-sm border border-gray-100 dark:border-slate-700"
              >
                {/* Initials avatar — no photo needed */}
                <div className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-blue-100 dark:border-blue-900 bg-blue-600 flex items-center justify-center">
                  <span className="text-white font-bold text-2xl tracking-wide">
                    {initials(person.name)}
                  </span>
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  {person.name}
                </h4>
                <p className="text-sm text-blue-600 dark:text-blue-400 mt-0.5">
                  {person.role}
                </p>
                <p className="text-xs text-gray-500 dark:text-slate-500 mt-1">
                  {person.tenure}
                </p>
              </div>
            ))}
          </div>

          {/* Ministers */}
          <h3 className="font-merriweather font-bold text-xl text-gray-900 dark:text-white mb-6 text-center">
            Ministers
          </h3>
          <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {MINISTERS.map((person) => (
              <div
                key={person.name}
                className="bg-white dark:bg-slate-900 rounded-2xl p-6 text-center shadow-sm border border-gray-100 dark:border-slate-700"
              >
                {/* Initials avatar — no photo needed */}
                <div className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-blue-100 dark:border-blue-900 bg-sky-600 flex items-center justify-center">
                  <span className="text-white font-bold text-2xl tracking-wide">
                    {initials(person.name)}
                  </span>
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  {person.name}
                </h4>
                <p className="text-sm text-blue-600 dark:text-blue-400 mt-0.5">
                  {person.role}
                </p>
                <p className="text-xs text-gray-500 dark:text-slate-500 mt-1">
                  {person.tenure}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
