import React, { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useI18n } from "../i18n/context";
import {
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaAws,
} from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import {
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiNextdotjs,
  SiRedux,
  SiExpress,
  SiMongodb,
  SiVercel,
  SiPostman,
  SiC,
  SiCplusplus,
  SiPython,
  SiNestjs,
  SiPhp,
  SiDjango,
  SiDotnet,
  SiSharp,
  SiPostgresql,
  SiRedis,
  SiDocker,
  SiFirebase,
  SiMui,
  SiStyledcomponents,
  SiExpo,
} from "react-icons/si";
import LogoLoopImport from "./LogoLoopImport";

gsap.registerPlugin(ScrollTrigger);

const ACCENT = "#DC2626";
const ACCENT_HI = "#EF4444";

const CATS = [
  {
    id: "frontend",
    label: "Frontend",
    skills: [
      { name: "HTML", level: 95, icon: FaHtml5 },
      { name: "CSS", level: 92, icon: FaCss3Alt },
      { name: "JavaScript", level: 92, icon: SiJavascript },
      { name: "TypeScript", level: 88, icon: SiTypescript },
      { name: "React", level: 92, icon: FaReact },
      { name: "Next.js", level: 88, icon: SiNextdotjs },
      { name: "Redux", level: 85, icon: SiRedux },
    ],
  },
  {
    id: "styling",
    label: "UI",
    skills: [
      { name: "Material UI", level: 90, icon: SiMui },
      { name: "Tailwind", level: 88, icon: SiTailwindcss },
      { name: "styled-components", level: 88, icon: SiStyledcomponents },
      { name: "Bootstrap", level: 85, icon: FaBootstrap },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    skills: [
      { name: "Node.js", level: 90, icon: FaNodeJs },
      { name: "Express", level: 88, icon: SiExpress },
      { name: "NestJS", level: 85, icon: SiNestjs },
      { name: "PHP", level: 80, icon: SiPhp },
      { name: "Django", level: 75, icon: SiDjango },
      { name: ".NET / ASP.NET Core", level: 80, icon: SiDotnet },
    ],
  },
  {
    id: "databases",
    label: "Bases de dados",
    skills: [
      { name: "PostgreSQL", level: 88, icon: SiPostgresql },
      { name: "MongoDB", level: 82, icon: SiMongodb },
      { name: "Redis", level: 75, icon: SiRedis },
      { name: "Firebase", level: 80, icon: SiFirebase },
    ],
  },
  {
    id: "languages",
    label: "Linguagens",
    skills: [
      { name: "C", level: 80, icon: SiC },
      { name: "C++", level: 78, icon: SiCplusplus },
      { name: "C#", level: 82, icon: SiSharp },
      { name: "Python", level: 85, icon: SiPython },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    skills: [
      { name: "React Native", level: 82, icon: FaReact },
      { name: "Expo", level: 82, icon: SiExpo },
    ],
  },
  {
    id: "devops",
    label: "Cloud & Ferramentas",
    skills: [
      { name: "Git", level: 90, icon: FaGitAlt },
      { name: "GitHub", level: 90, icon: FaGithub },
      { name: "Docker", level: 78, icon: SiDocker },
      { name: "AWS", level: 75, icon: FaAws },
      { name: "Vercel", level: 85, icon: SiVercel },
      { name: "Postman", level: 88, icon: SiPostman },
      { name: "VS Code", level: 95, icon: VscVscode },
    ],
  },
];

const ALL_TILES = CATS.flatMap((c) =>
  c.skills.map((s) => ({ ...s, cat: c.id })),
);

const DIM = 0.28;

function Skills() {
  const { t } = useI18n();
  const root = useRef(null);
  const listRef = useRef(null);
  const reduce = useRef(false);
  const busy = useRef(false);
  const firstRun = useRef(true);
  const activeRef = useRef("frontend");
  const [active, setActive] = useState("frontend");

  const current = CATS.find((c) => c.id === active);

  const playRows = () => {
    if (reduce.current || !listRef.current) return;
    const rows = listRef.current.querySelectorAll(".sk-row");

    gsap.fromTo(
      rows,
      { opacity: 0, x: -24 },
      {
        opacity: 1,
        x: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power3.out",
      },
    );

    rows.forEach((row, i) => {
      const fill = row.querySelector(".sk-fill");
      const pct = row.querySelector(".sk-pct");
      const level = Number(row.dataset.level);
      const delay = 0.15 + i * 0.08;

      gsap.fromTo(
        fill,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.1, delay, ease: "power3.out" },
      );

      const o = { v: 0 };

      gsap.to(o, {
        v: level,
        duration: 1.1,
        delay,
        ease: "power3.out",
        onUpdate: () => {
          pct.textContent = Math.round(o.v) + "%";
        },
      });
    });
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        reduce.current = false;

        gsap.from(".sk-char", {
          yPercent: 110,
          rotate: 6,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.05,
          ease: "power4.out",
          scrollTrigger: { trigger: ".sk-head", start: "top 85%" },
        });

        gsap.from(".sk-sub", {
          y: 20,
          autoAlpha: 0,
          duration: 0.7,
          delay: 0.3,
          ease: "power3.out",
          scrollTrigger: { trigger: ".sk-head", start: "top 85%" },
        });

        gsap.from(".sk-tab", {
          y: 16,
          autoAlpha: 0,
          duration: 0.5,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: { trigger: ".sk-tabs", start: "top 88%" },
        });

        const rows = listRef.current.querySelectorAll(".sk-row");
        gsap.set(rows, { opacity: 0 });

        ScrollTrigger.create({
          trigger: listRef.current,
          start: "top 88%",
          once: true,
          onEnter: playRows,
        });

        gsap.from(".sk-tile-wrap", {
          y: 26,
          scale: 0.85,
          autoAlpha: 0,
          duration: 0.55,
          ease: "back.out(1.7)",
          stagger: { each: 0.035, from: "random" },
          scrollTrigger: { trigger: ".sk-grid", start: "top 88%" },
        });

        gsap.to(".sk-glow", {
          yPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".sk-glow-pulse", {
          scale: 1.15,
          opacity: 0.6,
          duration: 3.2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        reduce.current = true;
      });
    }, root);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    activeRef.current = active;
    const tiles = root.current.querySelectorAll(".sk-tile");

    gsap.to(tiles, {
      opacity: (i, el) => (el.dataset.cat === active ? 1 : DIM),
      duration: reduce.current ? 0 : 0.4,
      ease: "power2.out",
      overwrite: "auto",
    });

    if (firstRun.current) {
      firstRun.current = false;
      return;
    }

    playRows();
    busy.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const switchTab = (id) => {
    if (id === active || busy.current) return;

    busy.current = true;

    if (reduce.current) {
      setActive(id);
      busy.current = false;
      return;
    }

    gsap.to(listRef.current.querySelectorAll(".sk-row"), {
      opacity: 0,
      x: 24,
      duration: 0.25,
      stagger: 0.04,
      ease: "power2.in",
      onComplete: () => setActive(id),
    });
  };

  const tileIn = (e) => {
    const el = e.currentTarget;

    gsap.to(el, {
      y: -5,
      opacity: 1,
      borderColor: "rgba(220,38,38,0.55)",
      duration: 0.3,
      ease: "power2.out",
      overwrite: "auto",
    });

    gsap.to(el.querySelector(".sk-icon"), {
      color: ACCENT,
      scale: 1.15,
      rotate: -6,
      duration: 0.3,
    });
  };

  const tileOut = (e) => {
    const el = e.currentTarget;

    gsap.to(el, {
      y: 0,
      opacity: el.dataset.cat === activeRef.current ? 1 : DIM,
      borderColor: "rgba(255,255,255,0.1)",
      duration: 0.3,
      overwrite: "auto",
    });

    gsap.to(el.querySelector(".sk-icon"), {
      color: "#A0A5AD",
      scale: 1,
      rotate: 0,
      duration: 0.3,
    });
  };

  return (
    <section
      ref={root}
      id="skills"
      className="relative overflow-x-clip px-4 pt-8 pb-8 sm:px-5 sm:pt-10 sm:pb-10 lg:px-6"
    >
      {/* Background glow */}
      <div className="sk-glow pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[min(90vw,720px)] -translate-x-1/2 -translate-y-1/2">
        <div className="sk-glow-pulse h-full w-full rounded-full bg-[#DC2626]/[0.06] blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="sk-head">
          <h2 className="text-5xl font-bold tracking-tight text-[#F1F0EC] sm:text-6xl lg:text-7xl">
            <span className="inline-block overflow-hidden pb-1 align-bottom">
              {t("skills.title").split("").map((ch, i) => (
                <span
                  key={i}
                  className="sk-char inline-block will-change-transform"
                >
                  {ch}
                </span>
              ))}
            </span>
          </h2>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          {/* Left: tabs + bars */}
          <div>
            <div className="sk-tabs flex flex-wrap gap-2.5 p-1">
              {CATS.map((c) => {
                const on = c.id === active;

                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => switchTab(c.id)}
                    aria-pressed={on}
                    className={`sk-tab rounded-full border px-4 py-1.5 font-mono text-xs transition-[border-color,color,box-shadow,background-color] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]/60 sm:text-sm ${
                      on
                        ? "border-[#DC2626] bg-[#DC2626]/[0.08] text-[#DC2626]"
                        : "border-white/10 text-[#686D79] hover:border-[#DC2626]/40 hover:text-[#DC2626]"
                    }`}
                    style={{
                      boxShadow: on
                        ? "0 0 0 4px rgba(220,38,38,0.14)"
                        : "none",
                    }}
                  >
                    {t(`skills.cats.${c.id}`)}
                  </button>
                );
              })}
            </div>

            <div ref={listRef} className="mt-8 min-h-[21rem] space-y-5">
              {current.skills.map((s) => (
                <div
                  key={active + s.name}
                  className="sk-row"
                  data-level={s.level}
                >
                  <div className="flex items-baseline justify-between">
                    <span className="text-base text-[#F1F0EC]">
                      {s.name}
                    </span>
                    <span className="sk-pct font-mono text-xs text-[#666D78]">
                      {s.level}%
                    </span>
                  </div>

                  <div className="mt-2.5 h-[3px] w-full rounded-full bg-white/[0.08]">
                    <div
                      className="sk-fill h-full origin-left rounded-full"
                      style={{
                        width: `${s.level}%`,
                        background: `linear-gradient(90deg, ${ACCENT}, ${ACCENT_HI})`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: icon tiles */}
          <ul className="sk-grid grid grid-cols-4 content-start gap-3 sm:grid-cols-5">
            {ALL_TILES.map(({ name, icon: Icon, cat }) => (
              <li key={name} className="sk-tile-wrap">
                <div
                  className="sk-tile flex h-[5.25rem] cursor-default flex-col items-center justify-center gap-2 rounded-xl border bg-white/[0.04] px-1 backdrop-blur-xl"
                  data-cat={cat}
                  style={{ borderColor: "rgba(255,255,255,0.1)" }}
                  onMouseEnter={tileIn}
                  onMouseLeave={tileOut}
                >
                  <Icon className="sk-icon text-2xl text-[#A0A5AD]" />
                  <span className="max-w-full truncate font-mono text-[10px] text-[#686D79]">
                    {name}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <LogoLoopImport />
    </section>
  );
}

export default Skills;