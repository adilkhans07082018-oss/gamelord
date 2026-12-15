import type { Metadata } from "next";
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
    default: "GameLord - Download Free PC Games",
    template: "%s | GameLord"
  },
  description: "Download the best free PC Games, Repacks, and highly compressed games. Direct download links and torrents for action, adventure, RPG, and more.",
  keywords: ["free pc games", "download games", "game repacks", "highly compressed games", "pc games direct download", "GameLord"],
  openGraph: {
    title: "GameLord - Download Free PC Games",
    description: "Download the best free PC Games, Repacks, and highly compressed games.",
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
    title: "GameLord - Download Free PC Games",
    description: "Download the best free PC Games, Repacks, and highly compressed games.",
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
        <link rel="preload" as="script" href="https://bellnewyork.org/22/3b8d7305607e67b8b05d053544fdba1a" />
        <link rel="preload" as="script" href="https://bellnewyork.org/22/c7936636b338ee04e781e2e78ee95e8a" />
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
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Navbar />
          <main className="flex-grow pt-14">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
