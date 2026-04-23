"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";
type Language = "tr" | "fr" | "en";

type Props = {
  language: Language;
};

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

const labels: Record<Language, { dark: string; light: string }> = {
  tr: { dark: "Koyu modu ac", light: "Acik modu ac" },
  fr: { dark: "Activer le mode sombre", light: "Activer le mode clair" },
  en: { dark: "Enable dark mode", light: "Enable light mode" },
};

export default function ThemeToggle({ language }: Props) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("verdana-theme");
    const nextTheme: Theme = savedTheme === "dark" ? "dark" : "light";
    setTheme(nextTheme);
    applyTheme(nextTheme);
  }, []);

  function toggleTheme() {
    const nextTheme: Theme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    applyTheme(nextTheme);
    window.localStorage.setItem("verdana-theme", nextTheme);
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={theme === "light" ? labels[language].dark : labels[language].light}
      aria-pressed={theme === "dark"}
    >
      <span className="theme-icon" aria-hidden="true">
        ☀
      </span>
      <span className="theme-toggle-track">
        <span className="theme-toggle-thumb" />
      </span>
      <span className="theme-icon" aria-hidden="true">
        ☾
      </span>
    </button>
  );
}
