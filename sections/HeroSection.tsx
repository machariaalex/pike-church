import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";

/* -------------------------------------------------------
   HeroSection – full-viewport hero with overlay and CTAs
------------------------------------------------------- */
export default function HeroSection() {
  return (
    <section
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden"
      aria-label="Welcome to Pike County Church of Christ"
    >
      {/* Background image via Next.js Image for optimized loading */}
      <Image
        src="/hero_img.jpg"
        alt="Pike County Church of Christ"
        fill
        className="object-cover object-center"
        priority
        sizes="100vw"
      />

      {/* Dark gradient overlay for text legibility */}
      <div
        className="absolute inset-0 bg-linear-to-b from-slate-900/75 via-slate-900/60 to-slate-900/80"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        {/* Eyebrow label */}
        <p className="inline-block px-4 py-1.5 rounded-full bg-blue-600/80 backdrop-blur-sm text-blue-100 text-sm font-medium mb-6 tracking-wide">
          Welcome Home
        </p>

        {/* Church name */}
        <h1 className="font-merriweather font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-tight mb-4">
          Pike County{" "}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-300 to-sky-200">
            Church of Christ
          </span>
        </h1>

        {/* Tagline */}
        <p className="text-xl sm:text-2xl text-slate-200 font-light max-w-2xl mx-auto mb-4 leading-relaxed">
          Worshipping God in Spirit and in Truth
        </p>

        {/* Scripture */}
        <blockquote className="text-slate-300 italic text-base sm:text-lg mb-10">
          &ldquo;For where two or three are gathered in My name, I am there among them.&rdquo;
          <cite className="block text-slate-400 not-italic text-sm mt-1">
            — Matthew 18:20
          </cite>
        </blockquote>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="flex items-center gap-2 px-8 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-base transition-all duration-200 hover:shadow-lg hover:shadow-blue-600/30 hover:-translate-y-0.5"
          >
            Visit Us <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link
            href="/sermons"
            className="flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-white/70 hover:border-white text-white font-semibold text-base transition-all duration-200 hover:bg-white/10 hover:-translate-y-0.5"
          >
            <Play size={18} aria-hidden="true" /> Watch Sermons
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/60 text-xs"
        aria-hidden="true"
      >
        <span>Scroll</span>
        <div className="w-px h-8 bg-linear-to-b from-white/60 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
