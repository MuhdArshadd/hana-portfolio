import type { Metadata } from "next";
import "@fontsource/manrope/latin-400.css";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/manrope/latin-600.css";
import "@fontsource/manrope/latin-700.css";
import "@fontsource/manrope/latin-800.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/caveat/latin-500.css";
import "./globals.css";
import PortfolioEntrance from "@/components/PortfolioEntrance";

export const metadata: Metadata = { title: "Hana Humaira — Software Quality Assurance Engineer", description: "Software Quality Assurance Engineer with a developer’s understanding and a user-centered approach to quality. Explore Hana Humaira’s experience, projects, and skills." };

// Match the desk's Kuala Lumpur lighting before the static page paints.
const initialLight = `{
  const hour = (new Date().getUTCHours() + 8) % 24;
  document.documentElement.dataset.light = hour >= 7 && hour < 19 ? 'day' : 'night';
}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: initialLight }} /></head>
      <body><PortfolioEntrance>{children}</PortfolioEntrance></body>
    </html>
  );
}
