"use client";
import { useTheme } from "../contexts/ThemeContext";
import { useLanguage } from "../contexts/LanguageContext";

export default function Footer() {
  const { theme } = useTheme();
  const { language } = useLanguage();

  return (
    <footer style={{ fontSize: "0.9rem", opacity: 0.8 }}>
      Current Theme: <strong>{theme}</strong> | Language:{" "}
      <strong>{language}</strong>
    </footer>
  );
}
