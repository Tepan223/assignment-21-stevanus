"use client";
import { useLanguage } from "../contexts/LanguageContext";

export default function Content() {
  const { language } = useLanguage();

  return (
    <div style={{ marginBottom: "2rem", fontSize: "1.2rem" }}>
      {language === "EN"
        ? "Welcome to My App"
        : "Selamat Datang di Aplikasi Saya"}
    </div>
  );
}
