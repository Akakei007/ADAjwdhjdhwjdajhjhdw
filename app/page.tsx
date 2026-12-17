import Link from "next/link";

export default function HomePage() {
  return (
    <section>
      <h1>Практическая работа №1</h1>
      <p>
        Маршрутизация и навигация в Next.js. Layouts и Templates.
      </p>
      <div className="panel">
        <h2>Что реализовано</h2>
        <ul className="list">
          <li>Статические страницы: <Link href="/about">О нас</Link> и <Link href="/blog">Блог</Link>.</li>
          <li>Динамические страницы постов и комментариев.</li>
          <li>Общий layout и отдельные layout/template для разделов.</li>
          <li>Активная навигация и программный переход.</li>
          <li>Раздел <Link href="/courses">Курсы</Link> с динамическими страницами.</li>
        </ul>
      </div>
    </section>
  );
}
