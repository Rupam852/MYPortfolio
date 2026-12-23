import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rupam-portfolio.pages.dev"),
  title: "Rupam Bairagya | Full-Stack Software Engineer & AI Systems Architect",
  description:
    "Bento portfolio of Rupam Bairagya — Full-Stack Software Engineer specializing in React, Next.js, TypeScript, Python, Kotlin, Flutter, and AI pipelines.",
  keywords: [
    "Rupam Bairagya",
    "Rupam852",
    "Full-Stack Developer",
    "Software Engineer",
    "Next.js",
    "AI Systems",
    "Portfolio",
  ],
  authors: [{ name: "Rupam Bairagya", url: "https://github.com/Rupam852" }],
  openGraph: {
    title: "Rupam Bairagya | Full-Stack Software Engineer",
    description:
      "Crafting resilient full-stack web apps, native mobile clients, and AI document intelligence workflows.",
    url: "https://rupam-portfolio.pages.dev",
    siteName: "Rupam.dev",
    type: "website",
    images: [
      {
        url: "https://avatars.githubusercontent.com/u/168587583?v=4",
        width: 460,
        height: 460,
        alt: "Rupam Bairagya — Full-Stack Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rupam Bairagya | Full-Stack Software Engineer",
    description:
      "Crafting resilient full-stack web apps, native mobile clients, and AI document intelligence workflows.",
    images: ["https://avatars.githubusercontent.com/u/168587583?v=4"],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <meta name="color-scheme" content="light" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var s=localStorage.getItem("color-scheme");if(s==="light"||s==="dark"){document.querySelector('meta[name="color-scheme"]').content=s}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bento-bg">{children}</body>
    </html>
  );
}
