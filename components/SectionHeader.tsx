/* -------------------------------------------------------
   SectionHeader – reusable heading block for every page section
------------------------------------------------------- */
interface SectionHeaderProps {
  eyebrow?: string;   // small label above the title (e.g. "Our Story")
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;    // white text for dark backgrounds
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${centered ? "text-center" : ""}`}>
      {eyebrow && (
        <p
          className={`text-sm font-semibold uppercase tracking-widest mb-2 ${
            light ? "text-blue-300" : "text-blue-600 dark:text-blue-400"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-merriweather font-bold text-3xl sm:text-4xl leading-tight ${
          light ? "text-white" : "text-gray-900 dark:text-white"
        }`}
      >
        {title}
      </h2>
      {/* Decorative divider */}
      <div
        className={`mt-4 mx-auto h-1 w-16 rounded-full bg-linear-to-r from-blue-500 to-sky-400 ${
          centered ? "" : "mr-auto ml-0"
        }`}
      />
      {subtitle && (
        <p
          className={`mt-4 text-lg leading-relaxed max-w-2xl ${
            centered ? "mx-auto" : ""
          } ${light ? "text-blue-100" : "text-gray-600 dark:text-slate-400"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
