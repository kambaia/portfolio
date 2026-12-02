import React, { useEffect, useRef } from "react";
import {
  FaTimes,
  FaPaperPlane,
  FaWhatsapp,
  FaEnvelope,
} from "react-icons/fa";
import { useI18n } from "../i18n/context";

const WHATSAPP_NUMBER = "244944969865";
const WORKING_EMAIL = "kambaiaalberto@gmail.com";

const isMobile = () =>
  typeof navigator !== "undefined" &&
  /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

const HireMe = ({ isOpen, onClose }) => {
  const { t } = useI18n();
  const formRef = useRef(null);
  const modalRef = useRef(null);
  const onCloseRef = useRef(onClose);

  onCloseRef.current = onClose;

  /* ===== Background Scroll Lock ===== */

  useEffect(() => {
    if (!isOpen) return;

    const scrollY = window.scrollY;

    const body = document.body;
    const html = document.documentElement;

    // Guardar os estilos existentes
    const previousStyles = {
      htmlOverflow: html.style.overflow,
      bodyOverflow: body.style.overflow,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyLeft: body.style.left,
      bodyRight: body.style.right,
      bodyWidth: body.style.width,
      bodyPaddingRight: body.style.paddingRight,
    };

    // Calcular a largura da barra de rolagem
    const scrollbarWidth =
      window.innerWidth - html.clientWidth;

    // Background completely lock
    html.style.overflow = "hidden";

    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";

    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    // Escape key
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onCloseRef.current();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);

      // Original styles restore
      html.style.overflow = previousStyles.htmlOverflow;

      body.style.overflow = previousStyles.bodyOverflow;
      body.style.position = previousStyles.bodyPosition;
      body.style.top = previousStyles.bodyTop;
      body.style.left = previousStyles.bodyLeft;
      body.style.right = previousStyles.bodyRight;
      body.style.width = previousStyles.bodyWidth;
      body.style.paddingRight = previousStyles.bodyPaddingRight;

      // Same scroll position restore
      window.scrollTo(0, scrollY);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  /* ===== Form Data ===== */

  const getFormData = () => {
    const form = formRef.current;

    if (!form || !form.reportValidity()) return null;

    const fd = new FormData(form);

    return {
      name: fd.get("name"),
      email: fd.get("email"),
      project: fd.get("project"),
      budget: fd.get("budget"),
      details: fd.get("details"),
    };
  };

  /* ===== WhatsApp ===== */

  const sendWhatsApp = () => {
    const data = getFormData();

    if (!data) return;

    const message = `
${t("message.greeting")} 👋

${t("message.intro")}

━━━━━━━━━━━━━━━━━━
📌 ${t("message.inquiry")}
━━━━━━━━━━━━━━━━━━

👤 ${t("message.name")}: ${data.name}
📧 ${t("message.email")}: ${data.email}

💻 ${t("message.projectType")}: ${data.project}
💰 ${t("message.budget")}: ${data.budget}

📝 ${t("message.details")}:
${data.details}

━━━━━━━━━━━━━━━━━━

${t("message.lookingForward")}

${t("message.thanks")}
`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  /* ===== Email ===== */

  const sendEmail = () => {
    const data = getFormData();

    if (!data) return;

    const subject = `${t("message.subject")} - ${data.project} (${data.name})`;

    const body = `${t("message.greeting")}

${t("message.intro")}

${t("message.name")}: ${data.name}
${t("message.email")}: ${data.email}
${t("message.projectType")}: ${data.project}
${t("message.budget")}: ${data.budget}

${t("message.details")}:
${data.details}

${t("message.thanks")}`;

    const s = encodeURIComponent(subject);
    const b = encodeURIComponent(body);

    if (isMobile()) {
      window.location.href =
        `mailto:${WORKING_EMAIL}?subject=${s}&body=${b}`;
    } else {
      window.open(
        `https://mail.google.com/mail/?view=cm&fs=1&to=${WORKING_EMAIL}&su=${s}&body=${b}`,
        "_blank",
        "noopener,noreferrer"
      );
    }
  };

  /* ===== Input Styles ===== */

  const fieldClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#DC2626] focus:bg-white/[0.08]";

  const selectClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-gray-200 outline-none transition focus:border-[#DC2626] focus:bg-white/[0.08] [&>option]:bg-[#18191D] [&>option]:text-gray-200";

  return (
    <>
      {/* Background Overlay */}

      <div
        className="fixed inset-0 z-[999] flex items-center justify-center bg-black/25 p-4 backdrop-blur-md overscroll-none"
        onClick={onClose}
      >

        {/* Modal */}

        <div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-label={t("hire.aria")}
          onClick={(e) => e.stopPropagation()}
          onWheel={(e) => e.stopPropagation()}
          className="hire-modal-scrollbar relative max-h-[90vh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-3xl border border-white/15 bg-white/[0.05] p-6 shadow-[0_0_80px_rgba(220,38,38,0.10)] backdrop-blur-2xl sm:p-9"
          style={{
            WebkitOverflowScrolling: "touch",
            touchAction: "pan-y",
          }}
        >

          {/* Close Button */}

          <button
            type="button"
            onClick={onClose}
            aria-label={t("hire.close")}
            className="absolute right-5 top-5 rounded-full border border-white/10 p-3 text-gray-400 transition duration-300 hover:border-[#DC2626] hover:bg-[#DC2626]/10 hover:text-[#DC2626]"
          >
            <FaTimes />
          </button>

          {/* Heading */}

          <div className="mb-8 pr-10">

            <span className="text-xs font-semibold uppercase tracking-[4px] text-[#DC2626]">
              {t("hire.kicker")}
            </span>

            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              {t("hire.title")}
              <span className="text-[#DC2626]">{t("hire.titleHl")}</span>
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-300">
              {t("hire.intro")}
            </p>

          </div>

          {/* Form */}

          <form
            ref={formRef}
            onSubmit={(e) => {
              e.preventDefault();
              sendWhatsApp();
            }}
            className="space-y-5"
          >

            {/* Name & Email */}

            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  {t("form.name")}
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder={t("form.namePh")}
                  required
                  className={fieldClass}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  {t("form.email")}
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder={t("form.emailPh")}
                  required
                  className={fieldClass}
                />
              </div>

            </div>

            {/* Project & Budget */}

            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  {t("form.projectType")}
                </label>

                <select
                  name="project"
                  required
                  defaultValue=""
                  className={selectClass}
                >
                  <option value="" disabled>
                    {t("form.selectProject")}
                  </option>

                  {["website", "fullstack", "frontend", "backend", "mobile", "system", "redesign", "ecommerce", "other"].map((k) => (
                    <option key={k}>{t(`form.types.${k}`)}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  {t("form.budget")}
                </label>

                <select
                  name="budget"
                  required
                  defaultValue=""
                  className={selectClass}
                >
                  <option value="" disabled>
                    {t("form.selectBudget")}
                  </option>

                  {t("form.budgets").map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                  <option>{t("form.toDiscuss")}</option>
                </select>
              </div>

            </div>

            {/* Project Details */}

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                {t("form.details")}
              </label>

              <textarea
                name="details"
                rows="4"
                required
                placeholder={t("form.detailsPh")}
                className={`${fieldClass} resize-none`}
              />
            </div>

            {/* Buttons */}

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">

              {/* WhatsApp */}

              <button
                type="submit"
                className="group flex flex-1 items-center justify-center gap-3 rounded-xl bg-[#DC2626] px-5 py-4 font-semibold text-white transition duration-300 hover:bg-[#EF4444] hover:shadow-[0_5px_25px_rgba(220,38,38,0.20)]"
              >
                <FaWhatsapp size={19} />

                {t("form.sendWhatsApp")}

                <FaPaperPlane className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </button>

              {/* Email */}

              <button
                type="button"
                onClick={sendEmail}
                className="group flex flex-1 items-center justify-center gap-3 rounded-xl border border-[#DC2626]/50 bg-white/[0.03] px-5 py-4 font-semibold text-[#DC2626] transition duration-300 hover:border-[#DC2626] hover:bg-[#DC2626]/10 hover:shadow-[0_5px_25px_rgba(220,38,38,0.15)]"
              >
                <FaEnvelope size={17} />

                {t("form.sendEmail")}

                <FaPaperPlane className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </button>

            </div>

          </form>

          {/* Availability */}

          <div className="mt-7 flex items-center justify-center gap-2 border-t border-white/10 pt-5 text-xs text-gray-300">

            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />

            {t("hire.available")}

          </div>

          {/* Contact Information */}

          <div className="mt-5 flex flex-col items-center justify-center gap-4 text-sm sm:flex-row">

            <a
              href={`mailto:${WORKING_EMAIL}`}
              className="flex items-center gap-2 text-gray-300 transition duration-300 hover:text-[#DC2626]"
            >
              <FaEnvelope className="text-[#DC2626]" />

              {WORKING_EMAIL}
            </a>

            <span className="hidden text-gray-600 sm:block">
              |
            </span>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-300 transition duration-300 hover:text-green-400"
            >
              <FaWhatsapp className="text-green-500" />

              +244 944 969 865
            </a>

          </div>

        </div>
      </div>
    </>
  );
};

export default HireMe;