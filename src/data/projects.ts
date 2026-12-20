export interface Project {
  projectName: string;
  /** Short one-liner used in the selected-work index. */
  tagline?: string;
  description: string;
  /** Omitted when there is nothing live to link to. */
  link?: string;
  /** Internal case-study route, if one exists. */
  caseStudyHref?: string;
  technologies: string[];
  category: "Web App" | "Mobile App" | "Infrastructure" | "Other";
  featured?: boolean;
  /** True when Abdul is the main author of the codebase. */
  leadAuthor?: boolean;
  /** True when the live URL is internal / login-gated and shouldn't be a public clickable link. */
  internal?: boolean;
  /** True when the product has been decommissioned and its host no longer serves. */
  retired?: boolean;
  role?: string;
  year?: string;
  /** A single headline number for the card. */
  metric?: { value: string; label: string };
}

const projects: Project[] = [
  {
    projectName: "Keenu One Storefront Builder",
    tagline:
      "Visual editor our onboarding team uses to build and change restaurant stores, with no developer and no deploy.",
    description:
      "A new brand's store used to take about a month of engineering work. Now an onboarding team of 8 builds one in this editor in about two hours, once the logos and content are ready, and any merchant can do the same. New stores start with a guided setup of 14 short steps (about 36 minutes), with a search box that understands plain requests, even in Roman Urdu ('logo bada karo'). For any later change there is a full visual editor: they open the real storefront on a canvas, change text, colours, spacing and fonts, add pages, and preview the draft before publishing. Publishing doesn't need a deploy, and every published version is saved so they can restore an earlier one. Built on Puck, with drafts kept apart from the published store, undo, version history, a guided setup for new merchants, and publish checks that warn about low contrast and hard-to-read text. Underneath is a parts catalog I wrote (header, hero, menu, cart, checkout, order pages, footer, page blocks), each part with several looks, styled only through the store's design tokens. I built the builder between October and December 2026: the editor in the merchant portal, the canvas in the storefront, and the shared logic. I also built the theme, branding, SEO and custom-domain screens in the portal.",
    link: "https://console.keenu.one",
    caseStudyHref: "/case-study/keenu-storefront",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Puck",
      "Tailwind CSS",
      "Vite",
      "TanStack Query",
    ],
    category: "Web App",
    featured: true,
    leadAuthor: true,
    internal: true,
    role: "Main author",
    year: "2026",
    metric: { value: "1 month to 2 hours", label: "time to launch a new brand's store" },
  },
  {
    projectName: "Keenu One Storefront",
    tagline:
      "Restaurant ordering storefront. One Next.js codebase, ten live brands on their own domains.",
    description:
      "One Next.js codebase serves ten brands, each on its own domain: Siroc, If You Like Cheese, Down South, Caffè Praha, Cantina, Purple Cow, Braci, Sweetverse, Cosmo and Bazaar Pro. I'm its main author and built it from the first commit. The tenant is resolved in middleware from the host, using a custom-domains feature I built end to end, from the dashboard screen to the backend services. Pages are server-rendered with JSON-LD for SEO. Themes sit behind a registry and a typed config, with lint rules that stop one theme importing another; eight of them are mostly mine. I built the menu, cart, checkout and order tracking, wrote its unit and end-to-end tests (Vitest, Playwright), and run the storefront's CI/CD and production deploys.",
    link: "https://www.sirocpk.com",
    caseStudyHref: "/case-study/keenu-storefront",
    technologies: [
      "Next.js",
      "React",
      "React Compiler",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "Zod",
      "Vitest",
      "Playwright",
      "SSR / JSON-LD",
    ],
    category: "Web App",
    featured: true,
    leadAuthor: true,
    role: "Main author",
    year: "2026",
    metric: { value: "10 brands live", label: "one codebase, each brand on its own domain" },
  },
  {
    projectName: "Bazaar Web App",
    tagline:
      "Bazaar's grocery web app. Core Web Vitals passed on Pakistani 3G/4G. Retired in 2026.",
    description:
      "Bazaar's B2C grocery web app (Next.js with a NestJS BFF). I led its frontend. With one other engineer I worked on the image and CDN pipeline that took Core Web Vitals from failing to passed: LCP down 40%, INP 169 ms, Lighthouse 92. Google organic clicks went from 0 to 156K, and CDN costs came down about $450 a month. I also moved the app from MUI to Tailwind and Radix, and built a gamification feature that raised average order value by 47%. The app was shut down in 2026; the case study keeps the screenshots.",
    link: "https://www.bazaarapp.com",
    caseStudyHref: "/case-study/bazaar-performance",
    retired: true,
    technologies: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "React",
      "Tailwind",
      "AWS",
      "CloudFront",
    ],
    category: "Web App",
    featured: true,
    role: "Lead frontend",
    year: "2023-26",
    metric: { value: "INP 169 ms", label: "CWV passed · Lighthouse 92" },
  },
  {
    projectName: "Keenu Capital",
    tagline: "Marketing site for Keenu Capital, built in Astro and hosted on AWS.",
    description:
      "Built the site in Astro and hosted it on AWS (S3, CloudFront).",
    link: "https://keenucapital.com",
    technologies: ["Astro", "AWS"],
    category: "Web App",
    role: "Built it",
    year: "2026",
  },
  {
    projectName: "Keenu Corporate Site",
    tagline: "Keenu's payments and POS marketing site, built in Next.js.",
    description:
      "Built Keenu's public site for its payments and POS business in Next.js with Tailwind, server-rendered for SEO.",
    link: "https://keenu.pk",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    category: "Web App",
    role: "Built it",
    year: "2026",
  },
  {
    projectName: "Bazaar Partner Portal",
    tagline: "Internal React app with sales insights for Bazaar's partners.",
    description:
      "Internal React app for Bazaar's partners, showing their insights and analytics. Built on Bazaar's component library with React Query for data fetching.",
    link: "https://partners.bazaar.technology",
    technologies: ["React", "TypeScript", "MUI", "React Query", "REST APIs"],
    category: "Web App",
    role: "Frontend",
    year: "2023-24",
    internal: true,
  },
  {
    projectName: "Bazaar Grocery App",
    tagline: "Bazaar's Android grocery app. 1M+ downloads, 4.4★. Retired in 2026.",
    description:
      "Bazaar's Android grocery app had 1M+ downloads and a 4.4★ rating. I added customer features on web and Android, including a gamification feature that raised average order value by 47%. Retired in 2026.",
    technologies: ["Android", "Jetpack Compose"],
    category: "Mobile App",
    role: "Feature contributor",
    retired: true,
    metric: { value: "1M+", label: "downloads · 4.4★" },
  },
  {
    projectName: "Check My DBS",
    tagline: "DBS certificate checks for UK companies.",
    description:
      "Web app UK companies used to check employee DBS certificates online. Built the frontend in React and Next.js with RTK Query.",
    link: "https://checkmydbs.co.uk",
    technologies: ["React", "Next.js", "TypeScript", "RTK Query", "REST APIs"],
    category: "Web App",
    role: "Frontend",
    retired: true,
  },
  {
    projectName: "Bazaar Agent App",
    tagline: "Android app Bazaar's field agents used for orders and customers. Retired in 2026.",
    description:
      "Android app Bazaar's field agents used to manage customers, take orders and track stock. I added features to it. Retired in 2026.",
    technologies: ["Android", "Offline support"],
    category: "Mobile App",
    role: "Feature contributor",
    retired: true,
  },
];

export default projects;
