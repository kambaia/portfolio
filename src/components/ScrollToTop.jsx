import { useI18n } from "../i18n/context";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ArrowUp } from "lucide-react";

gsap.registerPlugin(ScrollToPlugin);

const RADIUS = 22;
const CIRC = 2 * Math.PI * RADIUS;
const SHOW_AFTER = 400;

function ScrollToTop() {
  const { t } = useI18n();
  const btnRef = useRef(null);
  const ringRef = useRef(null);
  const arrowRef = useRef(null);

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;

      ticking = true;

      requestAnimationFrame(() => {
        const scrollY =
          window.scrollY ||
          document.documentElement.scrollTop;

        const maxScroll =
          document.documentElement.scrollHeight -
          window.innerHeight;

        const progress =
          maxScroll > 0 ? scrollY / maxScroll : 0;

        if (ringRef.current) {
          ringRef.current.style.strokeDashoffset =
            CIRC * (1 - progress);
        }

        setVisible(scrollY > SHOW_AFTER);

        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    gsap.to(btnRef.current, {
      autoAlpha: visible ? 1 : 0,
      y: visible ? 0 : 20,
      scale: visible ? 1 : 0.8,
      duration: 0.35,
      ease: "power3.out",
      overwrite: "auto",
    });
  }, [visible]);

  const goTop = () => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduce) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    gsap.to(window, {
      scrollTo: { y: 0, autoKill: true },
      duration: 0.8,
      ease: "power3.inOut",
    });

    gsap
      .timeline()
      .to(arrowRef.current, {
        y: -22,
        autoAlpha: 0,
        duration: 0.25,
        ease: "power2.in",
      })
      .set(arrowRef.current, { y: 22 })
      .to(arrowRef.current, {
        y: 0,
        autoAlpha: 1,
        duration: 0.35,
        ease: "power3.out",
      });
  };

  const hoverIn = () => {
    if (window.matchMedia("(hover: none)").matches) return;

    gsap.to(arrowRef.current, {
      y: -3,
      duration: 0.4,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      overwrite: "auto",
    });
  };

  const hoverOut = () => {
    gsap.killTweensOf(arrowRef.current);

    gsap.to(arrowRef.current, {
      y: 0,
      duration: 0.3,
      overwrite: "auto",
    });
  };

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={goTop}
      onMouseEnter={hoverIn}
      onMouseLeave={hoverOut}
      onFocus={hoverIn}
      onBlur={hoverOut}
      aria-label={t("scrollTop")}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className="fixed bottom-5 right-5 z-[9999] grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-[#151515]/80 text-[#DC2626] opacity-0 shadow-lg backdrop-blur-xl transition-colors duration-300 hover:bg-[#DC2626] hover:text-[#FFFFFF] hover:shadow-[0_8px_30px_rgba(220,38,38,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]/60 sm:bottom-8 sm:right-8"
    >
      {/* Scroll Progress Ring */}
      <svg
        className="pointer-events-none absolute inset-0 -rotate-90"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="24"
          cy="24"
          r={RADIUS}
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="2"
        />

        <circle
          ref={ringRef}
          cx="24"
          cy="24"
          r={RADIUS}
          stroke="#DC2626"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={CIRC}
          strokeDashoffset={CIRC}
        />
      </svg>

      <ArrowUp
        ref={arrowRef}
        size={18}
        strokeWidth={2.2}
      />
    </button>
  );
}

export default ScrollToTop;