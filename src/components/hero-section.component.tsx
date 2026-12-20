"use client";

import Image from "next/image";
import { RESUME_PDF } from "../data/site";

const HeroSection = () => {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });

  return (
    <section
      id="hero"
      className="pt-36 lg:pt-44 pb-20"
      style={{ background: `rgb(var(--surface-primary))` }}
    >
      <div className="container-custom">
        <div className="animate-rise flex flex-col sm:flex-row sm:items-start sm:justify-between gap-8">
          <div className="w-full sm:w-auto sm:max-w-2xl">
            <p className="eyebrow mb-3">Senior Full-Stack Engineer</p>
            <h1
              className="font-display text-display"
              style={{ color: `rgb(var(--text-primary))` }}
            >
              Malik Abdul Rehman Khursheed
            </h1>

            <p
              className="mt-5 text-lg md:text-xl leading-snug text-balance"
              style={{ color: `rgb(var(--text-primary))` }}
            >
              I build restaurant commerce software. One Next.js codebase,{" "}
              <span className="tabular-nums">10</span> live brands, and a
              builder merchants use to edit their own stores.
            </p>

            <div
              className="mt-7 space-y-4 text-[0.975rem] md:text-base leading-relaxed text-pretty"
              style={{ color: `rgb(var(--text-secondary))` }}
            >
              <p>
                I&apos;m the primary engineer on the{" "}
                <a
                  href="https://www.sirocpk.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-accent"
                >
                  Keenu One storefront
                </a>{" "}
                and wrote about <span className="tabular-nums">82%</span> of its
                code. My latest work is the visual storefront builder: merchants
                edit their live store on a canvas, preview a draft, publish
                without a deploy, and restore an earlier version if they need
                to. I also wrote{" "}
                <span className="tabular-nums">1,200+</span> of its unit test
                files and all <span className="tabular-nums">44</span> Playwright
                end-to-end specs, and I run its CI/CD and production deploys.
              </p>
              <p>
                On the backend I&apos;m the top contributor to the storefront&apos;s{" "}
                <span style={{ color: `rgb(var(--text-primary))` }}>Go</span>{" "}
                BFF, where I took gateway test coverage from about{" "}
                <span className="tabular-nums">30%</span> to{" "}
                <span className="tabular-nums">99%</span>. Before Keenu I led
                frontend on Bazaar&apos;s grocery web app: Core Web Vitals passed,{" "}
                <span className="tabular-nums">INP 169 ms</span>, Lighthouse{" "}
                <span className="tabular-nums">92</span>, and Google organic
                clicks from zero to <span className="tabular-nums">156K</span>.
              </p>
            </div>

            {/* Primary + secondary actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="/case-study/keenu-storefront" className="button-primary">
                Read the case study →
              </a>
              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="button-secondary"
              >
                Get in touch
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <a
                href="https://github.com/AbdulRehmanKhursheed"
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/malik-abdul-rehman/"
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link"
              >
                LinkedIn
              </a>
              <a
                href={RESUME_PDF}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link"
              >
                Résumé
              </a>
            </div>

            <p
              className="mt-8 font-mono text-xs inline-flex items-center gap-2"
              style={{ color: `rgb(var(--text-tertiary))` }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: `rgb(var(--accent))` }}
              />
              Open to senior full-stack roles, remote or in Islamabad, Pakistan
            </p>
          </div>

          {/* Small, understated portrait */}
          <div className="hidden sm:block shrink-0">
            <div
              className="relative w-24 h-24 md:w-28 md:h-28 overflow-hidden rounded-full"
              style={{ border: `1px solid rgb(var(--border))` }}
            >
              <Image
                src="/abdulrehman-224.webp"
                alt="Malik Abdul Rehman Khursheed"
                fill
                className="object-cover object-top"
                sizes="112px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
