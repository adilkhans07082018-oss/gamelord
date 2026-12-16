import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.gamelord.site'),
  alternates: {
    canonical: '/',
  },
  title: {
    default: "GameLord - Free Download Games for PC",
    template: "%s | GameLord"
  },
  description: "Free download games for PC on GameLord. Explore thousands of action, adventure, RPG, racing, and indie Windows PC games with fast direct links and system requirements.",
  keywords: ["free download games for pc", "free pc games", "download games for pc", "pc games free download", "windows pc games", "GameLord"],
  openGraph: {
    title: "GameLord - Free Download Games for PC",
    description: "Free download games for PC on GameLord. Explore thousands of Windows PC games with direct download links and system requirements.",
    url: 'https://www.gamelord.site',
    siteName: 'GameLord',
    images: [
      {
        url: '/icon.png',
        width: 512,
        height: 512,
        alt: 'GameLord Logo'
      }
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "GameLord - Free Download Games for PC",
    description: "Free download games for PC on GameLord with fast direct links and system requirements.",
    images: ['/icon.png'],
  },
  verification: {
    google: 'PN-LIdxlL03ktJtJd5WRcUwcb6gbCsBS1ZHumsAFpsk',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        {/* Preconnect & Preload Ad & Image CDNs for instant rendering */}
        <link rel="preconnect" href="https://wsrv.nl" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://wsrv.nl" />
        <link rel="preconnect" href="https://bellnewyork.org" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://bellnewyork.org" />
        <link rel="preconnect" href="https://cdn.storageimagedisplay.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://cdn.storageimagedisplay.com" />
        <link rel="preload" as="script" href="https://bellnewyork.org/22/29da248d0d73c1ca465632b43d8e6e90" />
        <link rel="preload" as="script" href="https://bellnewyork.org/22/10ca52da0c6b521eecfc32bac678bc5f" />
        <link rel="preconnect" href="https://repack-games.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://repack-games.com" />

        <script dangerouslySetInnerHTML={{
          __html: `
            try {
              if (localStorage.getItem('adult-blur') !== 'false') {
                document.documentElement.classList.add('adult-blur-enabled');
              }
            } catch (e) {}
          `
        }} />
      </head>
      <body className="bg-white dark:bg-black text-gray-900 dark:text-white min-h-screen flex flex-col antialiased transition-colors duration-300">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'GameLord',
              alternateName: 'GameLord PC Games',
              url: 'https://www.gamelord.site',
              potentialAction: {
                '@type': 'SearchAction',
                target: 'https://www.gamelord.site/browse?q={search_term_string}',
                'query-input': 'required name=search_term_string',
              },
            }),
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Navbar />
          <main className="flex-grow pt-14">
            {children}
          </main>
          <Footer />
        </ThemeProvider>

        {/* Adsterra Popunder (Mainstream, Adult ads OFF) */}
        <Script
          id="adsterra-popunder"
          src="https://accountut.com/1/98962142a3df93330ef765d34a5c0032"
          strategy="afterInteractive"
          data-cfasync="false"
        />

        {/* Adsterra Social Bar (Mainstream, Adult ads OFF) */}
        <Script
          id="adsterra-social-bar"
          src="https://bellnewyork.org/14/c050975a7d75c3c5141cc633aecf744f"
          strategy="lazyOnload"
          data-cfasync="false"
        />
      </body>
    </html>
  );
}
