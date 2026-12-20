const skills = [
  {
    group: "Frontend",
    items:
      "Next.js 16 (App Router · RSC) · React 19 · React Compiler · TypeScript · Puck · Redux / RTK · React Query · Zustand · Zod · Tailwind 4 · Radix · MUI · Astro · design tokens",
  },
  {
    group: "Backend / BFF",
    items:
      "Go · Node.js · NestJS · Express · REST · backend-for-frontend · MongoDB · OAuth2 / OIDC (Zitadel) · Firebase Auth · OpenAPI",
  },
  {
    group: "Testing",
    items:
      "Vitest · Jest · React Testing Library · Playwright (e2e + visual regression) · Go behavioural tests · Storybook · contract tests · TDD",
  },
  {
    group: "Cloud / Infra",
    items:
      "AWS (S3 · CloudFront · Lambda · Route 53 · ACM) · Terraform · Docker · GitHub Actions · CI/CD · Vercel · semantic-release",
  },
  {
    group: "Practice",
    items:
      "Core Web Vitals (INP · LCP · CLS) · Prometheus · RUM instrumentation · image pipelines · caching / CDN · multi-tenant SaaS · SSR / JSON-LD SEO · edge middleware · code review",
  },
];

const experiences = [
  {
    period: "2023 to present",
    title: "Senior Software Engineer II",
    company: "Bazaar Technologies / Keenu One",
    note: "Software Engineer (Mar 2023), Senior (Dec 2024), Senior II (Jul 2026).",
    bullets: [
      "Built the visual storefront builder on Puck. Merchants edit their live store on a canvas, preview a draft, publish without a deploy and restore earlier versions.",
      "Added drafts, version history, undo, a guided setup, and publish checks that warn about low contrast and hard-to-read text.",
      "Wrote the parts catalog the builder uses: 37 parts (header, hero, menu, cart, checkout, order pages, footer, page blocks), each with several looks.",
      "Primary engineer on the Keenu One storefront (Next.js 16, React 19). Wrote about 82% of the code; 10 brands run on it, each on its own domain.",
      "Built the theme system: a registry with a typed config, tenant lookup in middleware, and lint rules that keep themes apart. Eight of the themes are mostly mine.",
      "Built custom domains end to end: database migration and Go API in the merchants service, the resolver in the Go BFF, the admin screen in the portal, and the storefront cookie.",
      "Wrote 1,200+ of the storefront's unit test files (Vitest) and all 44 Playwright end-to-end specs.",
      "Top contributor to the storefront's Go BFF. Took gateway test coverage from about 30% to 99% and logic coverage from about 54% to 99%, and added race-detector runs to CI.",
      "Run the storefront's CI/CD and its staging and production deploys.",
      "Built keenucapital.com (Astro) and keenu.pk (Next.js 16), and moved the company's marketing sites to AWS with Terraform.",
      "Earlier, led frontend on Bazaar's grocery web app (Next.js, NestJS BFF). Worked with one other engineer on the image and CDN pipeline: LCP down 40%, INP 169 ms, Lighthouse 92, CDN costs down about $450 a month.",
      "Grew Google organic clicks on that app from 0 to 156K, moved it from MUI to Tailwind and Radix, and built a gamification feature that raised average order value by 47%. The app was shut down in 2026.",
    ],
  },
  {
    period: "2021 to 2023",
    title: "Senior Frontend Engineer",
    company: "Orcalo Holdings",
    bullets: [
      "Hired, mentored and managed 24 junior frontend developers, reporting to the Frontend Lead.",
      "Introduced the component/container pattern to keep UI apart from business logic.",
      "Added React Query to older Redux-heavy projects, cutting repeat API calls and re-renders.",
    ],
  },
  {
    period: "2020 to 2021",
    title: "Software Engineer Intern",
    company: "Web Mekanics",
    bullets: [
      "Built responsive frontends for automobile-related products.",
      "Built REST APIs in Django for real-time data insights.",
    ],
  },
];

const AboutMe = () => {
  return (
    <section
      id="about"
      className="section-padding border-t"
      style={{
        background: `rgb(var(--surface-primary))`,
        borderColor: `rgb(var(--border))`,
      }}
    >
      <div className="container-custom">
        <div className="grid md:grid-cols-[140px_1fr] gap-4 md:gap-10">
          <h2 className="eyebrow pt-1">About</h2>
          <div className="min-w-0">
            <div
              className="space-y-4 text-[0.975rem] md:text-base leading-relaxed max-w-2xl text-pretty"
              style={{ color: `rgb(var(--text-secondary))` }}
            >
              <p>
                I&apos;m a senior full-stack engineer in Islamabad, about six
                years in. Most of my work is on the{" "}
                <span style={{ color: `rgb(var(--text-primary))` }}>
                  Keenu One storefront
                </span>
                , a restaurant ordering platform where one Next.js codebase
                serves 10 brands on their own domains. I wrote most of it.
                Since October I&apos;ve been building the visual builder that
                lets merchants edit and publish their store themselves.
              </p>
              <p>
                I work across the stack. I&apos;m the top contributor to the
                storefront&apos;s Go BFF, I built custom domains across the Go
                services, the portal and the storefront, and I run the CI/CD and
                deploys. Before Keenu I led frontend on Bazaar&apos;s grocery
                web app and got it to pass Core Web Vitals on Pakistani 3G/4G.
              </p>
              <p>
                I use coding agents every day. What makes that safe on a large
                codebase is the checks around it: typed API clients, 1,200+ test
                files, theme parity suites and lint rules on module boundaries.
                I still review and own every merge.
              </p>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="mt-16 grid md:grid-cols-[140px_1fr] gap-4 md:gap-10">
          <h2 className="eyebrow pt-1">Stack</h2>
          <div className="space-y-4 max-w-2xl min-w-0">
            {skills.map((g) => (
              <div
                key={g.group}
                className="grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-1 sm:gap-4"
              >
                <span
                  className="text-sm"
                  style={{ color: `rgb(var(--text-primary))` }}
                >
                  {g.group}
                </span>
                <span className="tech-chip">{g.items}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div
          className="mt-16 grid md:grid-cols-[140px_1fr] gap-4 md:gap-10"
        >
          <h2 className="eyebrow pt-1">Experience</h2>
          <div className="max-w-2xl min-w-0">
            {experiences.map((exp) => (
              <div
                key={`${exp.company}-${exp.period}`}
                className="py-7 border-t first:border-t-0 first:pt-0"
                style={{ borderColor: `rgb(var(--border))` }}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3
                    className="text-base font-medium"
                    style={{ color: `rgb(var(--text-primary))` }}
                  >
                    {exp.title}
                  </h3>
                  <span
                    className="font-mono text-xs shrink-0"
                    style={{ color: `rgb(var(--text-tertiary))` }}
                  >
                    {exp.period}
                  </span>
                </div>
                <p
                  className="text-sm mt-0.5"
                  style={{ color: `rgb(var(--accent))` }}
                >
                  {exp.company}
                </p>
                {exp.note && (
                  <p
                    className="text-sm mt-1"
                    style={{ color: `rgb(var(--text-tertiary))` }}
                  >
                    {exp.note}
                  </p>
                )}
                <ul className="mt-3 space-y-1.5">
                  {exp.bullets.map((b) => (
                    <li
                      key={b}
                      className="text-sm leading-relaxed pl-4 relative"
                      style={{ color: `rgb(var(--text-secondary))` }}
                    >
                      <span
                        className="absolute left-0"
                        style={{ color: `rgb(var(--text-tertiary))` }}
                      >
                        ·
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
