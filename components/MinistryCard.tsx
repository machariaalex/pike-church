import { LucideIcon } from "lucide-react";

/* -------------------------------------------------------
   MinistryCard – displays a single church ministry
------------------------------------------------------- */
export interface Ministry {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string; // Tailwind gradient classes
  meetingTime?: string;
  contact?: string;
}

interface MinistryCardProps {
  ministry: Ministry;
}

export default function MinistryCard({ ministry }: MinistryCardProps) {
  const Icon = ministry.icon;

  return (
    <article
      id={ministry.id}
      className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-slate-700 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
      aria-labelledby={`ministry-title-${ministry.id}`}
    >
      {/* Icon */}
      <div
        className={`w-12 h-12 rounded-xl bg-linear-to-br ${ministry.color} flex items-center justify-center mb-4`}
        aria-hidden="true"
      >
        <Icon size={22} className="text-white" />
      </div>

      <h3
        id={`ministry-title-${ministry.id}`}
        className="font-merriweather font-bold text-lg text-gray-900 dark:text-white mb-2"
      >
        {ministry.title}
      </h3>

      <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed mb-4">
        {ministry.description}
      </p>

      {/* Optional details */}
      {ministry.meetingTime && (
        <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">
          🕐 {ministry.meetingTime}
        </p>
      )}
      {ministry.contact && (
        <p className="text-xs text-gray-500 dark:text-slate-500 mt-1">
          Contact: {ministry.contact}
        </p>
      )}
    </article>
  );
}
