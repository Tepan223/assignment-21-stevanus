"use client";
import Header from "./components/Header";
import Content from "./components/Content";
import Footer from "./components/Footer";
import { useTheme } from "./contexts/ThemeContext";

export default function Page() {
  const { theme } = useTheme();

  const styles = {
    backgroundColor: theme === "Light" ? "White" : "Black",
    color: theme === "Light" ? "Black" : "White",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.3s ease",
  };

  return (
    <main style={styles}>
      <Header />
      <Content />
      <Footer />
    </main>
  );
}
