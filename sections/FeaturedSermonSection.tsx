"use client";

import Link from "next/link";
import { Play, Headphones, ArrowRight, BookOpen } from "lucide-react";

/* -------------------------------------------------------
   FeaturedSermonSection – spotlight on the latest sermon
------------------------------------------------------- */
export default function FeaturedSermonSection() {
  return (
    <section
      className="py-20 bg-gray-50 dark:bg-slate-800"
      aria-labelledby="featured-sermon-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">
            Latest Message
          </p>
          <h2
            id="featured-sermon-heading"
            className="font-merriweather font-bold text-3xl sm:text-4xl text-gray-900 dark:text-white"
          >
            Featured Sermon
          </h2>
          <div className="h-1 w-14 rounded-full bg-linear-to-r from-blue-500 to-sky-400 mx-auto mt-4" />
        </div>

        {/* Featured card */}
        <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-3xl shadow-lg overflow-hidden border border-gray-100 dark:border-slate-700">
          <div className="grid md:grid-cols-5">

            {/* Video placeholder thumbnail */}
            <div className="md:col-span-2 relative bg-linear-to-br from-blue-700 to-slate-800 flex items-center justify-center min-h-[220px]">
              {/* Play button overlay */}
              <button
                onClick={() => alert("Video player would open here.")}
                className="group flex items-center justify-center w-16 h-16 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-colors border-2 border-white/50"
                aria-label="Play featured sermon video"
              >
                <Play
                  size={28}
                  className="text-white ml-1 group-hover:scale-110 transition-transform"
                  aria-hidden="true"
                />
              </button>

              {/* Label */}
              <span className="absolute bottom-4 left-4 text-xs text-white/70 flex items-center gap-1">
                <BookOpen size={11} aria-hidden="true" /> Video Sermon
              </span>
            </div>

            {/* Content */}
            <div className="md:col-span-3 p-8 flex flex-col justify-center">
              <span className="inline-block px-3 py-0.5 rounded-full text-xs font-medium bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 mb-3 w-fit">
                Gospel Series
              </span>

              <h3 className="font-merriweather font-bold text-2xl text-gray-900 dark:text-white mb-2 leading-snug">
                The Unchanging Gospel in a Changing World
              </h3>

              <p className="text-amber-700 dark:text-amber-400 italic text-sm mb-1">
                Romans 1:16 – &ldquo;For I am not ashamed of the gospel…&rdquo;
              </p>

              <p className="text-sm text-gray-500 dark:text-slate-400 mb-4">
                Bro. James Wilson &middot; March 16, 2025 &middot; 42 min
              </p>

              <p className="text-gray-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                In this powerful message, Bro. Wilson reminds us that the power of
                the gospel has not diminished — it remains the only answer to
                humanity&apos;s deepest need. A must-hear for every believer.
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => alert("Video player would open here.")}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors"
                >
                  <Play size={14} aria-hidden="true" /> Watch Now
                </button>
                <button
                  onClick={() => alert("Audio player would open here.")}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-slate-300 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 text-sm font-medium transition-colors"
                >
                  <Headphones size={14} aria-hidden="true" /> Listen
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Link to all sermons */}
        <div className="text-center mt-10">
          <Link
            href="/sermons"
            className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold text-sm hover:gap-3 transition-all"
          >
            View All Sermons <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
