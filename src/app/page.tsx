"use client";

import Link from "next/link";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Mail, Linkedin, Instagram, Youtube } from "lucide-react";

// Aceternity
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";
import { Spotlight } from "@/components/ui/spotlight-new";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavbarButton,
} from "@/components/ui/resizable-navbar";
import { HeroParallax } from "@/components/ui/hero-parallax";
import { Timeline } from "@/components/ui/timeline";

export default function Page() {
  const [isOpen, setIsOpen] = useState(false);

  // ✅ detect "shortened/scrolled" state
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { name: "Home", link: "#home" },
    { name: "Showcase", link: "#showcase" },
    { name: "Timeline", link: "#timeline" },
    { name: "Work", link: "#work" },
    { name: "Projects", link: "#projects" },
    { name: "About me", link: "#about" },
    { name: "Contact", link: "#contact" },
  ];

  // ✅ only include links you actually want to share
  const dockItems = [
    { title: "Email", icon: <Mail className="h-5 w-5" />, href: "mailto:pearkiddo@gmail.com" },
    { title: "LinkedIn", icon: <Linkedin className="h-5 w-5" />, href: "https://www.linkedin.com/in/driesgeuns/" },
    { title: "Instagram", icon: <Instagram className="h-5 w-5" />, href: "https://www.instagram.com/clip.be/" },
    { title: "YouTube", icon: <Youtube className="h-5 w-5" />, href: "https://www.youtube.com/@pearkid" },
  ];

  // ✅ showcase items
  const showcaseItems = [
    { title: "Showcase 01", link: "#projects", thumbnail: "/showcase/01.jpg" },
    { title: "Showcase 02", link: "#projects", thumbnail: "/showcase/02.jpg" },
    { title: "Showcase 03", link: "#projects", thumbnail: "/showcase/03.jpg" },
    { title: "Showcase 04", link: "#projects", thumbnail: "/showcase/04.jpg" },
    { title: "Showcase 05", link: "#projects", thumbnail: "/showcase/05.jpg" },
    { title: "Showcase 06", link: "#projects", thumbnail: "/showcase/06.jpg" },
    { title: "Showcase 07", link: "#projects", thumbnail: "/showcase/07.jpg" },
    { title: "Showcase 08", link: "#projects", thumbnail: "/showcase/08.jpg" },
    { title: "Showcase 09", link: "#projects", thumbnail: "/showcase/09.jpg" },
    { title: "Showcase 10", link: "#projects", thumbnail: "/showcase/10.jpg" },
    { title: "Showcase 11", link: "#projects", thumbnail: "/showcase/11.jpg" },
    { title: "Showcase 12", link: "#projects", thumbnail: "/showcase/12.jpg" },

    // 🔁 swapped (kept)
    { title: "Showcase 13", link: "#work", thumbnail: "/showcase/25.jpg" },
    { title: "Showcase 14", link: "#work", thumbnail: "/showcase/23.jpg" },

    { title: "Showcase 15", link: "#projects", thumbnail: "/showcase/15.jpg" },
    { title: "Showcase 16", link: "#projects", thumbnail: "/showcase/16.jpg" },
    { title: "Showcase 17", link: "#projects", thumbnail: "/showcase/17.jpg" },
    { title: "Showcase 18", link: "#projects", thumbnail: "/showcase/18.jpg" },
    { title: "Showcase 19", link: "#projects", thumbnail: "/showcase/19.jpg" },
    { title: "Showcase 20", link: "#projects", thumbnail: "/showcase/20.jpg" },
    { title: "Showcase 21", link: "#projects", thumbnail: "/showcase/21.jpg" },
    { title: "Showcase 22", link: "#projects", thumbnail: "/showcase/22.jpg" },

    { title: "Showcase 23", link: "#projects", thumbnail: "/showcase/13.jpg" },
    { title: "Showcase 24", link: "#projects", thumbnail: "/showcase/24.jpg" },
    { title: "Showcase 25", link: "#projects", thumbnail: "/showcase/14.jpg" },
    { title: "Showcase 26", link: "#projects", thumbnail: "/showcase/26.jpg" },

    // ✅ extra images you mentioned
    { title: "Showcase 30", link: "#work", thumbnail: "/showcase/30.png" },
    { title: "Showcase 31", link: "#work", thumbnail: "/showcase/31.png" },
  ];

  const timelineData = [
    {
      title: "2020",
      content: (
        <div className="space-y-2">
          <p className="font-medium text-white/90">PXL Graduate Program — Programming</p>
          <p className="text-sm text-white/70">
            Started my graduate program at PXL focused on programming fundamentals and software development.
          </p>
        </div>
      ),
    },
    {
      title: "2023",
      content: (
        <div className="space-y-2">
          <p className="font-medium text-white/90">PXL Bachelor — Applied Computer Science (Application Development)</p>
          <p className="text-sm text-white/70">
            Started my bachelor in Applied Computer Science with specialization in Application Development.
          </p>
        </div>
      ),
    },
    {
      title: "Jun 2023",
      content: (
        <div className="space-y-2">
          <p className="font-medium text-white/90">Saba Studio (Tienen) — 3D Designer</p>
          <p className="text-sm text-white/70">
            Began working as a 3D designer, producing visual content and 3D assets for client work.
          </p>
        </div>
      ),
    },
    {
      title: "Mar 2024",
      content: (
        <div className="space-y-2">
          <p className="font-medium text-white/90">Uncanny — 3D / AI Workflow</p>
          <p className="text-sm text-white/70">
            Started at Uncanny and worked on an AI-driven workflow to fit garments on clothing (pipeline + iteration).
          </p>
        </div>
      ),
    },
    {
      title: "2025",
      content: (
        <div className="space-y-2">
          <p className="font-medium text-white/90">Total Concept — Robotics Engineer (FANUC) / 3D Concept Designer</p>
          <p className="text-sm text-white/70">
            Joined Total Concept, working with FANUC robots and creating 3D concepts/visualizations for solutions.
          </p>
        </div>
      ),
    },
    {
      title: "2026",
      content: (
        <div className="space-y-2">
          <p className="font-medium text-white/90">Graduated — Bachelor’s Degree</p>
          <p className="text-sm text-white/70">
            Graduated from my bachelor program and transitioned to Total Concept full time.
          </p>
        </div>
      ),
    },
  ];

  // ✅ Work content (2 parts)
  const workSections = useMemo(
    () => [
      {
        title: "Total Concept — FANUC robotics (since March 2025)",
        description: (
          <div className="space-y-3">
            <p className="text-white/70">
              Since <span className="text-white/90">March 2025</span>, I’ve been working at{" "}
              <span className="text-white/90">Total Concept</span> on solutions involving{" "}
              <span className="text-white/90">FANUC industrial robots</span>. My focus is the bridge between{" "}
              <span className="text-white/90">engineering</span> and <span className="text-white/90">visualization</span>
              : translating requirements into clear concepts, validating layouts, and supporting implementation.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <img
                src="/showcase/30.png"
                alt="FANUC robot work 1"
                className="h-56 w-full rounded-2xl border border-white/10 object-cover"
              />
              <img
                src="/showcase/31.png"
                alt="FANUC robot work 2"
                className="h-56 w-full rounded-2xl border border-white/10 object-cover"
              />
            </div>
          </div>
        ),
      },
      {
        title: "Internship — self-built CNC hotwire cutter",
        description: (
          <div className="space-y-3">
            <p className="text-white/70">
              I also did my <span className="text-white/90">internship</span> here. One of the standout builds was a{" "}
              <span className="text-white/90">self-made CNC hotwire cutter</span>—from concept and mechanical setup to a
              working prototype, with attention to precision, repeatability, and practical shop constraints.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <img
                src="/showcase/02.jpg"
                alt="CNC hotwire cutter 1"
                className="h-56 w-full rounded-2xl border border-white/10 object-cover"
              />
              <img
                src="/showcase/06.jpg"
                alt="CNC hotwire cutter 2"
                className="h-56 w-full rounded-2xl border border-white/10 object-cover"
              />
            </div>
          </div>
        ),
      },
    ],
    [],
  );

  return (
    <div className="min-h-screen bg-black text-white">
      {/* RESIZABLE NAVBAR */}
      <Navbar className="top-4">
        <NavBody>
          {/* ✅ hide name/logo ONLY when scrolled (short state) */}
          <div className="flex items-center gap-2">
            {!isScrolled ? (
              <>
                <div className="h-8 w-8 rounded-xl bg-white/10" />
                <span className="text-sm font-medium text-white/90">Dries Geuns</span>
              </>
            ) : (
              <div className="h-8 w-[160px]" />
            )}
          </div>

          <NavItems items={navItems} />

          {/* ✅ hide Contact + Projects buttons ONLY when scrolled (short state) */}
          <div className="flex items-center gap-2">
            {!isScrolled ? (
              <>
                <NavbarButton href="#contact" variant="secondary">
                  Contact
                </NavbarButton>
                <NavbarButton href="#projects" variant="primary">
                  Projects
                </NavbarButton>
              </>
            ) : (
              <div className="h-8 w-[160px]" />
            )}
          </div>
        </NavBody>

        <MobileNav visible>
          <MobileNavHeader>
            {!isScrolled ? (
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-xl bg-white/10" />
                <span className="text-sm font-medium text-white/90">Dries Geuns</span>
              </div>
            ) : (
              <div className="h-8" />
            )}

            <MobileNavToggle isOpen={isOpen} onClick={() => setIsOpen((v) => !v)} />
          </MobileNavHeader>

          <MobileNavMenu isOpen={isOpen} onClose={() => setIsOpen(false)}>
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  onClick={() => setIsOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm text-white/80 hover:bg-white/5"
                >
                  {item.name}
                </a>
              ))}

              <div className="mt-2 flex gap-2">
                <NavbarButton href="#contact" variant="secondary" className="w-full">
                  Contact
                </NavbarButton>
                <NavbarButton href="#projects" variant="primary" className="w-full">
                  Projects
                </NavbarButton>
              </div>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden">
        <Spotlight />

        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 pb-12 pt-28 md:pt-36">
          <p className="text-sm text-white/60">Portfolio</p>

          <h1 className="max-w-3xl text-balance text-4xl font-semibold leading-tight md:text-6xl">
            <span className="text-white/95">Dries Geuns</span>
            <span className="text-white/70"> —</span> building{" "}
            <span className="text-white/90">interactive</span> experiences from{" "}
            <span className="text-white/90">3D motion</span> to <span className="text-white/90">full-stack</span> apps.
          </h1>

          <p className="max-w-2xl text-pretty text-base leading-relaxed text-white/70 md:text-lg">
            Applied Computer Science (App Dev) + 3D motion designer. I love shipping clean UI, performant pipelines, and
            visually strong real-time work.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#showcase"
              className="rounded-xl bg-white px-5 py-3 text-sm font-medium text-black hover:opacity-90"
            >
              View Showcase
            </a>
            <a
              href="#timeline"
              className="rounded-xl border border-white/20 px-5 py-3 text-sm font-medium text-white hover:bg-white/5"
            >
              My Timeline
            </a>
          </div>

          <div className="pt-8">
            <HeroDock items={dockItems} />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </section>

      {/* HERO PARALLAX SHOWCASE */}
      <section id="showcase" className="relative">
        <HeroParallax products={showcaseItems} />
      </section>

      {/* TIMELINE */}
      <section id="timeline" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10">
          <h2 className="text-2xl font-semibold md:text-3xl">Timeline</h2>
          <p className="mt-2 max-w-2xl text-white/60">
            A quick overview of my student and work journey from 2020 to now.
          </p>
        </div>

        <div className="[&_*]:!bg-transparent [&_*]:!text-white">
          <Timeline data={timelineData} />
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10">
          <h2 className="text-2xl font-semibold md:text-3xl">Work</h2>
          <p className="mt-2 max-w-2xl text-white/60">
            Two hands-on stories: FANUC robotics at Total Concept and an internship build (CNC hotwire cutter).
          </p>
        </div>

        <div className="space-y-14">
          {workSections.map((item) => (
            <div key={item.title} className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-8">
              <h3 className="text-xl font-semibold text-white/90">{item.title}</h3>
              <div className="mt-4">{item.description}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ✅ PROJECTS — glass modal + white text fix */}
      <section id="projects" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold md:text-3xl">Projects</h2>
            <p className="mt-2 max-w-2xl text-white/60">
              A few standout builds: from a budget CNC, to FANUC simulation work, to the 3D visuals that kicked it all
              off.
            </p>
          </div>
          <Link
            href="#contact"
            className="hidden rounded-xl border border-white/20 px-4 py-2 text-sm text-white/80 hover:bg-white/5 md:inline-flex"
          >
            Want a case study?
          </Link>
        </div>

        {/* ✅ This wrapper forces the Apple Cards modal to render as dark glass with white text */}
        <div
  className="
    text-white
    [&_*]:text-white
    [&_.text-black]:!text-white
    [&_.text-neutral-900]:!text-white
    [&_.text-slate-900]:!text-white
    [&_.text-gray-900]:!text-white

    /* make anything that looks like a white background become dark glass */
    [&_[class*='bg-white']]:!bg-black/55
    [&_[class*='bg-neutral-50']]:!bg-black/55
    [&_[class*='bg-gray-50']]:!bg-black/55
    [&_[class*='bg-slate-50']]:!bg-black/55

    /* glass look */
    [&_[role=dialog]]:!backdrop-blur-md
    [&_[role=dialog]]:!border
    [&_[role=dialog]]:!border-white/10

    /* soften “light borders” inside modal */
    [&_[class*='border-gray-200']]:!border-white/10
    [&_[class*='border-neutral-200']]:!border-white/10
    [&_[class*='border-black']]:!border-white/10
  "
>
  <AppleProjects />
</div>

      </section>

      {/* ABOUT ME */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10">
          <TextHoverEffect text="ABOUT ME" />
          <p className="mt-4 max-w-2xl text-white/60">
            I’m a hybrid creator: 3D motion + application development. I like projects where visual polish and solid
            engineering both matter—interactive experiences, realtime workflows, and clean full-stack builds.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 md:items-stretch">
          <Card3D className="h-full">
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl border border-white/10">
                <img src="/showcase/45.jpg" alt="Dries Geuns" className="h-[340px] w-full object-cover" />
              </div>

              <div className="space-y-2">
                <p className="text-lg font-semibold text-white/90">Dries Geuns</p>
                <p className="text-sm text-white/70">
                  Based in Belgium. Building interactive experiences—from 3D motion pipelines to full-stack apps.
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  <a
                    href="https://www.linkedin.com/in/driesgeuns/"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.02] px-4 py-2 text-sm text-white/80 hover:bg-white/[0.05]"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                  <a
                    href="https://www.instagram.com/clip.be/"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.02] px-4 py-2 text-sm text-white/80 hover:bg-white/[0.05]"
                  >
                    <Instagram className="h-4 w-4" />
                    Instagram
                  </a>
                  <a
                    href="https://www.youtube.com/@pearkid"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.02] px-4 py-2 text-sm text-white/80 hover:bg-white/[0.05]"
                  >
                    <Youtube className="h-4 w-4" />
                    YouTube
                  </a>
                  <a
                    href="mailto:pearkiddo@gmail.com"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-medium text-black hover:opacity-90"
                  >
                    <Mail className="h-4 w-4" />
                    Email
                  </a>
                </div>
              </div>
            </div>
          </Card3D>

          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-8">
            <p className="text-sm text-white/60">What I’m focused on</p>

            <div className="mt-5 space-y-4 text-sm text-white/70">
              <p>
                I enjoy bridging <span className="text-white/90">design</span> and{" "}
                <span className="text-white/90">engineering</span>: building clean interfaces, optimizing realtime
                visuals, and making production pipelines faster.
              </p>

              <div className="grid gap-3 rounded-2xl border border-white/10 bg-black/30 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-white/80">3D / Motion</span>
                  <span className="text-white/60">Blender • realtime • pipelines</span>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="text-white/80">Development</span>
                  <span className="text-white/60">Flutter • Spring Boot • Node</span>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="text-white/80">Work style</span>
                  <span className="text-white/60">clean UI • performance • shipping</span>
                </div>
              </div>

              <p>
                If you want to collaborate, the fastest way to reach me is{" "}
                <a className="text-white underline underline-offset-4" href="mailto:pearkiddo@gmail.com">
                  pearkiddo@gmail.com
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-8 md:p-12">
          <h2 className="text-2xl font-semibold md:text-3xl">Contact</h2>
          <p className="mt-2 max-w-2xl text-white/60">Reach out via email or connect on my socials.</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="mailto:pearkiddo@gmail.com"
              className="rounded-xl bg-white px-5 py-3 text-sm font-medium text-black hover:opacity-90"
            >
              Email me
            </a>
            <a
              href="https://www.linkedin.com/in/driesgeuns/"
              className="rounded-xl border border-white/20 px-5 py-3 text-sm font-medium text-white hover:bg-white/5"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/clip.be/"
              className="rounded-xl border border-white/20 px-5 py-3 text-sm font-medium text-white hover:bg-white/5"
            >
              Instagram
            </a>
            <a
              href="https://www.youtube.com/@pearkid"
              className="rounded-xl border border-white/20 px-5 py-3 text-sm font-medium text-white hover:bg-white/5"
            >
              YouTube
            </a>
          </div>
        </div>

        <footer className="py-10 text-center text-xs text-white/40">
          © {new Date().getFullYear()} Dries Geuns — Built with Next.js + Aceternity UI
        </footer>
      </section>
    </div>
  );
}

function HeroDock({ items }: { items: { title: string; icon: React.ReactNode; href: string }[] }) {
  return (
    <div className="inline-flex w-fit items-center gap-3 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.35)]">
      {items.map((item) => (
        <a
          key={item.title}
          href={item.href}
          aria-label={item.title}
          className="group inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white/80 transition hover:bg-white/[0.06] hover:text-white"
        >
          <span className="opacity-90 transition group-hover:opacity-100">{item.icon}</span>
        </a>
      ))}
    </div>
  );
}

/** Text Hover Effect (safe local implementation) */
function TextHoverEffect({ text }: { text: string }) {
  return (
    <div className="group relative w-fit">
      <h2 className="text-3xl font-semibold tracking-tight text-white/85 md:text-5xl">
        <span className="relative">
          {text}
          <span className="pointer-events-none absolute inset-x-0 -bottom-2 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-40" />
        </span>
      </h2>

      <div className="pointer-events-none absolute inset-0 -z-10 opacity-0 blur-2xl transition duration-300 group-hover:opacity-100">
        <div className="h-full w-full bg-white/10" />
      </div>
    </div>
  );
}

/** 3D Card Effect (safe local implementation) */
function Card3D({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState<string>("perspective(900px) rotateX(0deg) rotateY(0deg)");

  function onMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const midX = rect.width / 2;
    const midY = rect.height / 2;

    const rotateY = ((x - midX) / midX) * 7;
    const rotateX = -((y - midY) / midY) * 7;

    setTransform(`perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
  }

  function onLeave() {
    setTransform("perspective(900px) rotateX(0deg) rotateY(0deg)");
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`relative rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-8 ${className}`}
      style={{ transform, transition: "transform 160ms ease" }}
    >
      {children}
    </div>
  );
}

/* ✅ UPDATED PROJECTS with the EXACT story text you asked for */
function AppleProjects() {
  const data = useMemo(
    () => [
      {
        category: "DIY CNC • Under €1000",
        title: "DIY CNC build (under €1000)",
        src: "/showcase/01.jpg",
        content: (
          <ProjectModal
            title="DIY CNC build (under €1000)"
            description={
              <p className="text-sm text-white/70">
                I built a <span className="text-white/90">DIY CNC</span> with a strict budget of{" "}
                <span className="text-white/90">under €1000</span>. The challenge was balancing{" "}
                <span className="text-white/90">rigidity, accuracy, and reliability</span> while keeping parts practical
                and accessible. This project taught me a lot about <span className="text-white/90">mechanics</span>,{" "}
                <span className="text-white/90">alignment</span>, and building something that can be iterated on instead
                of “perfect on paper”.
              </p>
            }
            bullets={[
              "Budget-first design decisions (parts that make impact vs. parts you can simplify).",
              "Focus on rigidity, calibration and repeatability.",
              "A real working machine + a platform for upgrades.",
            ]}
          >
            <ImageGrid
              images={[
                "/showcase/01.jpg",
                "/showcase/02.jpg",
                "/showcase/03.jpg",
                "/showcase/04.jpg",
                "/showcase/05.jpg",
                "/showcase/06.jpg",
              ]}
            />
          </ProjectModal>
        ),
      },
      {
        category: "Robotics • ENCY • FANUC",
        title: "FANUC robot simulation + EPS sculptures (ENCY)",
        src: "/showcase/30.png",
        content: (
          <ProjectModal
            title="FANUC robot simulation + EPS sculptures (ENCY)"
            description={
              <p className="text-sm text-white/70">
                At <span className="text-white/90">Total Concept</span> I work with a{" "}
                <span className="text-white/90">FANUC robot</span> and create{" "}
                <span className="text-white/90">robot simulations in ENCY</span>. The goal is to produce reliable robot
                motion for shaping <span className="text-white/90">styrofoam (EPS) blocks</span> into sculptural forms.
                I like this work because it combines <span className="text-white/90">manufacturing logic</span> with{" "}
                <span className="text-white/90">visual verification</span>: prove it in simulation before it touches a
                real block.
              </p>
            }
            bullets={[
              "Robot simulation in ENCY: motion planning, verification, and clear communication.",
              "EPS block sculpting workflow: from concept to repeatable robot paths.",
              "Focus on collision-safe movement + predictable output.",
            ]}
          >
            <ImageGrid images={["/showcase/09.jpg", "/showcase/30.png", "/showcase/31.png", "/showcase/25.jpg"]} />
          </ProjectModal>
        ),
      },
      {
        category: "3D Visuals • Where it started",
        title: "3D visuals → real-world making",
        src: "/showcase/15.jpg",
        content: (
          <ProjectModal
            title="3D visuals → real-world making"
            description={
              <p className="text-sm text-white/70">
                This is where I started: <span className="text-white/90">3D visuals</span>. It began as a way to explore
                ideas and build taste—then it grew into creating things <span className="text-white/90">in real life</span>{" "}
                and keeping myself <span className="text-white/90">entertained and fulfilled</span> through many forms of
                IT. For me, 3D is the foundation that connects everything: concepting, prototyping, and shipping.
              </p>
            }
            bullets={[
              "Experimentation through visuals → stronger problem solving and iteration habits.",
              "Moved from ‘cool renders’ to real builds and technical projects.",
              "A long-term creative outlet that keeps me building.",
            ]}
          >
            <ImageGrid
              images={[
                "/showcase/07.jpg",
                "/showcase/08.jpg",
                "/showcase/10.jpg",
                "/showcase/11.jpg",
                "/showcase/12.jpg",
                "/showcase/13.jpg",
                "/showcase/14.jpg",
                "/showcase/15.jpg",
                "/showcase/16.jpg",
                "/showcase/17.jpg",
                "/showcase/18.jpg",
                "/showcase/19.jpg",
              ]}
            />
          </ProjectModal>
        ),
      },
    ],
    [],
  );

  const items = data.map((card, index) => <Card key={card.title} card={card} index={index} />);
  return <Carousel items={items} />;
}

function ImageGrid({ images }: { images: string[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {images.map((src) => (
        <img key={src} src={src} alt="" className="h-48 w-full rounded-2xl border border-white/10 object-cover" />
      ))}
    </div>
  );
}

function ProjectModal({
  title,
  description,
  bullets,
  children,
}: {
  title: string;
  description?: React.ReactNode;
  bullets: string[];
  children?: React.ReactNode;
}) {
  return (
    <div className="space-y-4">
      <p className="text-lg font-semibold text-white/90">{title}</p>

      {description ? <div className="space-y-2">{description}</div> : null}

      <ul className="list-disc space-y-2 pl-5 text-sm text-white/70">
        {bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>

      {children ? <div className="pt-2">{children}</div> : null}

      <a
        href="#contact"
        className="inline-flex rounded-xl border border-white/20 px-4 py-2 text-sm text-white/80 hover:bg-white/5"
      >
        Ask about this →
      </a>
    </div>
  );
}
