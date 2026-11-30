import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { DATA } from "@/data/resume";
import { Navbar } from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: `${DATA.name} — ${DATA.role}`,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.tagline,
  keywords: [
    "Oussama El Boukhari",
    "Full-stack developer",
    "Security engineer",
    "Application security auditing",
    "Next.js",
    "TypeScript",
    "Supabase",
    "PostgreSQL",
    "Edge Functions",
    "1337 School",
    "42 Network",
    "UM6P",
    "Benguerir",
  ],
  authors: [{ name: DATA.name, url: DATA.url }],
  creator: DATA.name,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: DATA.avatarUrl, type: "image/jpeg" }],
    apple: [{ url: DATA.avatarUrl }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: DATA.url,
    title: `${DATA.name} — ${DATA.role}`,
    description: DATA.tagline,
    siteName: DATA.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${DATA.name} — ${DATA.role}`,
    description: DATA.tagline,
  },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: DATA.name,
    url: DATA.url,
    jobTitle: DATA.role,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Benguerir",
      addressCountry: "MA",
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "1337 School (42 Network / UM6P)",
    },
    sameAs: [DATA.contact.social.GitHub.url, DATA.contact.social.LinkedIn.url],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:text-primary-foreground"
        >
          Skip to main content
        </a>

        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <TooltipProvider delayDuration={150}>
            <Navbar />
            {children}
          </TooltipProvider>
        </ThemeProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Analytics />
      </body>
    </html>
  );
}
