"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { CSSProperties } from "react";

export default function NavBar() {
  const pathname = usePathname();
  const router = useRouter();

  const linkStyle = (href: string): CSSProperties => ({
    fontWeight: pathname === href || (href !== "/" && pathname.startsWith(href + "/")) ? "bold" : "normal",
    textDecoration: pathname === href || (href !== "/" && pathname.startsWith(href + "/")) ? "underline" : "none"
  });

  return (
    <nav className="nav">
      <Link href="/" className={pathname === "/" ? "active" : ""} style={linkStyle("/")}>Главная</Link>
      <Link href="/about" className={pathname.startsWith("/about") ? "active" : ""} style={linkStyle("/about")}>О нас</Link>
      <Link href="/blog" className={pathname.startsWith("/blog") ? "active" : ""} style={linkStyle("/blog")}>Блог</Link>
      <Link href="/courses" className={pathname.startsWith("/courses") ? "active" : ""} style={linkStyle("/courses")}>Курсы</Link>
      <button type="button" onClick={() => router.push("/about")}>
        Перейти к «О нас»
      </button>
    </nav>
  );
}
