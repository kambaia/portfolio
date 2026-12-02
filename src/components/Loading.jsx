import { useI18n } from "../i18n/context";
import React from "react";

const Loading = () => {
  const { t } = useI18n();
  return (
    <div className="fixed inset-0 z-[99999] flex min-h-screen items-center justify-center overflow-hidden bg-[#0D1014]">

      {/* Background Glow */}
      <div className="absolute h-64 w-64 rounded-full bg-[#DC2626]/[0.06] blur-[100px]" />

      {/* Loader Content */}
      <div className="relative flex flex-col items-center">

        {/* Logo */}
        <div className="relative mb-8 flex h-20 w-20 items-center justify-center">

          {/* Outer Ring */}
          <div className="absolute inset-0 animate-spin rounded-full border border-white/10 border-t-[#DC2626] duration-1000" />

          {/* Inner Ring */}
          <div className="absolute inset-2 animate-[spin_3s_linear_infinite_reverse] rounded-full border border-[#DC2626]/20 border-b-[#DC2626]" />

          {/* Initials */}
          <span className="text-2xl font-bold tracking-wider text-[#DC2626]">
            AK
          </span>

        </div>

        {/* Name */}
        <h1 className="text-lg font-semibold tracking-[0.25em] text-white">
          ALBERTO KAMBAIA
        </h1>

        {/* Loading Text */}
        <p className="mt-2 text-[10px] tracking-[0.4em] text-white/40">
          {t("loading.init")}
        </p>

        {/* Progress Bar */}
        <div className="mt-8 h-[2px] w-40 overflow-hidden rounded-full bg-white/10">

          <div className="h-full w-full origin-left animate-[loading_1.5s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-[#DC2626] to-transparent" />

        </div>

      </div>

      {/* Animation */}
      <style>{`
        @keyframes loading {
          0% {
            transform: translateX(-100%);
          }
          50% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
          }
        }
      `}</style>

    </div>
  );
};

export default Loading;