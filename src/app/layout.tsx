import type { Metadata } from "next";
import { Inter, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { LanguageProvider } from "@/lib/i18n/language-context";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { BackToTop } from "@/components/layout/back-to-top";
import { profile } from "@/lib/data";
import { siteUrl } from "@/lib/site";
import { translations } from "@/lib/i18n/translations";

const summary = translations.en.hero.summary;

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] });
const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name} | Full Stack & Cloud Software Engineer`,
  description: summary,
  keywords: [
    "Benson Wilfred Madila",
    "Full Stack Developer",
    "Software Engineer",
    "AI Developer",
    "Cloud Engineer",
    "Tanzania",
    "University of Dodoma",
  ],
  openGraph: {
    title: `${profile.name} | Full Stack & Cloud Software Engineer`,
    description: summary,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | Full Stack & Cloud Software Engineer`,
    description: summary,
  },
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false}>
          <LanguageProvider>
            <SmoothScrollProvider>
              <div className="noise-overlay" />
              <ScrollProgress />
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
              <BackToTop />
            </SmoothScrollProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
