import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.hayden.life"),
  alternates: {
    canonical: "/",
  },
  title: "Hayden Chiu — Senior Full-Stack & Applied AI Software Engineer",
  description:
    "Personal portfolio of Hayden Chiu, Senior Full-Stack & Applied AI Software Engineer in Hong Kong. Experience at Robert Bosch, YOHO Hong Kong, and Deloitte Digital. MSc in Big Data Technology & BSc in Computer Science, HKUST.",
  keywords: [
    "Hayden Chiu",
    "Senior Software Engineer",
    "Full-Stack Engineer",
    "Applied AI",
    "MCP Apps",
    "Next.js",
    "TypeScript",
    "FastAPI",
    "Hong Kong",
    "HKUST",
  ],
  authors: [{ name: "Hayden Chiu", url: "https://www.hayden.life" }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.hayden.life",
    siteName: "Hayden Chiu",
    title: "Hayden Chiu — Senior Full-Stack & Applied AI Software Engineer",
    description:
      "5+ years building full-stack web systems and practical applied AI / MCP integrations in Hong Kong. Robert Bosch · YOHO HK · Deloitte Digital · HKUST.",
    images: [
      {
        url: "/images/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Hayden Chiu — Senior Full-Stack & Applied AI Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hayden Chiu — Senior Full-Stack & Applied AI Software Engineer",
    description:
      "Senior Full-Stack & Applied AI Software Engineer in Hong Kong. MSc in Big Data Technology & BSc in Computer Science, HKUST.",
    images: ["/images/og-banner.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#F9FCFF",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const LIGHT_FIRST_INIT_SCRIPT = `
(function() {
  try {
    var stored = localStorage.getItem('homepage-theme');
    if (stored === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Hayden Chiu",
  url: "https://www.hayden.life",
  image: "https://www.hayden.life/images/portrait.jpg",
  jobTitle: "Senior Full-Stack & Applied AI Software Engineer",
  worksFor: {
    "@type": "Organization",
    name: "Robert Bosch",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "The Hong Kong University of Science and Technology",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hong Kong",
    addressCountry: "HK",
  },
  sameAs: [
    "https://www.linkedin.com/in/hayden-chiu-163626172/",
    "https://github.com/Hayden2018",
  ],
  knowsAbout: [
    "Full-Stack Web Development",
    "Applied AI",
    "Model Context Protocol (MCP)",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Python",
    "FastAPI",
    "PostgreSQL",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: LIGHT_FIRST_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </head>
      <body className="bg-canvas text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
