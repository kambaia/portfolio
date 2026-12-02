 
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ArrowUpRight, Code2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import HireMe from "./HireMe";
import LanguageSwitcher from "./LanguageSwitcher";
import { useI18n } from "../i18n/context";

gsap.registerPlugin(ScrollToPlugin);

const navLinks = [
  { key: "about", href: "#about" },
  { key: "skills", href: "#skills" },
  { key: "projects", href: "#projects" },
  { key: "contact", href: "#contact" },
];

const GITHUB_URL = "https://github.com/kambaia";
const NAV_OFFSET = 80;

const Nav = () => {
  const { t } = useI18n();
  const headerRef = useRef(null);
  const navRef = useRef(null);
  const progressRef = useRef(null);
  const indicatorRef = useRef(null);
  const iconRef = useRef(null);
  const menuRef = useRef(null);
  const bar1 = useRef(null);
  const bar2 = useRef(null);
  const bar3 = useRef(null);

  const linkEls = useRef({});
  const menuTl = useRef(null);
  const isOpenRef = useRef(false);
  const hiddenRef = useRef(false);
  const activeRef = useRef("");

  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("");
  const [isHireOpen, setIsHireOpen] = useState(false);

  /* ---------- Helpers ---------- */

  const moveIndicator = (el, instant = false) => {
    const ind = indicatorRef.current;
    if (!ind) return;

    if (!el) {
      gsap.to(ind, {
        autoAlpha: 0,
        duration: 0.25,
        overwrite: "auto",
      });
      return;
    }

    const wasHidden = gsap.getProperty(ind, "autoAlpha") < 0.05;

    if (wasHidden) {
      gsap.set(ind, {
        x: el.offsetLeft,
        width: el.offsetWidth,
      });
    }

    gsap.to(ind, {
      x: el.offsetLeft,
      width: el.offsetWidth,
      autoAlpha: 1,
      duration: instant ? 0 : 0.45,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const showNav = () => {
    hiddenRef.current = false;

    gsap.to(headerRef.current, {
      yPercent: 0,
      duration: 0.5,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const hideNav = () => {
    hiddenRef.current = true;

    gsap.to(headerRef.current, {
      yPercent: -130,
      duration: 0.5,
      ease: "power3.inOut",
      overwrite: "auto",
    });
  };

  const goTo = (e, href) => {
    e.preventDefault();
    setIsOpen(false);

    const el = document.querySelector(href);

    if (!el && href !== "#home") return;

    gsap.to(window, {
      duration: 1.1,
      ease: "power3.inOut",
      scrollTo: {
        y: el || 0,
        offsetY: NAV_OFFSET,
        autoKill: true,
      },
    });
  };

  const spinLogo = () => {
    gsap.fromTo(
      iconRef.current,
      { rotate: 0 },
      {
        rotate: 360,
        duration: 0.8,
        ease: "back.out(1.7)",
      }
    );
  };

  /* ---------- Setup: intro + menu timeline ---------- */

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set([bar1.current, bar2.current, bar3.current], {
        xPercent: -50,
        yPercent: -50,
      });

      gsap.set(bar1.current, { y: -6 });
      gsap.set(bar3.current, { y: 6 });

      gsap.set(indicatorRef.current, { autoAlpha: 0 });

      gsap.set(progressRef.current, {
        scaleX: 0,
        transformOrigin: "left center",
      });

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(navRef.current, {
          y: -40,
          autoAlpha: 0,
          duration: 0.9,
        })
        .from(
          ".nav-item",
          {
            y: -16,
            autoAlpha: 0,
            duration: 0.7,
            stagger: 0.07,
          },
          "-=0.5"
        );

      menuTl.current = gsap
        .timeline({
          paused: true,
          defaults: { ease: "power3.out" },
        })
        .fromTo(
          menuRef.current,
          { height: 0, autoAlpha: 0 },
          { height: "auto", autoAlpha: 1, duration: 0.45 }
        )
        .fromTo(
          ".menu-item",
          { y: 14, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.4,
            stagger: 0.06,
          },
          "-=0.2"
        );
    }, headerRef);

    return () => ctx.revert();
  }, []);

  /* ---------- Menu open/close + hamburger animation ---------- */

  useEffect(() => {
    isOpenRef.current = isOpen;

    const tl = menuTl.current;

    if (tl) {
      if (isOpen) tl.timeScale(1).play();
      else tl.timeScale(1.4).reverse();
    }

    const d = 0.35;

    gsap.to(bar1.current, {
      y: isOpen ? 0 : -6,
      rotate: isOpen ? 45 : 0,
      duration: d,
      ease: "power3.inOut",
    });

    gsap.to(bar2.current, {
      autoAlpha: isOpen ? 0 : 1,
      scaleX: isOpen ? 0 : 1,
      duration: 0.25,
    });

    gsap.to(bar3.current, {
      y: isOpen ? 0 : 6,
      rotate: isOpen ? -45 : 0,
      duration: d,
      ease: "power3.inOut",
    });

    if (isOpen) showNav();
  }, [isOpen]);

  /* ---------- Scroll: hide/show navbar + progress ---------- */

  useEffect(() => {
    const setProgress = gsap.quickTo(progressRef.current, "scaleX", {
      duration: 0.3,
      ease: "power2.out",
    });

    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;

      const max =
        document.documentElement.scrollHeight - window.innerHeight;

      setProgress(
        max > 0 ? Math.min(1, Math.max(0, y / max)) : 0
      );

      if (isOpenRef.current) {
        lastY = y;
        return;
      }

      if (Math.abs(y - lastY) < 6) return;

      const goingDown = y > lastY;

      if (goingDown && y > 120 && !hiddenRef.current) {
        hideNav();
      } else if ((!goingDown || y <= 120) && hiddenRef.current) {
        showNav();
      }

      lastY = y;
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---------- Active section tracking ---------- */

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter(Boolean);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            setActive(en.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((s) => io.observe(s));

    const onTop = () => {
      if (window.scrollY < 80) setActive("");
    };

    window.addEventListener("scroll", onTop, {
      passive: true,
    });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, []);

  /* ---------- Pill indicator ---------- */

  useEffect(() => {
    activeRef.current = active;
    moveIndicator(linkEls.current[active]);
  }, [active]);

  /* ---------- Resize ---------- */

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);

      moveIndicator(linkEls.current[activeRef.current], true);
    };

    window.addEventListener("resize", onResize);

    return () => window.removeEventListener("resize", onResize);
  }, []);

  /* ---------- Magnetic buttons ---------- */

  useEffect(() => {
    if (
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }

    const els = gsap.utils.toArray(
      "[data-magnetic]",
      headerRef.current
    );

    const cleanups = els.map((el) => {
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

      return () => {
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", leave);
      };
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  /* ---------- Open Hire Me Modal ---------- */

  const openHireModal = () => {
    setIsOpen(false);
    setIsHireOpen(true);
    showNav();
  };

  /* ---------- JSX ---------- */

  return (
    <>
      {/* Scroll Progress */}
      <div
        ref={progressRef}
        className="pointer-events-none fixed left-0 top-0 z-[60] h-[2px] w-full bg-[#DC2626]"
      />

      <header
        ref={headerRef}
        className="fixed left-0 top-0 z-50 w-full px-4 pt-5 sm:px-6"
      >
        {/* Navbar */}
        <nav
          ref={navRef}
          className={`relative mx-auto flex w-full max-w-4xl items-center justify-between gap-6 rounded-full border px-4 py-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-md transition-colors duration-500 sm:px-6 md:justify-between md:px-8 ${
            isOpen
              ? "border-white/[0.14] bg-white/[0.06]"
              : "border-white/[0.08] bg-white/[0.03]"
          }`}
        >
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => goTo(e, "#home")}
            onMouseEnter={spinLogo}
            className="nav-item group relative z-10 flex shrink-0 items-center gap-2.5"
          >
            <div
              ref={iconRef}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DC2626]/30 bg-[#DC2626]/10 text-[#DC2626] transition-colors duration-300 group-hover:border-[#DC2626]/60 group-hover:bg-[#DC2626]/20"
            >
              <Code2 size={19} strokeWidth={1.8} />
            </div>

            <span className="text-xl font-semibold tracking-tight text-[#F1F0EC]">
              Kambaia<span className="text-[#DC2626]">.</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div
            className="relative hidden items-center gap-1 md:flex"
            onMouseLeave={() =>
              moveIndicator(linkEls.current[activeRef.current])
            }
          >
            <span
              ref={indicatorRef}
              className="pointer-events-none absolute left-0 top-0 h-full rounded-full border border-[#DC2626]/25 bg-[#DC2626]/10 shadow-[0_0_18px_rgba(220,38,38,0.12)]"
            />

            {navLinks.map((link) => {
              const id = link.href.slice(1);
              const isActive = active === id;

              return (
                <a
                  key={link.key}
                  ref={(el) => (linkEls.current[id] = el)}
                  href={link.href}
                  onClick={(e) => goTo(e, link.href)}
                  onMouseEnter={(e) =>
                    moveIndicator(e.currentTarget)
                  }
                  className="nav-item group relative z-10 whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium tracking-wide"
                >
                  <span className="relative block h-[1.3em] overflow-hidden leading-[1.3]">
                    <span
                      className={`block transition-transform duration-300 ease-out group-hover:-translate-y-full ${
                        isActive ? "text-white" : "text-[#A0A5AD]"
                      }`}
                    >
                      {t(`nav.${link.key}`)}
                    </span>

                    <span className="absolute left-0 top-full block text-[#DC2626] transition-transform duration-300 ease-out group-hover:-translate-y-full">
                      {t(`nav.${link.key}`)}
                    </span>
                  </span>
                </a>
              );
            })}
          </div>

          {/* Desktop Actions */}
          <div className="relative z-10 hidden shrink-0 items-center gap-3 md:flex">
            <LanguageSwitcher className="nav-item" />
            <a
              data-magnetic
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="nav-item flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#B7BDC5] transition-colors duration-300 hover:border-[#DC2626]/40 hover:bg-[#DC2626]/10 hover:text-[#DC2626]"
            >
              <FaGithub size={18} />
            </a>

            {/* Desktop Hire Me */}
            <button
              data-magnetic
              type="button"
              onClick={openHireModal}
              className=" cursor-pointer nav-item group flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#DC2626] px-5 py-2.5 text-[13px] font-semibold text-[#FFFFFF] transition-[background-color,box-shadow] duration-300 hover:bg-[#EF4444] hover:shadow-[0_5px_25px_rgba(220,38,38,0.25)]"
            >
              {t("nav.hire")}

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? t("nav.closeMenu") : t("nav.openMenu")}
            aria-expanded={isOpen}
            className="nav-item relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#E5E5E5] transition-colors hover:border-[#DC2626]/40 hover:text-[#DC2626] md:hidden"
          >
            <span
              ref={bar1}
              className="absolute left-1/2 top-1/2 h-[2px] w-5 rounded bg-current"
            />

            <span
              ref={bar2}
              className="absolute left-1/2 top-1/2 h-[2px] w-5 rounded bg-current"
            />

            <span
              ref={bar3}
              className="absolute left-1/2 top-1/2 h-[2px] w-5 rounded bg-current"
            />
          </button>
        </nav>

        {/* Mobile Menu */}
        <div
          ref={menuRef}
          className="invisible mx-auto mt-2 h-0 max-w-4xl overflow-hidden rounded-2xl border border-white/[0.12] bg-white/[0.04] shadow-[0_12px_40px_rgba(0,0,0,0.2)] backdrop-blur-2xl md:hidden"
          aria-hidden={!isOpen}
        >
          <div className="flex flex-col gap-1 p-4">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                onClick={(e) => goTo(e, link.href)}
                className="menu-item group flex items-center justify-between rounded-full px-4 py-3 text-sm text-[#C3C8CF] transition-colors duration-300 hover:bg-[#DC2626]/10 hover:text-[#DC2626] active:bg-[#DC2626]/10 active:text-[#DC2626]"
              >
                {t(`nav.${link.key}`)}

                <ArrowUpRight
                  size={15}
                  className="-translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                />
              </a>
            ))}

            <div className="menu-item my-2 border-t border-white/[0.08]" />

            <LanguageSwitcher className="menu-item mb-3" showLabels />

            <div className="menu-item flex gap-3">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 py-3 text-sm text-[#D5D9DE] transition-colors hover:border-[#DC2626]/40 hover:text-[#DC2626]"
              >
                <FaGithub size={17} />
                GitHub
              </a>

              {/* Mobile Hire Me */}
              <button
                type="button"
                onClick={openHireModal}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#DC2626] py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#EF4444]"
              >
                {t("nav.hire")}
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hire Me Modal */}
      <HireMe
        isOpen={isHireOpen}
        onClose={() => setIsHireOpen(false)}
      />
    </>
  );
};

export default Nav;
 