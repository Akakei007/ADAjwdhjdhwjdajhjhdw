import type { ReactNode } from "react";
import NavBar from "./components/NavBar";
import "./globals.css";

interface RootLayoutProps {
  children: ReactNode;
}

export const metadata = {
  title: "Практика Next.js — маршрутизация",
  description: "Контрольная точка №1: маршрутизация, layouts и templates"
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ru">
      <body>
        <header className="site-header">
          <NavBar />
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
