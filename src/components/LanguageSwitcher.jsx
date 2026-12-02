import { useId } from "react";
import { useI18n } from "../i18n/context";

function FlagAO() {
  return (
    <svg viewBox="0 0 30 20" className="h-full w-full" aria-hidden="true">
      <rect width="30" height="10" fill="#CC092F" />
      <rect y="10" width="30" height="10" fill="#000" />
      <path
        d="M11.2 12.6a4.6 4.6 0 1 0 1.6-6.4"
        fill="none"
        stroke="#FFCB00"
        strokeWidth="1.3"
      />
      <path d="M10.6 14.2l7-5.6" stroke="#FFCB00" strokeWidth="1.2" />
      <path
        d="M14 6.6l.55 1.25 1.35.1-1.03.88.33 1.32L14 9.43l-1.2.72.33-1.32-1.03-.88 1.35-.1z"
        fill="#FFCB00"
      />
    </svg>
  );
}

function FlagGB() {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 60 30" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <clipPath id={`gb-s-${id}`}>
        <path d="M0,0 v30 h60 v-30 z" />
      </clipPath>
      <clipPath id={`gb-t-${id}`}>
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <g clipPath={`url(#gb-s-${id})`}>
        <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
        <path
          d="M0,0 L60,30 M60,0 L0,30"
          clipPath={`url(#gb-t-${id})`}
          stroke="#C8102E"
          strokeWidth="4"
        />
        <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}

function FlagRU() {
  return (
    <svg viewBox="0 0 30 20" className="h-full w-full" aria-hidden="true">
      <rect width="30" height="6.67" fill="#fff" />
      <rect y="6.67" width="30" height="6.67" fill="#0039A6" />
      <rect y="13.33" width="30" height="6.67" fill="#D52B1E" />
    </svg>
  );
}

const FLAGS = [
  { code: "pt", Flag: FlagAO },
  { code: "en", Flag: FlagGB },
  { code: "ru", Flag: FlagRU },
];

export default function LanguageSwitcher({ className = "", showLabels = false }) {
  const { lang, setLang, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t("lang.label")}
      className={`flex items-center gap-1.5 ${className}`}
    >
      {FLAGS.map(({ code, Flag }) => {
        const on = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={on}
            aria-label={t(`lang.${code}`)}
            title={t(`lang.${code}`)}
            className={`group flex cursor-pointer items-center gap-2 rounded-full border p-1 transition-all duration-300 ${
              showLabels ? "flex-1 justify-center px-3 py-2" : ""
            } ${
              on
                ? "border-[#DC2626]/70 bg-[#DC2626]/10 shadow-[0_0_14px_rgba(220,38,38,0.25)]"
                : "border-white/10 opacity-60 hover:border-[#DC2626]/40 hover:opacity-100"
            }`}
          >
            <span className="block h-5 w-5 shrink-0 overflow-hidden rounded-full ring-1 ring-white/20">
              <Flag />
            </span>
            {showLabels && (
              <span className={`text-xs font-semibold uppercase ${on ? "text-[#DC2626]" : "text-[#C3C8CF]"}`}>
                {code}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
