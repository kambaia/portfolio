import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { useI18n } from "../i18n/context";

gsap.registerPlugin(ScrollTrigger);

const GITHUB = "https://github.com/kambaia";

const projects = [
  {
    title: "Banco Sol",
    key: "bancosol",
    kind: "pro",
    period: "current",
    technologies: [
      "React 19", "TypeScript", "Vite", "Tailwind CSS", "React Router", "TanStack Query",
      "Zustand", "React Hook Form", "Zod", "Axios", "GSAP", "Chart.js", "Recharts",
      "Leaflet", "Swiper", "Jodit Editor", "Docxtemplater", "html2pdf.js", "PDFKit", "XLSX", "QR Code",
      "NestJS", "TypeORM", "PostgreSQL", "JWT / Passport", "LDAP (Active Directory)",
      "2FA (OTP)", "Swagger", "Nodemailer", "Helmet", "Rate Limiting", "Jest", "Supertest",
    ],
    github: null,
  },
  {
    title: "ABS",
    key: "abs",
    kind: "pro",
    period: "current",
    technologies: [
      "C#", ".NET 10", "ASP.NET Core", "Clean Architecture", "Entity Framework Core",
      "PostgreSQL", "Redis", "JWT", "SignalR", "iText 7", "ClosedXML", "MailKit", "xUnit", "Docker",
      "Next.js", "React", "TypeScript", "Tailwind CSS", "Radix UI", "TanStack Query",
      "React Hook Form", "Zod", "Recharts", "MapLibre GL", "Framer Motion", "React PDF", "MSW",
      "Vite", "React Router", "i18next", "D3-geo", "React Native", "Expo", "Expo Router",
      "Reanimated", "Zustand", "MMKV", "Jest",
    ],
    github: null,
  },
  {
    title: "PIA",
    key: "pia",
    kind: "pro",
    period: "current",
    technologies: [
      "Turborepo", "Next.js", "React", "TypeScript", "Tailwind CSS", "TanStack Query",
      "React Hook Form", "Recharts", "Heroicons", "Sonner", "Axios", "JOSE (JWT)", "ExcelJS",
      "NestJS", "TypeORM", "PostgreSQL", "Redis", "AWS S3", "Passport JWT", "Swagger",
      "Nodemailer", "PDFKit", "Docker", "React Native", "Expo", "Expo Router",
      "Expo Notifications", "Multicaixa Express",
    ],
    github: null,
    live: "https://pia-payment.vercel.app/",
  },
  {
    title: "Urbanização Boa Vida",
    key: "gbv",
    kind: "pro",
    period: "2023",
    technologies: ["Next.js 13", "TypeScript", "MUI", "AWS S3", "Redux", "PostgreSQL"],
    live: "https://site-gbv.vercel.app/",
  },
  {
    title: "Gddkia",
    key: "gddkia",
    kind: "pro",
    period: "2022",
    technologies: ["Next.js 12", "TypeScript", "Material UI", "Python (Django)", "AWS S3", "Redux", "PostgreSQL"],
    live: "https://drogi.gddkia.gov.pl/",
  },
  {
    title: "ToquePlay",
    key: "toqueplay",
    kind: "pro",
    period: "2020",
    technologies: ["React", "TypeScript", "styled-components", "Firebase", "AWS S3"],
    live: "https://www.toqueplay.com/",
  },
  {
    title: "ECASIM",
    key: "ecasim",
    kind: "pro",
    period: "2018",
    technologies: ["React", "TypeScript", "styled-components", "Firebase"],
    live: "https://ecasim.ao/",
  },
  {
    title: "Loja do dia",
    key: "lojadodia",
    kind: "pro",
    period: "2018",
    technologies: ["PHP", "Next.js 12", "PostgreSQL"],
    live: "https://www.lojadodia.com/loja",
  },
  {
    title: "PCO",
    key: "pco",
    kind: "personal",
    period: "2017",
    technologies: ["Node.js", "Express", "MongoDB", "React"],
    live: "https://pco.vercel.app/",
  },
  {
    title: "Biblioteca Online",
    key: "biblioteca",
    kind: "personal",
    period: "2018",
    technologies: ["Node.js", "React", "Redux", "styled-components"],
  },
  {
    title: "Sistema de Gestão Escolar",
    key: "sge",
    kind: "personal",
    period: "2018",
    technologies: [".NET", "C# (POO)", "SQL Server", "Windows Forms"],
  },
].map((p, i) => ({
  github: GITHUB,
  ...p,
  number: String(i + 1).padStart(2, "0"),
}));

function ProjectSection() {
  const { t } = useI18n();
  const titleOf = (p) => t(`projects.titles.${p.key}`) === `projects.titles.${p.key}` ? p.title : t(`projects.titles.${p.key}`);
  const categoryOf = (p) =>
    `${p.kind === "pro" ? t("projects.kindPro") : t("projects.kindPersonal")} · ${
      p.period === "current" ? t("projects.current") : p.period
    }`;
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 1024px)",
          mobile: "(max-width: 1023px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { desktop, reduceMotion } = context.conditions;

          if (reduceMotion) return;

          // HEADING ANIMATION
          gsap.fromTo(
            ".projects-heading > *",
            {
              y: 40,
              autoAlpha: 0,
              filter: "blur(10px)",
            },
            {
              y: 0,
              autoAlpha: 1,
              filter: "blur(0px)",
              duration: 0.9,
              stagger: 0.15,
              ease: "power3.out",
              scrollTrigger: {
                trigger: ".projects-heading",
                start: "top 90%",
                toggleActions: "play reverse play reverse",
              },
            },
          );

          // PROJECT ANIMATIONS
          gsap.utils.toArray(".project-row").forEach((row, index) => {
            const image = row.querySelector(".project-visual");
            const content = row.querySelector(".project-info");

            const isReverse = index % 2 !== 0;

            const distance = desktop ? 120 : 40;

            const imageDirection = isReverse ? 1 : -1;
            const textDirection = isReverse ? -1 : 1;

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: row,
                start: "top 85%",
                toggleActions: "play reverse play reverse",
              },
            });

            // IMAGE SLIDE ANIMATION
            tl.fromTo(
              image,
              {
                x: imageDirection * distance,
                autoAlpha: 0,
                scale: 0.9,
                filter: "blur(12px)",
              },
              {
                x: 0,
                autoAlpha: 1,
                scale: 1,
                filter: "blur(0px)",
                duration: 1.2,
                ease: "power4.out",
              },
            );

            // TEXT SMOOTH REVEAL
            tl.fromTo(
              content.children,
              {
                x: textDirection * (desktop ? 70 : 25),
                y: 25,
                autoAlpha: 0,
                filter: "blur(10px)",
              },
              {
                x: 0,
                y: 0,
                autoAlpha: 1,
                filter: "blur(0px)",
                duration: 0.85,
                stagger: 0.12,
                ease: "power3.out",
              },
              "-=0.85",
            );
          });
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative overflow-hidden px-4 pt-8 pb-8 sm:px-6 sm:pt-10 sm:pb-10 lg:px-8"
    >
      {/* Background Glow */}
      <div className=" pointer-events-none absolute left-[-150px] top-40 h-80 w-80 rounded-full bg-[#DC2626]/[0.06] blur-[130px]" />

      <div className="pointer-events-none absolute right-[-150px] top-[60%] h-80 w-80 rounded-full bg-[#DC2626]/[0.05] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="projects-heading mb-14 text-center">
          <h2 className="text-4xl font-bold tracking-tight text-[#F1F0EC] sm:text-5xl md:text-6xl">
            <span className="relative inline-block  text-white bg-clip-text text-transparent uppercase tracking-[0.18em] font-extrabold drop-shadow-[0_0_18px_rgba(220,38,38,0.2)]">
              {t("projects.title")}
              <span className="absolute -bottom-2 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#DC2626] to-transparent transition-transform duration-500 group-hover:scale-x-100" />
            </span>{" "}
          </h2>
        </div>

        {/* Projects */}
        <div className="space-y-12 lg:space-y-16">
          {projects.map((project, index) => {
            const reverse = index % 2 !== 0;

            return (
              <article
                key={titleOf(project)}
                className="project-row group relative"
              >
                {/* Glass Card */}
                <div className="relative overflow-hidden rounded-[28px] border border-white/[0.09] bg-white/[0.025] p-4 shadow-[0_25px_80px_rgba(0,0,0,0.2)] backdrop-blur-2xl transition-all duration-500 hover:border-[#DC2626]/30 hover:bg-white/[0.04] sm:p-6 lg:p-8">
                  {/* Glow */}
                  <div className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-[#DC2626]/[0.04] blur-[100px] transition-all duration-700 group-hover:bg-[#DC2626]/[0.10]" />

                  <div
                    className={`relative grid items-center gap-7 lg:grid-cols-2 lg:gap-12 ${
                      reverse ? "lg:[&>.project-visual]:order-2" : ""
                    }`}
                  >
                    {/* IMAGE */}
                    <div className="project-visual opacity-0">
                      <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-white/10 bg-black/40">
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={`${t("projects.previewAlt")} ${titleOf(project)}`}
                            loading="lazy"
                            className="h-full w-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[radial-gradient(circle_at_30%_20%,rgba(220,38,38,0.18),transparent_60%)] p-8 text-center transition-transform duration-1000 ease-out group-hover:scale-105">
                            <span className="font-mono text-6xl font-bold text-[#DC2626]/25 sm:text-7xl">
                              {project.number}
                            </span>
                            <span className="text-2xl font-bold tracking-tight text-[#F1F0EC] sm:text-3xl">
                              {titleOf(project)}
                            </span>
                            <span className="font-mono text-xs text-[#777F8C]">
                              {project.technologies.slice(0, 3).join(" · ")}
                            </span>
                          </div>
                        )}

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-40" />

                        {/* Project Number */}
                        <div className="absolute left-5 top-5 rounded-lg border border-white/10 bg-black/40 px-4 py-2 font-mono text-xs text-white backdrop-blur-xl">
                          PROJECT_{project.number}
                        </div>

                        {/* Featured Label */}
                        <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-xs text-white/90 backdrop-blur-xl">
                          <span className="h-2 w-2 animate-pulse rounded-full bg-[#DC2626]" />
                          {project.kind === "pro" ? t("projects.company") : t("projects.personal")}
                        </div>

                        {/* Hover Icon */}
                        <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-xl transition-all duration-500 group-hover:rotate-45 group-hover:border-[#DC2626]/50 group-hover:text-[#DC2626]">
                          <ArrowUpRight size={20} />
                        </div>
                      </div>
                    </div>

                    {/* DESCRIPTION */}
                    <div
                      className={`project-info flex flex-col ${
                        reverse ? "lg:order-1" : ""
                      }`}
                    >
                      {/* Category */}
                      <div className="mb-5 flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs tracking-widest text-[#DC2626]">
                          {project.number}
                        </span>

                        <span className="h-px w-8 bg-[#DC2626]/40" />

                        <span className="text-xs text-[#777F8C]">
                          {categoryOf(project)}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-3xl font-bold tracking-tight text-[#F1F0EC] transition-colors duration-300 group-hover:text-[#DC2626] sm:text-4xl lg:text-5xl">
                        {titleOf(project)}
                        <span className="text-[#DC2626]">.</span>
                      </h3>

                      {/* Description */}
                      <p className="mt-5 text-sm leading-8 text-[#A0A5AD] sm:text-base">
                        {t(`projects.items.${project.key}`)}
                      </p>

                      {/* Tech Stack */}
                      <div className="mt-6">
                        <p className="mb-3 font-mono text-[10px] tracking-[0.25em] text-[#686D79]">
                          {t("projects.techUsed")}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-white/[0.08] bg-white/[0.035] px-3 py-2 text-xs text-[#B8BDC6] transition-all duration-300 hover:-translate-y-1 hover:border-[#DC2626]/40 hover:bg-[#DC2626]/[0.08] hover:text-[#DC2626]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Buttons */}
                      <div className="mt-7 flex flex-wrap gap-3">
                        {/* GitHub */}
                        {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/github inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-[#E5E5E5] transition-all duration-300 hover:-translate-y-1 hover:border-[#DC2626]/50 hover:bg-[#DC2626]/[0.08] hover:text-[#DC2626]"
                        >
                          <FaGithub size={17} />
                          GitHub
                          <ArrowUpRight
                            size={15}
                            className="transition-transform duration-300 group-hover/github:-translate-y-1 group-hover/github:translate-x-1"
                          />
                        </a>
                        )}

                        {/* Live Preview */}
                        {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/live inline-flex items-center gap-2 rounded-xl bg-[#DC2626] px-5 py-3.5 text-sm font-semibold text-[#FFFFFF] transition-all duration-300 hover:-translate-y-1 hover:bg-[#EF4444] hover:shadow-[0_10px_30px_rgba(220,38,38,0.2)]"
                        >
                          {t("projects.visit")}
                          <ExternalLink
                            size={16}
                            className="transition-transform duration-300 group-hover/live:rotate-45"
                          />
                        </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Hover Line */}
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#DC2626] transition-all duration-700 group-hover:w-full" />
                </div>
              </article>
            );
          })}
        </div>

        {/* Footer */}
      </div>
    </section>
  );
}

export default ProjectSection;
