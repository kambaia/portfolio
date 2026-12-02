import { useCallback, useEffect, useMemo, useState } from "react";
import { I18nContext } from "./context";
import { LANGS, translations } from "./translations";

const STORAGE_KEY = "lang";
const DEFAULT_LANG = "en";

function detectLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch {
    // localStorage indisponível (modo privado, etc.)
  }
  return DEFAULT_LANG;
}

function lookup(obj, key) {
  return key.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);
}

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(detectLang);

  const setLang = useCallback((next) => {
    if (!LANGS.includes(next)) return;
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignorar
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = translations[lang].meta.title;
  }, [lang]);

  const t = useCallback(
    (key) => {
      const v = lookup(translations[lang], key);
      return v === undefined ? lookup(translations[DEFAULT_LANG], key) ?? key : v;
    },
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
