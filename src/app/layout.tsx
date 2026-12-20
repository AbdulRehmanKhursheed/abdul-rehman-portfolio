import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import ConditionalHeader from "../components/conditional-header.component";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  ("https://abdul-rehman-portfolio-ecru.vercel.app");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Malik Abdul Rehman Khursheed | Senior Full-Stack Engineer",
  description:
    "Senior full-stack engineer in Islamabad. Main author of the Keenu One storefront: one Next.js codebase, 10 live brands, 2,500+ online orders a month, and a visual builder that cut a new brand's launch from a month to about 2 hours.",
  alternates: { canonical: "/" },
  keywords: [
    "Senior Full-Stack Engineer",
    "Multi-tenant SaaS",
    "Storefront builder",
    "Web Performance",
    "Core Web Vitals",
    "React",
    "Next.js",
    "TypeScript",
    "NestJS",
    "AWS",
    "Pakistan",
  ],
  authors: [{ name: "Malik Abdul Rehman Khursheed" }],
  creator: "Malik Abdul Rehman Khursheed",
  openGraph: {
    title: "Malik Abdul Rehman Khursheed | Senior Full-Stack Engineer",
    description:
      "Main author of the Keenu One storefront: one Next.js codebase, 10 live brands, 2,500+ online orders a month, and a visual builder that cut a new brand's launch from a month to about 2 hours. Before that, Core Web Vitals passed and organic clicks from 0 to about 1,000 a day at Bazaar.",
    type: "website",
    locale: "en_US",
    siteName: "Malik Abdul Rehman Khursheed",
    url: "/",
    images: [
      {
        url: "/og-v2.png",
        width: 1200,
        height: 630,
        alt: "Malik Abdul Rehman Khursheed | Senior Full-Stack Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Malik Abdul Rehman Khursheed | Senior Full-Stack Engineer",
    description:
      "Main author of a Next.js storefront with 10 live brands and a visual builder that launches a new brand in about 2 hours. TypeScript, CI/CD, web performance.",
    images: ["/og-v2.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="font-sans">
        <ConditionalHeader />
        {children}
      </body>
    </html>
  );
}
