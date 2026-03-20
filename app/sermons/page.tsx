"use client";

import { useState, useMemo } from "react";
import SermonCard, { type Sermon } from "@/components/SermonCard";
import SectionHeader from "@/components/SectionHeader";
import { Search, Filter } from "lucide-react";

/* -------------------------------------------------------
   Sermon data (placeholder — in production, fetch from CMS/API)
------------------------------------------------------- */
const SERMONS: Sermon[] = [
  {
    id: 1,
    title: "The Unchanging Gospel in a Changing World",
    speaker: "Bro. James Wilson",
    date: "March 16, 2025",
    duration: "42 min",
    series: "Gospel Series",
    scripture: "Romans 1:16",
    videoUrl: "#",
    audioUrl: "#",
  },
  {
    id: 2,
    title: "What Does It Mean to Be Born Again?",
    speaker: "Bro. James Wilson",
    date: "March 9, 2025",
    duration: "38 min",
    series: "Gospel Series",
    scripture: "John 3:1–7",
    videoUrl: "#",
    audioUrl: "#",
  },
  {
    id: 3,
    title: "The Power of Prayer",
    speaker: "Bro. Marcus Greene",
    date: "March 2, 2025",
    duration: "35 min",
    series: "Foundations",
    scripture: "James 5:13–18",
    audioUrl: "#",
  },
  {
    id: 4,
    title: "Living as Salt and Light",
    speaker: "Bro. James Wilson",
    date: "February 23, 2025",
    duration: "44 min",
    series: "Sermon on the Mount",
    scripture: "Matthew 5:13–16",
    videoUrl: "#",
    audioUrl: "#",
  },
  {
    id: 5,
    title: "Facing Trials with Faith",
    speaker: "Bro. Marcus Greene",
    date: "February 16, 2025",
    duration: "40 min",
    series: "Foundations",
    scripture: "James 1:2–4",
    videoUrl: "#",
    audioUrl: "#",
  },
  {
    id: 6,
    title: "The Great Commission — Our Calling Today",
    speaker: "Bro. James Wilson",
    date: "February 9, 2025",
    duration: "37 min",
    series: "Evangelism",
    scripture: "Matthew 28:18–20",
    audioUrl: "#",
  },
  {
    id: 7,
    title: "Grace — God's Undeserved Gift",
    speaker: "Bro. James Wilson",
    date: "February 2, 2025",
    duration: "46 min",
    series: "Gospel Series",
    scripture: "Ephesians 2:8–9",
    videoUrl: "#",
    audioUrl: "#",
  },
  {
    id: 8,
    title: "The Lord's Supper — Remembering Christ",
    speaker: "Elder Thomas Harmon",
    date: "January 26, 2025",
    duration: "28 min",
    series: "Worship",
    scripture: "1 Corinthians 11:23–26",
    audioUrl: "#",
  },
  {
    id: 9,
    title: "Raising Children in the Lord",
    speaker: "Bro. Marcus Greene",
    date: "January 19, 2025",
    duration: "41 min",
    series: "Family",
    scripture: "Proverbs 22:6",
    videoUrl: "#",
    audioUrl: "#",
  },
];

/* Unique speakers and series for filter dropdowns */
const SPEAKERS = ["All Speakers", ...Array.from(new Set(SERMONS.map((s) => s.speaker)))];
const SERIES_LIST = ["All Series", ...Array.from(new Set(SERMONS.map((s) => s.series).filter(Boolean)))];

/* -------------------------------------------------------
   Sermons Page
------------------------------------------------------- */
export default function SermonsPage() {
  const [query, setQuery] = useState("");
  const [speaker, setSpeaker] = useState("All Speakers");
  const [series, setSeries] = useState("All Series");

  /* Filter logic */
  const filtered = useMemo(() => {
    return SERMONS.filter((s) => {
      const matchQuery =
        query === "" ||
        s.title.toLowerCase().includes(query.toLowerCase()) ||
        s.speaker.toLowerCase().includes(query.toLowerCase()) ||
        (s.scripture ?? "").toLowerCase().includes(query.toLowerCase());
      const matchSpeaker = speaker === "All Speakers" || s.speaker === speaker;
      const matchSeries = series === "All Series" || s.series === series;
      return matchQuery && matchSpeaker && matchSeries;
    });
  }, [query, speaker, series]);

  return (
    <div>
      {/* ── Page Hero ── */}
      <section className="py-24 bg-linear-to-br from-slate-800 to-blue-900 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <p className="text-blue-300 font-semibold text-sm uppercase tracking-widest mb-3">
            God&apos;s Word Proclaimed
          </p>
          <h1 className="font-merriweather font-black text-4xl sm:text-5xl mb-4">
            Sermons
          </h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto leading-relaxed">
            Watch or listen to messages from our ministers — grounded in Scripture
            and relevant to daily life.
          </p>
        </div>
      </section>

      {/* ── Filters ── */}
      <section className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700 sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                aria-hidden="true"
              />
              <input
                type="search"
                placeholder="Search by title, speaker, or scripture…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
                aria-label="Search sermons"
              />
            </div>

            {/* Speaker filter */}
            <div className="relative">
              <Filter
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                aria-hidden="true"
              />
              <select
                value={speaker}
                onChange={(e) => setSpeaker(e.target.value)}
                className="pl-8 pr-8 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
                aria-label="Filter by speaker"
              >
                {SPEAKERS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* Series filter */}
            <div className="relative">
              <Filter
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                aria-hidden="true"
              />
              <select
                value={series}
                onChange={(e) => setSeries(e.target.value)}
                className="pl-8 pr-8 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
                aria-label="Filter by series"
              >
                {SERIES_LIST.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* ── Sermon Grid ── */}
      <section className="py-16 bg-gray-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Result count */}
          <p className="text-sm text-gray-500 dark:text-slate-400 mb-6" role="status" aria-live="polite">
            {filtered.length === SERMONS.length
              ? `Showing all ${SERMONS.length} sermons`
              : `Showing ${filtered.length} of ${SERMONS.length} sermons`}
          </p>

          {filtered.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((sermon) => (
                <SermonCard key={sermon.id} sermon={sermon} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-400 dark:text-slate-500 text-lg mb-2">
                No sermons found matching your search.
              </p>
              <button
                onClick={() => { setQuery(""); setSpeaker("All Speakers"); setSeries("All Series"); }}
                className="text-blue-600 dark:text-blue-400 text-sm hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── Subscribe / Stay Connected ── */}
      <section className="py-16 bg-blue-700 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <SectionHeader
            eyebrow="Never Miss a Message"
            title="Subscribe for Updates"
            subtitle="Get notified when new sermons are posted. Grow in the Word every week."
            light
          />
          <form
            onSubmit={(e) => { e.preventDefault(); alert("Subscription feature coming soon!"); }}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              required
              placeholder="Your email address"
              className="flex-1 px-4 py-2.5 rounded-full text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-white"
              aria-label="Email address for sermon updates"
            />
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-white text-blue-700 font-semibold text-sm hover:bg-blue-50 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
