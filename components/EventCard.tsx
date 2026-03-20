import { Calendar, Clock, MapPin, Tag } from "lucide-react";

/* -------------------------------------------------------
   EventCard – displays a single upcoming church event
------------------------------------------------------- */
export interface ChurchEvent {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  description: string;
  color?: string; // Tailwind color key for the accent band
}

interface EventCardProps {
  event: ChurchEvent;
}

const CATEGORY_COLORS: Record<string, string> = {
  Worship: "from-blue-500 to-blue-400",
  "Bible Study": "from-amber-500 to-amber-400",
  Youth: "from-green-500 to-emerald-400",
  Community: "from-purple-500 to-violet-400",
  Evangelism: "from-sky-500 to-cyan-400",
  Fellowship: "from-pink-500 to-rose-400",
};

export default function EventCard({ event }: EventCardProps) {
  const gradient = CATEGORY_COLORS[event.category] ?? "from-blue-500 to-sky-400";

  return (
    <article
      className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden hover:shadow-md transition-shadow duration-300"
      aria-labelledby={`event-title-${event.id}`}
    >
      {/* Color accent band */}
      <div className={`h-1.5 bg-linear-to-r ${gradient}`} />

      <div className="p-6">
        {/* Category badge */}
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-slate-300 mb-3">
          <Tag size={10} aria-hidden="true" />
          {event.category}
        </span>

        <h3
          id={`event-title-${event.id}`}
          className="font-merriweather font-bold text-lg text-gray-900 dark:text-white leading-snug mb-3"
        >
          {event.title}
        </h3>

        <p className="text-sm text-gray-600 dark:text-slate-400 mb-4 leading-relaxed">
          {event.description}
        </p>

        {/* Meta details */}
        <div className="space-y-1.5 text-xs text-gray-500 dark:text-slate-400">
          <p className="flex items-center gap-1.5">
            <Calendar size={13} className="text-blue-500" aria-hidden="true" />
            {event.date}
          </p>
          <p className="flex items-center gap-1.5">
            <Clock size={13} className="text-blue-500" aria-hidden="true" />
            {event.time}
          </p>
          <p className="flex items-center gap-1.5">
            <MapPin size={13} className="text-blue-500" aria-hidden="true" />
            {event.location}
          </p>
        </div>
      </div>
    </article>
  );
}
