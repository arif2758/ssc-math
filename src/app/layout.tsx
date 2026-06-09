import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Noto_Sans_Bengali } from "next/font/google";
import { AntdRegistry } from "@ant-design/nextjs-registry";

import "nextra-theme-docs/style.css";
import "@/styles/globals.css";

import 'katex/dist/katex.min.css'

import ThemeProvider from "@/providers/ThemeProvider";
const notoBengali = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  display: "swap",
  variable: "--font-noto-bengali",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function generateViewport(): Viewport {
  return {
    themeColor: "#2563eb",
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
  };
} 

export const metadata: Metadata = {
  title: "MEST School - Math, English, Science & Technology Learning Platform",
  description:
    "MEST School offers Math, English, Science & Technology learning with documentation, courses, and digital products like PDFs, templates, and components. Empower your education today.",
  keywords: [
    "MEST School",
    "Math Learning",
    "English Grammar",
    "Science Education",
    "Technology Courses",
    "Online Learning",
    "Educational PDFs",
    "Notion Templates",
    "React Components",
    "Website Templates",
    "Digital Products",
    "E-Learning Bangladesh",
  ],
  authors: [{ name: "MEST School", url: process.env.NEXT_PUBLIC_BASE_URL }],
  applicationName: "MEST School",
  creator: "MEST School",
  publisher: "MEST School",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title:
      "MEST School - Math, English, Science & Technology Learning Platform",
    description:
      "MEST School offers Math, English, Science & Technology learning with documentation, courses, and digital products like PDFs, templates, and components. Empower your education today.",
    url: `${process.env.NEXT_PUBLIC_BASE_URL}`,
    siteName: "MEST School",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_BASE_URL}/og-mest-school.png`,
        width: 1200,
        height: 630,
        alt: "MEST School - Learn Math, English, Science, Technology",
      },
    ],
    locale: "en_BD",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@MESTSchool",
    creator: "@MESTSchool",
    title:
      "MEST School - Math, English, Science & Technology Learning Platform",
    description:
      "MEST School offers Math, English, Science & Technology learning with documentation, courses, and digital products like PDFs, templates, and components. Empower your education today.",
    images: [`${process.env.NEXT_PUBLIC_BASE_URL}/og-mest-school.png`],
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}`,
    languages: {
      "x-default": `${process.env.NEXT_PUBLIC_BASE_URL}`,
      en: `${process.env.NEXT_PUBLIC_BASE_URL}?lang=en`,
      bn: `${process.env.NEXT_PUBLIC_BASE_URL}?lang=bn`,
    },
  },
  category: "education",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "MEST School",
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/*
          Blocking inline script — runs BEFORE React hydrates.
          Sets the correct dark/light class instantly so there is
          never a flash of wrong theme on any route, including
          cross-route navigation between (main), (preview), (study).
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme')||'dark';document.documentElement.classList.toggle('dark',t==='dark');}catch(e){document.documentElement.classList.add('dark');}})();`,
          }}
        />
      </head>
      <body
        className={`${notoBengali.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* AntdRegistry mounted ONCE — never remounts on cross-route navigation */}
        <AntdRegistry>
          <ThemeProvider lang="en">
          
            {children}
            </ThemeProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
