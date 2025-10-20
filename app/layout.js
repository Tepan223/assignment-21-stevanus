import "./globals.css";
import { GlobalProvider } from "./contexts/GlobalProvider";

export const metadata = {
  title: "Multi Context App",
  description: "Next.js Theme & Language Context Example",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <GlobalProvider>{children}</GlobalProvider>
      </body>
    </html>
  );
}
