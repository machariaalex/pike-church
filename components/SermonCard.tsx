"use client";

import { Play, Headphones, Calendar, User, Clock } from "lucide-react";

/* -------------------------------------------------------
   SermonCard – displays a single sermon with play controls
------------------------------------------------------- */
export interface Sermon {
  id: number;
  title: string;
  speaker: string;
  date: string;
  duration: string;
  series?: string;
  scripture?: string;
  videoUrl?: string;
  audioUrl?: string;
  thumbnail?: string;
}

interface SermonCardProps {
  sermon: Sermon;
}

export default function SermonCard({ sermon }: SermonCardProps) {
  return (
    <article
      className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden hover:shadow-md transition-shadow duration-300 group"
      aria-labelledby={`sermon-title-${sermon.id}`}
    >
      {/* Thumbnail / color band */}
      <div className="h-2 bg-linear-to-r from-blue-500 to-sky-400" />

      <div className="p-6">
        {/* Series badge */}
        {sermon.series && (
          <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 mb-3">
            {sermon.series}
          </span>
        )}

        <h3
          id={`sermon-title-${sermon.id}`}
          className="font-merriweather font-bold text-lg text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug mb-1"
        >
          {sermon.title}
        </h3>

        {sermon.scripture && (
          <p className="text-sm text-amber-700 dark:text-amber-400 italic mb-3">
            {sermon.scripture}
          </p>
        )}

        {/* Meta row */}
        <div className="flex flex-wrap gap-3 text-xs text-gray-500 dark:text-slate-400 mb-5">
          <span className="flex items-center gap-1">
            <User size={12} aria-hidden="true" /> {sermon.speaker}
          </span>
          <span className="flex items-center gap-1">
            <Calendar size={12} aria-hidden="true" /> {sermon.date}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={12} aria-hidden="true" /> {sermon.duration}
          </span>
        </div>

        {/* Action buttons */}
        <div className="flex gap-2">
          {sermon.videoUrl !== undefined && (
            <button
              onClick={() => alert("Video player would open here.")}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition-colors"
              aria-label={`Watch video sermon: ${sermon.title}`}
            >
              <Play size={13} aria-hidden="true" /> Watch
            </button>
          )}
          {sermon.audioUrl !== undefined && (
            <button
              onClick={() => alert("Audio player would open here.")}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-slate-300 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 text-xs font-medium transition-colors"
              aria-label={`Listen to audio sermon: ${sermon.title}`}
            >
              <Headphones size={13} aria-hidden="true" /> Listen
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
