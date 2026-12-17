import type { ReactNode } from "react";
import Link from "next/link";

interface CoursesLayoutProps {
  children: ReactNode;
}

export default function CoursesLayout({ children }: CoursesLayoutProps) {
  return (
    <section className="blog-layout">
      <h2>Раздел «Курсы»</h2>
      <p className="muted">Вложенный layout раздела курсов отображается на всех страницах /courses.</p>
      <p><Link href="/courses">К списку курсов</Link></p>
      {children}
    </section>
  );
}
