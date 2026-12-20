import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Keenu One Storefront and Builder | Case Study | Malik Abdul Rehman Khursheed",
  description:
    "How one Next.js 16 codebase serves 10 restaurant brands on their own domains, and the visual builder merchants use to edit, preview and publish their stores without a deploy.",
  alternates: { canonical: "/case-study/keenu-storefront" },
  openGraph: {
    title: "Keenu One Storefront and Builder | Case Study",
    description:
      "One codebase, 10 live brands, and a visual builder with drafts, version history and publish checks. Primary engineer.",
    type: "article",
    url: "/case-study/keenu-storefront",
    images: [
      {
        url: "/case-study/keenu-og.jpg",
        width: 1200,
        height: 630,
        alt: "Siroc storefront on desktop, served from the Keenu One codebase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Keenu One Storefront and Builder | Case Study",
    description:
      "One codebase, 10 live brands, and a visual builder merchants use to publish their stores. Primary engineer.",
    images: ["/case-study/keenu-og.jpg"],
  },
};

const FACTS = [
  { label: "ROLE", value: "Primary engineer" },
  { label: "STACK", value: "Next.js 16 · React 19 · Puck · Go BFF" },
  { label: "LIVE", value: "10 brands on one codebase" },
  { label: "SCOPE", value: "Storefront · builder · CI/CD" },
];

export default function KeenuStorefrontCaseStudy() {
  return (
    <main
      className="min-h-screen"
      style={{ background: `rgb(var(--surface-primary))` }}
    >
      <div className="container-custom py-20 lg:py-28">
        <div className="mb-14">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm transition-colors hover:opacity-70"
            style={{ color: `rgb(var(--text-tertiary))` }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Link>
        </div>

        <article className="max-w-2xl">
          <header className="mb-12">
            <p className="eyebrow mb-5">Case study · Keenu One</p>
            <h1
              className="font-display text-h1 mb-5"
              style={{ color: `rgb(var(--text-primary))` }}
            >
              One codebase, 10 brands, and a builder to edit them.
            </h1>
            <p
              className="text-lg leading-relaxed"
              style={{ color: `rgb(var(--text-secondary))` }}
            >
              I&apos;m the primary engineer on the Keenu One storefront. One
              Next.js codebase serves 10 restaurant brands, each on its own
              domain, starting with{" "}
              <a
                href="https://sirocpk.com"
                target="_blank"
                rel="noopener noreferrer"
                className="link-accent"
              >
                sirocpk.com
              </a>
              . Since October 2026 I&apos;ve been building the visual builder
              merchants use to edit those stores themselves.
            </p>
          </header>

          {/* Facts */}
          <dl
            className="mb-16 border-t"
            style={{ borderColor: `rgb(var(--border))` }}
          >
            {FACTS.map((f) => (
              <div
                key={f.label}
                className="flex items-baseline justify-between gap-4 py-3 border-b"
                style={{ borderColor: `rgb(var(--border))` }}
              >
                <dt
                  className="font-mono text-xs"
                  style={{ color: `rgb(var(--text-tertiary))` }}
                >
                  {f.label}
                </dt>
                <dd
                  className="text-sm font-medium"
                  style={{ color: `rgb(var(--text-primary))` }}
                >
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>

          <Section title="The builder">
            <p>
              Merchants open their real storefront on a canvas in the merchant
              portal. They click a word to change it, click a section to change
              its spacing, colours or fonts, add pages, and preview the draft
              before customers see it. Publishing doesn&apos;t need a deploy,
              and each published version is kept, so a merchant can go back to
              an earlier one.
            </p>
            <p>
              It&apos;s built on <strong>Puck</strong>. Drafts are stored apart
              from the published store, with undo and version history. Before
              publishing, checks warn about low contrast and text that&apos;s
              hard to read. New merchants get a guided setup for their first
              store.
            </p>
            <h3 className="case-h3">The parts catalog under it</h3>
            <p>
              The builder works because every theme is made of the same{" "}
              <strong>37 parts</strong>: header, hero, menu, cart, checkout,
              order pages, footer and the blocks a custom page is made of. Each
              part has several looks and is styled only through the store&apos;s
              design tokens, so any look takes any brand&apos;s colours. A theme
              is now a starting set of looks instead of separate code.
            </p>
            <p>
              I wrote almost all of it: the editor in the portal, the canvas in
              the storefront, the shared builder logic and most of the catalog.
              That was about 480 commits between October and December 2026.
            </p>
          </Section>

          <Section title="The storefront">
            <h3 className="case-h3">Tenant lookup before render</h3>
            <p>
              Every request finds its tenant before anything renders.
              Middleware maps the host to an org id, signs it into an HMAC
              cookie and passes it on a header the browser can&apos;t set.
              Identity headers from the client are stripped and rebuilt on the
              server, so one merchant can&apos;t read another&apos;s data.
            </p>
            <p>
              The host-to-merchant mapping is a custom-domains feature I built
              end to end: the database migration and Go API in the merchants
              service, the resolver in the Go BFF, the admin screen in the
              portal, and the storefront cookie.
            </p>

            <h3 className="case-h3">Server-rendered for search</h3>
            <p>
              Pages are server-rendered with <strong>JSON-LD</strong>{" "}
              (Restaurant, Menu, Product, Breadcrumb), dynamic sitemaps and
              metadata per merchant. The cart runs on Zustand, versioned and
              scoped per org, so switching merchants never carries a basket
              across.
            </p>

            <h3 className="case-h3">Themes</h3>
            <p>
              Each theme is a module with a manifest of design tokens and
              capabilities, behind a registry and a typed config. Lint rules
              stop one theme importing another, and parity suites fail a new
              theme by name until it behaves like the rest. Eight of the
              themes are mostly mine. Ten brands run on it today: Siroc, If You
              Like Cheese, Down South, Caffè Praha, Cantina, Purple Cow, Braci,
              Sweetverse, Cosmo and Bazaar Pro.
            </p>
          </Section>

          <Section title="Tests and delivery">
            <p>
              I wrote 1,200+ of the storefront&apos;s unit test files (Vitest)
              and all 44 Playwright end-to-end specs. I run its CI/CD and its
              staging and production deploys.
            </p>
            <p>
              On the <strong>Go BFF</strong> behind the storefront I&apos;m the
              top contributor. I took test coverage of the gateway clients from
              about 30% to 99% and of the logic from about 54% to 99%, and added
              race-detector runs to CI.
            </p>
            <p>
              I use coding agents on this codebase every day. The typed API
              clients, parity suites and design-token contracts are what keep
              that safe at this size.
            </p>
          </Section>

          <Section title="What we rejected">
            <p>
              <strong>A fork per merchant</strong> was the fast way to ship the
              first store, but every fork adds maintenance and drift. One
              codebase means one thing to secure, test and fix. The cost is a
              stricter theme contract, which is worth it for a platform meant
              to host many brands.
            </p>
            <p>
              Tenancy comes from the host,{" "}
              <strong>signed into an HMAC cookie</strong>, instead of trusting
              a header the client sends. That way a browser can&apos;t claim to
              be a different merchant.
            </p>
            <p>
              The cart lives in <strong>Zustand, scoped per org</strong>, not
              in server state. A basket is cheap and shouldn&apos;t make a round
              trip on every tap over a slow connection. Server state is for the
              catalog and orders.
            </p>
          </Section>

          <Section title="The storefront, live">
            <p>
              Siroc, the first merchant, running on <strong>sirocpk.com</strong>:
              branded header, server-rendered menu, category navigation and the
              Zustand cart. The same codebase renders every other brand from its
              own theme manifest.
            </p>
            <Figure
              src="/case-study/keenu-desktop.webp"
              alt="Siroc storefront on desktop: branded header, food carousel, category navigation and menu, served from the Keenu One codebase"
              caption="Desktop, sirocpk.com. Header, category nav and menu all come from the merchant's theme manifest."
            />
            <Figure
              src="/case-study/keenu-mobile.webp"
              alt="Siroc storefront on mobile: category cards and menu list with prices and add-to-cart, served from the Keenu One codebase"
              caption="Mobile. Same codebase, same theme manifest."
            />
          </Section>

          <Section title="Honest scope">
            <p>
              By git blame I wrote about <strong>82% of the storefront&apos;s
              current code</strong>. Other engineers have contributed too. On the
              Go BFF I&apos;m the top contributor, not the only one. The merchant
              portal and the backend services are the wider team&apos;s work; in
              the portal I built the builder and the theme, branding, SEO and
              domain screens, and in the merchants service I added the custom
              domains table and API. The builder is new and still changing.
            </p>
          </Section>

          <Section title="Stack">
            <p>
              Next.js 16 (App Router, React Server Components), React 19 with
              the React Compiler, TypeScript, Tailwind CSS 4, Zustand, Zod.
              Builder on Puck. Vitest and Playwright. A Go BFF between the
              storefront and the backend services. SSR and JSON-LD for SEO.
              Self-hosted fonts and a custom CDN image loader.
            </p>
          </Section>

          <div
            className="mt-16 pt-10 border-t flex flex-wrap items-center gap-x-5 gap-y-3"
            style={{ borderColor: `rgb(var(--border))` }}
          >
            <a
              href="https://sirocpk.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm"
              style={{ color: `rgb(var(--accent))` }}
            >
              Visit sirocpk.com
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="mailto:malik.ali5560@gmail.com"
              className="inline-flex items-center gap-1.5 text-sm text-link"
            >
              <Mail className="w-4 h-4" />
              Get in touch
            </a>
          </div>
        </article>
      </div>
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-12">
      <h2
        className="font-display text-h2 mb-4"
        style={{ color: `rgb(var(--text-primary))` }}
      >
        {title}
      </h2>
      <div className="case-prose">{children}</div>
    </section>
  );
}

function Figure({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  // Portrait (mobile) shots are constrained so they don't dominate the column.
  const portrait = src.includes("mobile");
  const dims = portrait
    ? { w: 900, h: 1870 }
    : { w: 1800, h: 1133 };
  return (
    <figure className="my-8">
      <div
        className={`rounded-lg overflow-hidden border ${
          portrait ? "max-w-[300px] mx-auto" : ""
        }`}
        style={{ borderColor: `rgb(var(--border))` }}
      >
        <Image
          src={src}
          alt={alt}
          width={dims.w}
          height={dims.h}
          className="w-full h-auto"
          sizes={portrait ? "300px" : "(max-width: 768px) 100vw, 672px"}
        />
      </div>
      <figcaption
        className="text-sm mt-3 italic"
        style={{ color: `rgb(var(--text-tertiary))` }}
      >
        {caption}
      </figcaption>
    </figure>
  );
}
