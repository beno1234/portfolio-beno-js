"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { ui } from "@/utils/data/i18n";

const LangContext = createContext({ lang: "pt", setLang: () => {}, t: ui.pt });

export function LangProvider({ children }) {
  const [lang, setLangState] = useState("pt");

  useEffect(() => {
    let saved = null;
    try {
      saved = window.localStorage.getItem("lang");
    } catch (e) {}
    if (saved === "pt" || saved === "en") {
      setLangState(saved);
    } else if (typeof navigator !== "undefined" && !navigator.language?.toLowerCase().startsWith("pt")) {
      setLangState("en");
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  const setLang = (value) => {
    setLangState(value);
    try {
      window.localStorage.setItem("lang", value);
    } catch (e) {}
  };

  return (
    <LangContext.Provider value={{ lang, setLang, t: ui[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

export function LangToggle({ className = "" }) {
  const { lang, setLang } = useLang();
  return (
    <div
      className={`flex items-center rounded-full border border-[#353951] p-[2px] text-xs font-semibold ${className}`}
      role="group"
      aria-label="Idioma / Language"
    >
      {["pt", "en"].map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`rounded-full px-3 py-1 uppercase transition-colors duration-200 ${
            lang === code ? "bg-[#16f2b3] text-[#0d1224]" : "text-white hover:text-[#16f2b3]"
          }`}
        >
          {code === "pt" ? "PT" : "EN"}
        </button>
      ))}
    </div>
  );
}
