import React from "react";
import LogoLoop from "./LogoLoop";
import { useI18n } from "../i18n/context";

// Ícones FontAwesome para HTML5 e CSS3 (não existem no conjunto Si mais recente)
import { FaHtml5, FaCss3Alt } from "react-icons/fa";

import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiJavascript,
  SiGit,
  SiGithub,
  SiC,
  SiCplusplus,
  SiPython,
} from "react-icons/si";

const techLogos = [
  {
    node: <SiReact />,
    title: "React",
    href: "https://react.dev",
    hoverColor: "#61DAFB",
  },
  {
    node: <SiNextdotjs />,
    title: "Next.js",
    href: "https://nextjs.org",
    hoverColor: "#FFFFFF",
  },
  {
    node: <SiTypescript />,
    title: "TypeScript",
    href: "https://www.typescriptlang.org",
    hoverColor: "#3178C6",
  },
  {
    node: <SiTailwindcss />,
    title: "Tailwind CSS",
    href: "https://tailwindcss.com",
    hoverColor: "#38BDF8",
  },
  {
    node: <SiNodedotjs />,
    title: "Node.js",
    href: "https://nodejs.org",
    hoverColor: "#68A063",
  },
  {
    node: <SiExpress />,
    title: "Express.js",
    href: "https://expressjs.com",
    hoverColor: "#FFFFFF",
  },
  {
    node: <SiMongodb />,
    title: "MongoDB",
    href: "https://www.mongodb.com",
    hoverColor: "#47A248",
  },
  {
    node: <SiJavascript />,
    title: "JavaScript",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    hoverColor: "#F7DF1E",
  },
  {
    node: <SiPython />,
    title: "Python",
    href: "https://www.python.org",
    hoverColor: "#3776AB",
  },
  {
    node: <SiC />,
    title: "C",
    href: "https://en.cppreference.com/w/c",
    hoverColor: "#A8B9CC",
  },
  {
    node: <SiCplusplus />,
    title: "C++",
    href: "https://isocpp.org",
    hoverColor: "#00599C",
  },
  {
    node: <FaHtml5 />,
    title: "HTML5",
    href: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    hoverColor: "#E34F26",
  },
  {
    node: <FaCss3Alt />,
    title: "CSS3",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS",
    hoverColor: "#1572B6",
  },
  {
    node: <SiGit />,
    title: "Git",
    href: "https://git-scm.com",
    hoverColor: "#F05032",
  },
  {
    node: <SiGithub />,
    title: "GitHub",
    href: "https://github.com",
    hoverColor: "#FFFFFF",
  },
];

function LogoLoopImport() {
  const { t } = useI18n();
  return (
   <section className="relative w-full overflow-hidden pt-16 pb-4 sm:pt-20 sm:pb-6 lg:pt-24 lg:pb-6">
      {/* Section Heading */}
      <div className="mx-auto mb-10 max-w-5xl px-5 text-center sm:mb-14">
        <span className="text-xs font-semibold uppercase tracking-[4px] text-[#DC2626]">
          {t("skills.techStack")}
        </span>

        
         
      </div>

      {/* Technology Logo Loop */}
      <div className="relative mx-auto w-full text-white max-w-7xl px-4 sm:px-8">
        <LogoLoop
          logos={techLogos}
          speed={65}
          direction="left"
          logoHeight={42}
          gap={55}
          hoverSpeed={0}
           scaleOnHover
          ariaLabel={t("skills.techStackAria")}
        />
      </div>

      {/* Bottom Text */}
       
    </section>
  );
}

export default LogoLoopImport;