import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { portfolioConfig } from "@/data/portfolio";
import { ThemeProvider } from "@/components/ThemeProvider";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600"],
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
  weight: ["400", "500"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F6F2" },
    { media: "(prefers-color-scheme: dark)", color: "#111014" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(portfolioConfig.meta.siteUrl),
  title: portfolioConfig.meta.title,
  description: portfolioConfig.meta.description,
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
  robots: { index: true, follow: true },
};

const themeInitScript = `
  (function () {
    try {
      var stored = localStorage.getItem('sk-theme');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      var shouldDark = stored ? stored === 'dark' : prefersDark;
      document.documentElement.classList.toggle('dark', shouldDark);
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
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
