import React, { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TextPressure from "./TextPressure";
import HireMe from "./HireMe";
import { useI18n } from "../i18n/context";

// Lucide icons
import { ArrowUpRight, Code2, Sparkles } from "lucide-react";

// React Icons
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

// Não recalcular quando a barra de endereço do telemóvel aparece/desaparece
ScrollTrigger.config({ ignoreMobileResize: true });

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "PHP",
  "PostgreSQL",
  "AWS",
];

// Cada letra é animada separadamente
const Chars = ({ text }) =>
  text.split("").map((c, i) => (
    <span key={i} className="hero-char inline-block will-change-transform">
      {c === " " ? "\u00A0" : c}
    </span>
  ));

function HeroSection() {
  const { t } = useI18n();
  const sectionRef = useRef(null);
  const cardRef = useRef(null);

  // HireMe modal state
  const [isHireOpen, setIsHireOpen] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 1023px)",
          desktop: "(min-width: 1024px)",
        },
        (context) => {
          const { motion, mobile, desktop } = context.conditions;

          if (!motion) return;

          /* ===== Left content entrance (ao carregar) ===== */

          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
          });

          tl.from(".hero-badge", {
            y: 20,
            autoAlpha: 0,
            duration: 0.7,
          })
            .from(
              ".hero-hello",
              {
                y: 20,
                autoAlpha: 0,
                duration: 0.6,
              },
              "-=0.4",
            )
            .from(
              ".hero-char",
              {
                yPercent: 110,
                rotate: 6,
                autoAlpha: 0,
                duration: 0.9,
                stagger: 0.04,
                ease: "power4.out",
              },
              "-=0.3",
            )
            .from(
              ".hero-pressure",
              {
                y: 30,
                autoAlpha: 0,
                duration: 0.8,
              },
              "-=0.5",
            )
            .from(
              ".hero-desc",
              {
                y: 24,
                autoAlpha: 0,
                duration: 0.7,
              },
              "-=0.5",
            )
            .from(
              ".hero-btn",
              {
                y: 24,
                autoAlpha: 0,
                duration: 0.6,
                stagger: 0.1,
              },
              "-=0.4",
            )
            .from(
              ".hero-social",
              {
                y: 16,
                autoAlpha: 0,
                duration: 0.5,
                stagger: 0.08,
              },
              "-=0.3",
            );

          /* ===== Terminal card entrance ===== */

          gsap.set(".card-main", {
            transformPerspective: 1100,
          });

          const buildCardTl = (vars = {}) =>
            gsap
              .timeline({
                defaults: { ease: "power3.out" },
                ...vars,
              })
              .from(".card-glow", {
                scale: 0.6,
                autoAlpha: 0,
                duration: 1.4,
              })
              .from(
                ".card-main",
                {
                  y: 60,
                  rotationY: -18,
                  rotationX: 8,
                  autoAlpha: 0,
                  duration: 1.1,
                  transformOrigin: "center center",
                },
                0,
              )
              .from(
                ".card-row",
                {
                  y: 18,
                  autoAlpha: 0,
                  duration: 0.55,
                  stagger: 0.08,
                },
                "-=0.5",
              )
              .from(
                ".json-line",
                {
                  x: -16,
                  autoAlpha: 0,
                  duration: 0.45,
                  stagger: 0.09,
                },
                "-=0.4",
              )
              .from(
                ".skill-chip",
                {
                  scale: 0.6,
                  autoAlpha: 0,
                  duration: 0.45,
                  stagger: 0.06,
                  ease: "back.out(1.8)",
                },
                "-=0.3",
              );

          if (desktop) {
            // Desktop: o cartão aparece ao carregar
            buildCardTl({ delay: 0.35 });
          }

          if (mobile) {
            // Telemóvel: o cartão aparece ao chegar perto com o scroll
            buildCardTl({
              scrollTrigger: {
                trigger: ".card-wrap",
                start: "top 82%",
                toggleActions: "play none none none",
                once: true,
              },
            });

            // O texto do topo sobe um pouco e desvanece com o scroll
            gsap.to(".hero-left", {
              yPercent: -8,
              autoAlpha: 0.25,
              ease: "none",
              scrollTrigger: {
                trigger: ".hero-left",
                start: "center 35%",
                end: "bottom 5%",
                scrub: 0.6,
              },
            });

            // Skill chips ko halka pop
            gsap.fromTo(
              ".card-main",
              {
                boxShadow: "0 25px 80px rgba(0,0,0,0.4)",
              },
              {
                boxShadow:
                  "0 25px 90px rgba(0,0,0,0.5), 0 0 60px rgba(220,38,38,0.10)",
                ease: "none",
                scrollTrigger: {
                  trigger: ".card-wrap",
                  start: "top 70%",
                  end: "center 40%",
                  scrub: true,
                },
              },
            );
          }

          /* ===== Glow parallax (em ambos) ===== */

          gsap.to(".card-glow", {
            yPercent: mobile ? 18 : 12,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });

          /* ===== Loops ===== */

          gsap.to(".card-glow-pulse", {
            scale: 1.15,
            opacity: 0.6,
            duration: 3.2,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });

          gsap.to(".term-cursor", {
            opacity: 0,
            duration: 0.5,
            ease: "steps(1)",
            repeat: -1,
            yoyo: true,
          });

          /* ===== Mouse effects (só em desktop/rato) ===== */

          const fine = window.matchMedia(
            "(hover: hover) and (pointer: fine)",
          ).matches;

          const cleanups = [];

          if (fine) {
            // Card 3D tilt
            const card = cardRef.current;

            const rx = gsap.quickTo(card, "rotationX", {
              duration: 0.6,
              ease: "power3.out",
            });

            const ry = gsap.quickTo(card, "rotationY", {
              duration: 0.6,
              ease: "power3.out",
            });

            gsap.set(card, {
              transformPerspective: 1100,
            });

            const onCardMove = (e) => {
              const r = card.getBoundingClientRect();

              const px = (e.clientX - r.left) / r.width - 0.5;
              const py = (e.clientY - r.top) / r.height - 0.5;

              ry(px * 10);
              rx(-py * 10);
            };

            const onCardLeave = () => {
              rx(0);
              ry(0);
            };

            card.addEventListener("mousemove", onCardMove);
            card.addEventListener("mouseleave", onCardLeave);

            cleanups.push(() => {
              card.removeEventListener("mousemove", onCardMove);
              card.removeEventListener("mouseleave", onCardLeave);
            });

            // Magnetic buttons + icons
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
    <>
      <section
        ref={sectionRef}
        id="home"
        className="relative flex min-h-screen items-center overflow-x-clip px-4 pb-16 pt-32 sm:px-5 lg:px-6"
      >
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-10">
          {/* LEFT CONTENT */}
          <div className="hero-left relative z-10">
            {/* Availability */}
            <div className="hero-badge mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#DC2626]/20 bg-[#DC2626]/[0.06] px-4 py-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
              </span>

              <span className="text-xs font-medium tracking-wide text-[#DC2626]">
                {t("hero.badge")}
              </span>
            </div>

            {/* Heading */}
            <p className="hero-hello mb-2 text-lg font-medium text-[#A0A5AD] sm:text-xl">
              {t("hero.hello")}
            </p>

            <h1 className="text-5xl font-bold tracking-tight text-[#F1F0EC] sm:text-6xl lg:text-7xl">
              <span className="inline-block overflow-hidden pb-1 align-bottom text-[#DC2626]">
                <Chars text="Alberto" />
              </span>{" "}
              <span className="inline-block overflow-hidden pb-1 align-bottom">
                <Chars text="Kambaia" />
              </span>
            </h1>

            {/* Text Pressure */}
            <div className="hero-pressure relative mt-3 h-[100px] w-full max-w-[550px] sm:h-[125px]">
              <TextPressure
                text="Full Stack Dev"
                flex
                textColor="#FFFFFF"
                alpha={false}
                stroke={false}
                width
                weight
                italic
                radius={0.5}
                smoothing={0.2}
                idle="wave"
                idleSpeed={1}
                clickRipple
                strokeColor="#DC2626"
                strokeWidth={3}
                minFontSize={36}
                scale={false}
              />
            </div>

            {/* Description */}
            <p className="hero-desc mt-5 max-w-xl text-sm leading-7 text-[#A0A5AD] sm:text-base sm:leading-8">
              {t("hero.descPre")}{" "}
              <span className="font-medium text-[#DC2626]">
                {t("hero.descHighlight")}
              </span>{" "}
              {t("hero.descPost")}
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="hero-btn">
                <a
                  data-magnetic
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#DC2626] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-[background-color,box-shadow] duration-300 hover:bg-[#EF4444] hover:shadow-[0_8px_30px_rgba(220,38,38,0.3)]"
                >
                  {t("hero.viewProjects")}

                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>
              </div>

              {/* LET'S TALK BUTTON */}
              <div className="hero-btn">
                <button
                  data-magnetic
                  type="button"
                  onClick={() => setIsHireOpen(true)}
                  aria-label={t("hero.talkAria")}
                  className=" cursor-pointer inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-medium text-[#E5E5E5] transition-colors duration-300 hover:border-[#DC2626]/40 hover:text-[#DC2626]"
                >
                  {t("hero.talk")}
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-9 flex items-center gap-5">
              <span className="hero-social text-xs tracking-widest text-[#666D79]">
                {t("hero.findMe")}
              </span>

              <div className="hero-social">
                <a
                  data-magnetic
                  href="https://github.com/kambaia?tab=repositories"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="block text-[#9299A3] transition-colors duration-300 hover:text-[#DC2626]"
                >
                  <FaGithub size={20} />
                </a>
              </div>

              <div className="hero-social">
                <a
                  data-magnetic
                  href="https://www.linkedin.com/in/kambaia-alberto-756a62144/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="block text-[#9299A3] transition-colors duration-300 hover:text-[#DC2626]"
                >
                  <FaLinkedinIn size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT TERMINAL CARD */}
          <div className="card-wrap relative mx-auto w-full max-w-[510px]">
            {/* Background Glow */}
            <div className="card-glow absolute -inset-10">
              <div className="card-glow-pulse h-full w-full rounded-full bg-[#DC2626]/[0.07] blur-[90px]" />
            </div>

            {/* Card (tilt wrapper) */}
            <div ref={cardRef} className="relative">
              <div className="card-main relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] shadow-[0_25px_80px_rgba(0,0,0,0.2)] backdrop-blur-xl">
                {/* Terminal Header */}
                <div className="card-row flex items-center justify-between border-b border-white/[0.08] px-5 py-4 sm:px-7">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-[#EF5350]" />
                    <span className="h-3 w-3 rounded-full bg-[#E0A526]" />
                    <span className="h-3 w-3 rounded-full bg-[#29B765]" />
                  </div>

                  <span className="hidden font-mono text-xs text-[#686D79] sm:block">
                    kambaiaalberto@gmail.com
                  </span>

                  <Code2 size={17} className="text-[#DC2626] sm:hidden" />
                </div>

                {/* Profile Header */}
                <div className="card-row flex items-center gap-5 border-b border-white/[0.08] px-5 py-7 sm:px-7 sm:py-8">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border border-[#DC2626]/50 shadow-[0_0_30px_rgba(220,38,38,0.12)]">
                    <img
                      src="/profile.png"
                      alt="Alberto Kambaia"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-[#F1F0EC]">
                      Alberto Kambaia
                    </h2>

                    <p className="mt-1 text-sm text-[#747B87]">
                      {t("hero.role")}
                    </p>

                    <div className="mt-3 flex items-center gap-2 text-xs font-medium text-[#DC2626]">
                      <Sparkles size={14} />
                      {t("hero.tagline")}
                    </div>
                  </div>
                </div>

                {/* Terminal Content */}
                <div className="px-5 py-7 font-mono text-xs leading-7 sm:px-7 sm:text-sm">
                  <p className="json-line mb-3 text-[#666D79]">
                    $ cat about.json
                    <span className="term-cursor ml-1 inline-block h-[1em] w-[7px] translate-y-[2px] bg-[#DC2626]" />
                  </p>

                  <p className="json-line text-[#A0A5AD]">{"{"}</p>

                  <div className="pl-5">
                    <p className="json-line">
                      <span className="text-sky-300">"role"</span>
                      <span className="text-[#A0A5AD]">: </span>
                      <span className="text-[#DC2626]">
                        "{t("hero.role")}"
                      </span>
                      <span className="text-[#A0A5AD]">,</span>
                    </p>

                    <p className="json-line">
                      <span className="text-sky-300">"frontend"</span>
                      <span className="text-[#A0A5AD]">: </span>
                      <span className="text-green-300">"React / Next.js"</span>
                      <span className="text-[#A0A5AD]">,</span>
                    </p>

                    <p className="json-line">
                      <span className="text-sky-300">"backend"</span>
                      <span className="text-[#A0A5AD]">: </span>
                      <span className="text-green-300">
                        "Node.js, PHP, Django"
                      </span>
                      <span className="text-[#A0A5AD]">,</span>
                    </p>

                    <p className="json-line">
                      <span className="text-sky-300">"database"</span>
                      <span className="text-[#A0A5AD]">: </span>
                      <span className="text-green-300">"PostgreSQL, MongoDB"</span>
                      <span className="text-[#A0A5AD]">,</span>
                    </p>

                    <p className="json-line">
                      <span className="text-sky-300">"{t("hero.jsonEducationKey")}"</span>
                      <span className="text-[#A0A5AD]">: </span>
                      <span className="text-green-300">"{t("hero.jsonEducation")}"</span>
                    </p>
                  </div>

                  <p className="json-line text-[#A0A5AD]">{"}"}</p>
                </div>

                {/* Skills */}
                <div className="card-row border-t border-white/[0.08] bg-black/20 px-5 py-5 sm:px-7">
                  <p className="mb-4 font-mono text-xs text-[#686D79]">
                   </p>

                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className="skill-chip rounded-full border border-[#DC2626]/20 bg-[#DC2626]/[0.06] px-3 py-1.5 text-[11px] text-[#DC2626] transition-colors duration-300 hover:border-[#DC2626]/50 hover:bg-[#DC2626]/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HIRE ME MODAL */}
      <HireMe
        isOpen={isHireOpen}
        onClose={() => setIsHireOpen(false)}
      />
    </>
  );
}

export default HeroSection;