import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { copy as ar } from "../content/ar/index.js";
import { copy as en } from "../content/en/index.js";

const LangContext = createContext(null);
const STORE_KEY = "smile-line:lang";

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === "undefined") return "ar";
    return window.localStorage.getItem(STORE_KEY) || "ar";
  });

  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = (lang === "ar" ? ar : en).meta.title;
    window.localStorage.setItem(STORE_KEY, lang);
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      dir: lang === "ar" ? "rtl" : "ltr",
      isAr: lang === "ar",
      t: lang === "ar" ? ar : en,
      toggle: () => setLang((l) => (l === "ar" ? "en" : "ar")),
    }),
    [lang]
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
