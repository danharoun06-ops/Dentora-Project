"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { translations } from "../i18n";

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  // القيم الابتدائية ثابتة عشان السيرفر والمتصفح يطلعوا نفس الـ HTML
  const [lang, setLang] = useState("en");
  const [theme, setTheme] = useState("light");
  const [role, setRole] = useState("patient");
  const [ready, setReady] = useState(false);

  // أول ما الصفحة تتحمّل في المتصفح: نقرا المحفوظ من localStorage
  useEffect(() => {
    try {
      setLang(localStorage.getItem("lang") || "en");
      setTheme(localStorage.getItem("theme") || "light");
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  // كل ما اللغة أو الثيم يتغيروا: نطبّقهم على <html> ونحفظهم
  useEffect(() => {
    if (!ready) return;
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    root.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("lang", lang);
      localStorage.setItem("theme", theme);
    } catch {
      /* ignore */
    }
  }, [lang, theme, ready]);

  const value = {
    lang,
    theme,
    role,
    setRole,
    t: (key) => translations[lang][key] ?? key,
    toggleLang: () => setLang((l) => (l === "en" ? "ar" : "en")),
    toggleTheme: () => setTheme((m) => (m === "light" ? "dark" : "light")),
  };

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export const useSettings = () => useContext(SettingsContext);
