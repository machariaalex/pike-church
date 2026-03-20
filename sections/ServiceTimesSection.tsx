import { Clock, MapPin } from "lucide-react";

/* -------------------------------------------------------
   ServiceTimesSection – worship schedule highlight
------------------------------------------------------- */
const SERVICES = [
  {
    day: "Sunday",
    times: [
      { label: "Bible Classes", time: "9:00 AM" },
      { label: "Morning Worship", time: "10:00 AM" },
      { label: "Evening Worship", time: "6:00 PM" },
    ],
  },
  {
    day: "Wednesday",
    times: [
      { label: "Bible Study", time: "7:00 PM" },
    ],
  },
];

export default function ServiceTimesSection() {
  return (
    <section
      className="py-20 bg-linear-to-br from-blue-700 via-blue-600 to-sky-600 relative overflow-hidden"
      aria-labelledby="services-heading"
    >
      {/* Decorative circles */}
      <div
        className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/5"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-white/5"
        aria-hidden="true"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-200 mb-2">
          Join Us
        </p>
        <h2
          id="services-heading"
          className="font-merriweather font-bold text-3xl sm:text-4xl text-white mb-4"
        >
          Service Times
        </h2>
        <div className="h-1 w-14 rounded-full bg-white/50 mx-auto mb-10" />

        {/* Service cards */}
        <div className="grid sm:grid-cols-2 gap-6 mb-10">
          {SERVICES.map((s) => (
            <div
              key={s.day}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 text-left"
            >
              <h3 className="text-white font-bold text-xl font-merriweather mb-4 flex items-center gap-2">
                <Clock size={18} className="text-blue-200" aria-hidden="true" />
                {s.day}
              </h3>
              <ul className="space-y-2">
                {s.times.map(({ label, time }) => (
                  <li
                    key={label}
                    className="flex justify-between items-center text-sm"
                  >
                    <span className="text-blue-100">{label}</span>
                    <span className="text-white font-semibold">{time}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Location */}
        <div className="flex items-center justify-center gap-2 text-blue-100 text-sm">
          <MapPin size={15} aria-hidden="true" />
          <span>123 Church Street, Pikeville, KY 41501</span>
        </div>

        <a
          href="https://maps.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-full bg-white text-blue-700 font-semibold text-sm hover:bg-blue-50 transition-colors"
        >
          Get Directions
        </a>
      </div>
    </section>
  );
}
