import type { Metadata } from "next";
import EventCard, { type ChurchEvent } from "@/components/EventCard";
import SectionHeader from "@/components/SectionHeader";
import { CalendarDays } from "lucide-react";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Stay connected with upcoming events at Pike County Church of Christ — worship services, Bible studies, fellowship gatherings, and community outreach.",
};

/* -------------------------------------------------------
   Events data (placeholder — fetch from CMS/API in production)
------------------------------------------------------- */
const EVENTS: ChurchEvent[] = [
  {
    id: 1,
    title: "Sunday Morning Worship",
    date: "Every Sunday",
    time: "10:00 AM",
    location: "Main Auditorium",
    category: "Worship",
    description:
      "Join us every Sunday morning for a cappella praise, prayer, the Lord's Supper, giving, and a message from God's Word.",
  },
  {
    id: 2,
    title: "Wednesday Evening Bible Study",
    date: "Every Wednesday",
    time: "7:00 PM",
    location: "Fellowship Hall",
    category: "Bible Study",
    description:
      "Mid-week classes for all ages — adults, teens, and children — diving deeper into God's Word together.",
  },
  {
    id: 3,
    title: "Spring Gospel Meeting",
    date: "April 6–11, 2025",
    time: "7:00 PM nightly",
    location: "Main Auditorium",
    category: "Evangelism",
    description:
      "A week of gospel preaching with guest speaker Bro. Nathan Reid from Nashville, TN. Bring a friend and be encouraged by the Word!",
  },
  {
    id: 4,
    title: "Youth Spring Retreat",
    date: "April 18–20, 2025",
    time: "Departs 6:00 PM Friday",
    location: "Pine Mountain State Park",
    category: "Youth",
    description:
      "A weekend of faith, fun, and fellowship for ages 12–18. Bible classes, devotionals, outdoor activities, and lifelong memories.",
  },
  {
    id: 5,
    title: "Women's Day Seminar",
    date: "April 26, 2025",
    time: "9:00 AM – 3:00 PM",
    location: "Fellowship Hall",
    category: "Fellowship",
    description:
      "A full day of inspiration for the women of our congregation. Featuring speakers, small group discussions, and a catered lunch.",
  },
  {
    id: 6,
    title: "Community Food Drive",
    date: "May 3, 2025",
    time: "8:00 AM – 2:00 PM",
    location: "Church Parking Lot",
    category: "Community",
    description:
      "Help us serve Pike County families in need. Bring non-perishable food items or volunteer your time to help sort and distribute.",
  },
  {
    id: 7,
    title: "Vacation Bible School",
    date: "June 2–6, 2025",
    time: "6:30 – 8:30 PM",
    location: "Main Auditorium & Classrooms",
    category: "Youth",
    description:
      "A high-energy week of Bible learning for children ages 3–12. Songs, crafts, games, Bible stories, and snacks!",
  },
  {
    id: 8,
    title: "Men's Breakfast & Bible Study",
    date: "First Saturday Monthly",
    time: "8:00 AM",
    location: "Fellowship Hall",
    category: "Fellowship",
    description:
      "Men gather for breakfast cooked by volunteers, followed by open Bible discussion and prayer. All men welcome!",
  },
  {
    id: 9,
    title: "Baptism & Membership Class",
    date: "May 11, 2025",
    time: "9:00 AM",
    location: "Classroom B",
    category: "Bible Study",
    description:
      "Are you considering baptism or want to understand what the Bible teaches about becoming a Christian? This class is for you.",
  },
];

/* Group events by month/season for visual organization */
const RECURRING = EVENTS.filter((e) =>
  e.date.startsWith("Every") || e.date.includes("Monthly")
);
const UPCOMING = EVENTS.filter(
  (e) => !e.date.startsWith("Every") && !e.date.includes("Monthly")
);

/* -------------------------------------------------------
   Events Page
------------------------------------------------------- */
export default function EventsPage() {
  return (
    <div>
      {/* ── Page Hero ── */}
      <section className="py-24 bg-linear-to-br from-slate-800 to-purple-900 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <p className="text-purple-300 font-semibold text-sm uppercase tracking-widest mb-3">
            Stay Connected
          </p>
          <h1 className="font-merriweather font-black text-4xl sm:text-5xl mb-4">
            Upcoming Events
          </h1>
          <p className="text-purple-100 text-lg max-w-xl mx-auto leading-relaxed">
            Life is better together. Join us for worship, learning, fellowship,
            and service throughout the year.
          </p>
        </div>
      </section>

      {/* ── Regular Services ── */}
      <section className="py-20 bg-white dark:bg-slate-900" aria-labelledby="regular-services-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Weekly Gatherings"
            title="Regular Services"
            subtitle="These are our ongoing meetings — always open, always welcoming."
          />

          {/* Service time banner */}
          <div className="flex items-center gap-3 p-5 rounded-2xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 mb-8 max-w-2xl mx-auto text-center justify-center">
            <CalendarDays size={20} className="text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-semibold text-gray-900 dark:text-white text-sm">
                We meet every Sunday at 9 AM (classes) &amp; 10 AM (worship), and Wednesday at 7 PM.
              </p>
              <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">
                123 Church Street, Pikeville, KY 41501
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {RECURRING.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Upcoming Events ── */}
      <section className="py-20 bg-gray-50 dark:bg-slate-800" aria-labelledby="upcoming-events-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Special Events"
            title="Coming Up"
            subtitle="Mark your calendar and bring a friend. These special gatherings are open to everyone."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {UPCOMING.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Add to Calendar CTA ── */}
      <section className="py-14 bg-linear-to-r from-blue-700 to-sky-600 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-merriweather font-bold text-2xl mb-2">
            Never Miss an Event
          </h2>
          <p className="text-blue-100 mb-6 text-sm">
            Contact us to be added to our newsletter and receive event reminders
            straight to your inbox.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-white text-blue-700 font-semibold text-sm hover:bg-blue-50 transition-colors"
          >
            <CalendarDays size={16} aria-hidden="true" /> Sign Up for Updates
          </a>
        </div>
      </section>
    </div>
  );
}
