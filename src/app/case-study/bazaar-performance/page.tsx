import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Mail, Linkedin } from "lucide-react";

export const metadata: Metadata = {
  title: "Bazaar Web Performance | Case Study | Malik Abdul Rehman Khursheed",
  description:
    "How we took Bazaar's grocery web app from failing Core Web Vitals to passed on Pakistani 3G/4G, and grew Google organic clicks from zero to 156K.",
  alternates: { canonical: "/case-study/bazaar-performance" },
  openGraph: {
    title: "Bazaar web performance | Malik Abdul Rehman Khursheed",
    description:
      "Bazaar case study: Core Web Vitals from failing to passed, Lighthouse 92, organic clicks from 0 to 156K on Pakistani 3G/4G.",
    type: "article",
    url: "/case-study/bazaar-performance",
    images: [
      {
        url: "/case-study/bazaar-og.jpg",
        width: 1200,
        height: 630,
        alt: "Lighthouse report for bazaarapp.com, Performance 92",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bazaar web performance | Malik Abdul Rehman Khursheed",
    description:
      "Bazaar case study: Core Web Vitals passed, Lighthouse 92, organic clicks from 0 to 156K.",
    images: ["/case-study/bazaar-og.jpg"],
  },
};

const RECEIPTS = [
  { value: "Passed", label: "Core Web Vitals, field data (CrUX)" },
  { value: "169 ms", label: "INP, mobile (CrUX)" },
  { value: "40%", label: "LCP cut" },
  { value: "92", label: "Lighthouse Performance" },
  { value: "156K", label: "Organic clicks (Search Console)" },
  { value: "~$450/mo", label: "CDN cost saved" },
];

export default function BazaarCaseStudy() {
  return (
    <main
      className="min-h-screen"
      style={{ background: `rgb(var(--surface-primary))` }}
    >
      <div className="container-custom py-20 lg:py-28">
        {/* Back */}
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
          {/* Title block */}
          <header className="mb-12">
            <p className="eyebrow mb-5">Case study · Bazaar Technologies</p>
            <h1
              className="font-display text-h1 mb-5"
              style={{ color: `rgb(var(--text-primary))` }}
            >
              Making a grocery web app fast on 3G.
            </h1>
            <p
              className="text-lg leading-relaxed"
              style={{ color: `rgb(var(--text-secondary))` }}
            >
              How we took Bazaar&apos;s grocery web app from failing Core Web
              Vitals to passed on Pakistani 3G/4G (
              <strong style={{ color: `rgb(var(--text-primary))` }}>
                INP 169&nbsp;ms, LCP down 40%
              </strong>
              ), and how Google organic clicks grew from zero to{" "}
              <strong style={{ color: `rgb(var(--text-primary))` }}>
                156K
              </strong>
              .
            </p>

            <p
              className="mt-8 font-mono text-xs"
              style={{ color: `rgb(var(--text-tertiary))` }}
            >
              Lead frontend · Bazaar Technologies · 2023 to 2026
            </p>
          </header>

          {/* Receipts: minimal ruled list */}
          <section
            className="mb-16 border-t"
            style={{ borderColor: `rgb(var(--border))` }}
          >
            {RECEIPTS.map((r) => (
              <div
                key={r.label}
                className="flex items-baseline justify-between gap-4 py-3 border-b"
                style={{ borderColor: `rgb(var(--border))` }}
              >
                <span
                  className="font-mono text-xs"
                  style={{ color: `rgb(var(--text-tertiary))` }}
                >
                  {r.label}
                </span>
                <span
                  className="text-sm font-medium tabular-nums"
                  style={{ color: `rgb(var(--text-primary))` }}
                >
                  {r.value}
                </span>
              </div>
            ))}
          </section>

          {/* Body */}
          <Section title="Context">
            <p>
              Bazaar ran one of Pakistan&apos;s larger B2C grocery apps, with
              1M+ Android downloads. Most of its users were on Pakistani 3G and
              entry-level 4G, on mid-range Android phones. So the number that
              mattered wasn&apos;t a lab Lighthouse run. It was{" "}
              <strong>field Core Web Vitals from CrUX</strong>.
            </p>
            <p>
              When we started, Core Web Vitals were failing. Images weren&apos;t
              optimised, CDN caching ran on defaults and organic search was
              close to zero. Two of us on the web side took it on.
            </p>
          </Section>

          <Section title="The work">
            <h3 className="case-h3">Image pipeline</h3>
            <p>
              The biggest LCP win. We moved customer-facing images through a
              Next.js Image pipeline backed by S3 and CloudFront, with WebP and
              JPEG variants sized for the breakpoints we actually served. The
              Android app ended up using the same optimised images from the
              same CDN.
            </p>

            <h3 className="case-h3">Lazy loading below the fold</h3>
            <p>
              Category tiles and recommendation shelves below the fold moved
              to lazy loading. On a slow connection the point isn&apos;t total
              bytes. It&apos;s not making LCP wait on images the user won&apos;t
              see for a few seconds anyway.
            </p>

            <h3 className="case-h3">CDN tuning</h3>
            <p>
              Default CloudFront caching wasn&apos;t enough. We set TTLs and
              cache-control per asset type, cached hot images and shared bundles
              hard, and added origin shielding so one uncached request
              didn&apos;t fan out. The CDN bill came down about{" "}
              <strong>$450 a month</strong>.
            </p>

            <h3 className="case-h3">Interactivity stayed good</h3>
            <p>
              The fix came from images and caching, not from shipping more
              JavaScript, so the main thread stayed light. Field{" "}
              <strong>INP was 169&nbsp;ms on mobile</strong> (76&nbsp;ms on
              desktop), well inside the good range.
            </p>

            <h3 className="case-h3">SEO basics</h3>
            <p>
              Once the site was fast, the SEO work had something to build on:
              structured product data, clean metadata, canonical URLs and a
              sitemap that matched the real category tree. Google picked it up
              slowly, then the clicks climbed steadily.
            </p>
          </Section>

          <Section title="What we rejected">
            <p>
              A <strong>full SSR rewrite</strong> was on the table, but the
              field data pointed at image bytes and caching, not rendering. We
              spent the time where LCP actually was and shipped in small steps
              instead of waiting on a long rewrite.
            </p>
            <p>
              <strong>Aggressive code-splitting</strong> came later. On
              mid-range Android the main cost was image weight over slow
              networks, so trimming bundles would have done much less for the
              same effort.
            </p>
            <p>
              We <strong>held off</strong> on the design-system and font
              migration until Core Web Vitals were green, so it couldn&apos;t
              undo the numbers we were there to fix.
            </p>
          </Section>

          <Section title="The receipts">
            <p>
              Screenshots from Lighthouse, Search Console and the CrUX report
              in PageSpeed Insights for <strong>bazaarapp.com</strong>,
              captured in May 2026.
            </p>
            <p>
              Bazaar shut this app down in 2026, so you can&apos;t re-run
              PageSpeed Insights against it anymore. That&apos;s why these are
              dated screenshots and not a link. For work you can check today,
              the{" "}
              <Link href="/case-study/keenu-storefront" className="link-accent">
                Keenu One storefront
              </Link>{" "}
              is live on 10 brand domains.
            </p>

            <Figure
              src="/case-study/lighthouse.png"
              alt="Lighthouse report for bazaarapp.com: Performance 92, Accessibility 92, Best Practices 96, SEO 92"
              caption="Lighthouse: Performance 92, Accessibility 92, Best Practices 96, SEO 92."
              width={2098}
              height={1188}
            />

            <Figure
              src="/case-study/crux-mobile.png"
              alt="PageSpeed Insights CrUX report for bazaarapp.com on mobile, Core Web Vitals passed"
              caption="CrUX, mobile. Core Web Vitals passed: LCP 2.2 s, INP 169 ms, CLS 0.01, measured on real users."
              width={2202}
              height={1406}
            />

            <Figure
              src="/case-study/crux-desktop.png"
              alt="PageSpeed Insights CrUX report for bazaarapp.com on desktop, Core Web Vitals passed"
              caption="CrUX, desktop. LCP 2.0 s, INP 76 ms, CLS 0.01."
              width={2196}
              height={1410}
            />

            <Figure
              src="/case-study/gsc-growth.png"
              alt="Google Search Console for bazaarapp.com: 156K total clicks, 11.2M total impressions, 1.4% CTR, average position 7"
              caption="Google Search Console. From about 0 clicks a day in early 2025 to about 1K a day by early 2026, 156K clicks in total."
              width={2276}
              height={838}
            />
          </Section>

          <Section title="Honest scope">
            <p>
              I did this with one other engineer on the web side, and the image
              and CDN plan was a shared call. I owned the Next.js Image work end
              to end and the rollout to Android. I&apos;m claiming the
              performance, CDN and SEO groundwork, not the whole product.
            </p>
          </Section>

          <Section title="Stack">
            <p>
              Next.js (App Router), TypeScript, NestJS BFF, AWS (S3, CloudFront,
              Lambda), Vercel. Web Vitals from CrUX and Lighthouse. Images went
              through Next.js Image and sharp, served by CloudFront with custom
              cache behaviours.
            </p>
          </Section>

          {/* Footer / contact */}
          <section
            className="mt-24 pt-12 border-t"
            style={{ borderColor: `rgb(var(--border))` }}
          >
            <h2
              className="font-display text-h2 mb-4"
              style={{ color: `rgb(var(--text-primary))` }}
            >
              Get in touch
            </h2>
            <p
              className="text-lg leading-relaxed mb-8"
              style={{ color: `rgb(var(--text-secondary))` }}
            >
              I&apos;m open to senior full-stack roles, remote or in
              Islamabad / Rawalpindi.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="mailto:malik.ali5560@gmail.com"
                className="button-primary inline-flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>Get in touch</span>
              </a>
              <a
                href="https://www.linkedin.com/in/malik-abdul-rehman/"
                target="_blank"
                rel="noopener noreferrer"
                className="button-secondary inline-flex items-center gap-2"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </section>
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
  width,
  height,
}: {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}) {
  return (
    <figure className="my-8">
      <div
        className="rounded-lg overflow-hidden border"
        style={{ borderColor: `rgb(var(--border))` }}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="w-full h-auto"
          sizes="(max-width: 768px) 100vw, 672px"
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
