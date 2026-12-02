import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useI18n } from "../i18n/context";

// Lucide icons
import {
  ArrowUpRight,
  Code2,
  Cloud,
  Brain,
  Wrench,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });



const stack = [
  { key: "frontend", tech: "React, Next.js, TypeScript, MUI", icon: Code2 },
  { key: "backend", tech: "Node.js, Express, PHP, Django", icon: Cloud },
  { key: "databases", tech: "PostgreSQL, MongoDB, SQL Server", icon: Brain },
  { key: "cloud", tech: "AWS, Firebase, C# .NET", icon: Wrench },
];

// Cada letra é animada separadamente
const Chars = ({ text }) =>
  text.split("").map((c, i) => (
    <span key={i} className="about-char inline-block will-change-transform">
      {c === " " ? "\u00A0" : c}
    </span>
  ));

function About() {
  const { t } = useI18n();
  const interests = t("about.interests");
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 1023px)",
        },
        (context) => {
          const { motion, mobile } = context.conditions;
          if (!motion) return;

          /* ===== Helper: har element apne scroll trigger se aayega ===== */
          const reveal = (selector, from, opts = {}) => {
            gsap.utils.toArray(selector).forEach((el, i) => {
              gsap.from(el, {
                ...from,
                autoAlpha: 0,
                duration: opts.duration ?? 0.9,
                ease: opts.ease ?? "power3.out",
                delay: opts.cols ? (i % opts.cols) * 0.15 : 0,
                scrollTrigger: {
                  trigger: el,
                  start: "top 88%",
                  toggleActions: "play none none reverse",
                },
              });
            });
          };

          /* ===== LEFT content ===== */
          gsap.from(".about-line", {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".about-line",
              start: "top 92%",
              toggleActions: "play none none reverse",
            },
          });

          gsap.from(".about-char", {
            yPercent: 110,
            rotate: 6,
            autoAlpha: 0,
            duration: 0.9,
            stagger: 0.04,
            ease: "power4.out",
            scrollTrigger: {
              trigger: ".about-title",
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          });

          reveal(".about-text", { y: 30 }, { duration: 0.8 });
          reveal(".about-btn", { y: 24 }, { duration: 0.6, cols: 2 });

          /* ===== RIGHT: Interests card ===== */
          gsap.set(".tilt-card", { transformPerspective: 1100 });

          reveal(
            ".interests-wrap",
            { y: 60, rotationY: mobile ? 0 : -14, rotationX: 8 },
            { duration: 1.1 },
          );

          gsap.from(".interest-item", {
            x: -16,
            autoAlpha: 0,
            duration: 0.45,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".interests-wrap",
              start: "top 78%",
              toggleActions: "play none none reverse",
            },
          });

          /* ===== RIGHT: Skill cards (cada cartão anima com o scroll) ===== */
          reveal(
            ".stack-wrap",
            { y: 70, scale: 0.92, rotationX: 10 },
            { duration: 1, cols: 2 },
          );

          /* ===== Glow parallax ===== */
          gsap.to(".about-glow", {
            yPercent: mobile ? 14 : 22,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });

          gsap.to(".about-glow-pulse", {
            scale: 1.15,
            opacity: 0.6,
            duration: 3.2,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });

          /* ===== Mouse effects (só em desktop/rato) ===== */
          const fine = window.matchMedia(
            "(hover: hover) and (pointer: fine)",
          ).matches;
          const cleanups = [];

          if (fine) {
            // 3D tilt + icon spin
            gsap.utils.toArray(".tilt-card").forEach((card) => {
              const strength = Number(card.dataset.tilt || 8);
              const icon = card.querySelector(".stack-icon");

              const rx = gsap.quickTo(card, "rotationX", {
                duration: 0.6,
                ease: "power3.out",
              });
              const ry = gsap.quickTo(card, "rotationY", {
                duration: 0.6,
                ease: "power3.out",
              });
              const yTo = gsap.quickTo(card, "y", {
                duration: 0.5,
                ease: "power3.out",
              });

              const move = (e) => {
                const r = card.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width - 0.5;
                const py = (e.clientY - r.top) / r.height - 0.5;
                ry(px * strength);
                rx(-py * strength);
              };
              const enter = () => {
                yTo(-6);
                if (icon)
                  gsap.to(icon, {
                    rotate: 360,
                    scale: 1.2,
                    duration: 0.6,
                    ease: "back.out(2)",
                    overwrite: "auto",
                  });
              };
              const leave = () => {
                rx(0);
                ry(0);
                yTo(0);
                if (icon)
                  gsap.to(icon, {
                    rotate: 0,
                    scale: 1,
                    duration: 0.4,
                    ease: "power3.out",
                    overwrite: "auto",
                  });
              };

              card.addEventListener("mousemove", move);
              card.addEventListener("mouseenter", enter);
              card.addEventListener("mouseleave", leave);
              cleanups.push(() => {
                card.removeEventListener("mousemove", move);
                card.removeEventListener("mouseenter", enter);
                card.removeEventListener("mouseleave", leave);
              });
            });

            // Magnetic buttons
            gsap.utils.toArray("[data-magnetic]").forEach((el) => {
              const xTo = gsap.quickTo(el, "x", {
                duration: 0.5,
                ease: "power3.out",
              });
              const yTo = gsap.quickTo(el, "y", {
                duration: 0.5,
                ease: "power3.out",
              });

              const move = (e) => {
                const r = el.getBoundingClientRect();
                xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
                yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
              };
              const leave = () => {
                xTo(0);
                yTo(0);
              };
              el.addEventListener("mousemove", move);
              el.addEventListener("mouseleave", leave);
              cleanups.push(() => {
                el.removeEventListener("mousemove", move);
                el.removeEventListener("mouseleave", leave);
              });
            });
          }

          return () => cleanups.forEach((fn) => fn());
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
     className="relative flex min-h-screen items-center overflow-x-clip px-4 py-12 sm:px-5 lg:px-6"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-10">
        {/* LEFT CONTENT */}
        <div className="relative z-10">
          <div className="about-line mb-6 h-[3px] w-10 bg-[#DC2626]" />

          <h2 className="about-title text-5xl font-bold tracking-tight text-[#F1F0EC] sm:text-6xl lg:text-7xl">
            <span className="inline-block overflow-hidden pb-1 align-bottom">
              <Chars key={t("about.title1")} text={t("about.title1")} />
            </span>{" "}
            <span className="inline-block overflow-hidden pb-1 align-bottom text-[#DC2626]">
              <Chars key={t("about.title2")} text={t("about.title2")} />
            </span>
          </h2>

          <p className="about-text mt-7 max-w-xl text-sm leading-7 text-[#A0A5AD] sm:text-base sm:leading-8">
            {t("about.p1pre")}{" "}
            <span className="font-medium text-[#DC2626]">{t("about.p1hl")}</span>{" "}
            {t("about.p1post")}
          </p>

          <p className="about-text mt-5 max-w-xl text-sm leading-7 text-[#A0A5AD] sm:text-base sm:leading-8">
            {t("about.p2pre")}{" "}
            <span className="font-medium text-[#DC2626]">{t("about.p2hl")}</span>{" "}
            {t("about.p2post")}
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="about-btn">
              <a
                data-magnetic
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#DC2626] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-[background-color,box-shadow] duration-300 hover:bg-[#EF4444] hover:shadow-[0_8px_30px_rgba(220,38,38,0.3)]"
              >
                {t("about.myProjects")}
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </div>

            <div className="about-btn">
              <a
                data-magnetic
                href="https://github.com/kambaia"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-medium text-[#E5E5E5] transition-colors duration-300 hover:border-[#DC2626]/40 hover:text-[#DC2626]"
              >
                {t("about.viewGithub")}
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative mx-auto w-full max-w-[560px]">
          {/* Background Glow */}
          <div className="about-glow pointer-events-none absolute -inset-10">
            <div className="about-glow-pulse h-full w-full rounded-full bg-[#DC2626]/[0.07] blur-[90px]" />
          </div>

          <div className="relative flex flex-col gap-5">
            {/* Interests */}
            <div className="interests-wrap">
              <div
                data-tilt="6"
                className="tilt-card rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_25px_80px_rgba(0,0,0,0.2)] backdrop-blur-xl transition-colors duration-300 hover:border-[#DC2626]/30 sm:p-8"
              >
                <h3 className="mb-5 text-xs font-bold tracking-widest text-[#DC2626]">
                  {t("about.interestsTitle")}
                </h3>

                <ul className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                  {interests.map((item) => (
                    <li
                      key={item}
                      className="interest-item group flex cursor-default items-center gap-3"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626] transition-all duration-300 group-hover:scale-125 group-hover:shadow-[0_0_10px_#DC2626]" />

                      <span className="relative text-[#A0A5AD] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#DC2626] group-hover:[text-shadow:0_0_12px_rgba(220,38,38,0.35)]">
                        {item}

                        <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-[#DC2626] transition-all duration-300 group-hover:w-full" />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Stack cards */}
            <div className="grid gap-5 sm:grid-cols-2">
              {stack.map(({ key: stackKey, tech, icon: Icon }) => (
                <div key={stackKey} className="stack-wrap">
                  <div
                    data-tilt="12"
                    className="tilt-card h-full cursor-pointer rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_25px_80px_rgba(0,0,0,0.2)] backdrop-blur-xl transition-[border-color,box-shadow] duration-300 hover:border-[#DC2626]/40 hover:shadow-[0_0_40px_rgba(220,38,38,0.10)]"
                  >
                    <Icon
                      size={24}
                      className="stack-icon mb-4 text-[#DC2626]"
                    />
                    <h4 className="text-base font-semibold text-[#F1F0EC]">
                      {t(`about.stack.${stackKey}`)}
                    </h4>
                    <p className="mt-1 font-mono text-xs text-[#666D78]">
                      {tech}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
