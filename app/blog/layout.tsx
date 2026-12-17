import type { ReactNode } from "react";

interface BlogLayoutProps {
  children: ReactNode;
}

export default function BlogLayout({ children }: BlogLayoutProps) {
  return (
    <section className="blog-layout">
      <h2>Раздел «Блог»</h2>
      <p className="muted">Этот блок является layout и сохраняется при переходах между дочерними маршрутами.</p>
      {children}
    </section>
  );
}
