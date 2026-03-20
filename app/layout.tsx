import type { Metadata } from "next";
import { Inter, Merriweather } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/* -------------------------------------------------------
   Fonts: Inter for UI + Merriweather for headings (spiritual, readable)
------------------------------------------------------- */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-merriweather",
  display: "swap",
});

/* -------------------------------------------------------
   SEO Metadata
------------------------------------------------------- */
export const metadata: Metadata = {
  title: {
    default: "Pike County Church of Christ",
    template: "%s | Pike County Church of Christ",
  },
  description:
    "Welcome to Pike County Church of Christ – a Bible-centered congregation committed to worship, fellowship, and sharing the gospel of Jesus Christ.",
  keywords: [
    "Church of Christ",
    "Pike County",
    "Bible",
    "Worship",
    "Gospel",
    "Christianity",
  ],
  openGraph: {
    title: "Pike County Church of Christ",
    description:
      "A Bible-centered congregation committed to worship, fellowship, and the gospel.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    /* ThemeProvider manages dark/light mode via a class on <html> */
    <html
      lang="en"
      className={`${inter.variable} ${merriweather.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        {/* Skip-to-content link for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-md"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
