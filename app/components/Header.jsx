"use client";
import { useTheme } from "../contexts/ThemeContext";
import { useLanguage } from "../contexts/LanguageContext";

export default function Header() {
  const { toggleTheme } = useTheme();
  const { toggleLanguage } = useLanguage();

  return (
    <header style={{ marginBottom: "2rem", textAlign: "center" }}>
      <h1 style={{marginBottom: '20px'}}>STEVANUS</h1>
      <button onClick={toggleTheme} style={{ marginRight: "1rem" }}>
        Toggle Theme
      </button>
      <button onClick={toggleLanguage}>Change Language</button>
    </header>
  );
}
