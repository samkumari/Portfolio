import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { portfolioConfig } from "@/data/portfolio";
import { ThemeProvider } from "@/components/ThemeProvider";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8F7F4" },
    { media: "(prefers-color-scheme: dark)", color: "#14101B" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(portfolioConfig.meta.siteUrl),
  title: portfolioConfig.meta.title,
  description: portfolioConfig.meta.description,
  keywords: [
    "Sowmya Kumari",
    "Data Science",
    "AI Developer",
    "Machine Learning",
    "Portfolio",
    "Institute of Aeronautical Engineering",
    "MSME 5.0 Hackathon Winner",
    "RecycloX",
    "e-DAM",
  ],
  authors: [{ name: portfolioConfig.personal.fullName, url: portfolioConfig.socials.linkedin }],
  creator: portfolioConfig.personal.fullName,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: portfolioConfig.meta.siteUrl,
    title: portfolioConfig.meta.title,
    description: portfolioConfig.meta.description,
    siteName: "Sowmya Kumari",
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioConfig.meta.title,
    description: portfolioConfig.meta.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
  (function () {
    try {
      var stored = localStorage.getItem('sk-theme');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      var shouldDark = stored ? stored === 'dark' : false;
      if (!stored && prefersDark) shouldDark = true;
      if (shouldDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolioConfig.personal.fullName,
    url: portfolioConfig.meta.siteUrl,
    email: `mailto:${portfolioConfig.socials.email}`,
    sameAs: [
      portfolioConfig.socials.linkedin,
      ...(portfolioConfig.socials.github ? [portfolioConfig.socials.github] : []),
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Institute of Aeronautical Engineering",
    },
    jobTitle: "Technical Head & Mentor — e-DAM | Data Science & AI Student",
    knowsAbout: [
      "Data Science",
      "Artificial Intelligence",
      "Machine Learning",
      "Java",
      "Python",
      "LangChain",
      "LangGraph",
      "Docker",
      "AWS EC2",
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        <div className="grain-overlay" aria-hidden="true" />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
