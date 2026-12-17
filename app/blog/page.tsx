import Link from "next/link";

interface Post {
  id: string;
  title: string;
  description: string;
}

export default function BlogPage() {
  const posts: Post[] = [
    { id: "1", title: "Введение в Next.js", description: "Знакомство с возможностями фреймворка." },
    { id: "2", title: "Введение в App Router", description: "Файловая маршрутизация и страницы." },
    { id: "3", title: "Layouts и Templates на практике", description: "Общие обёртки и повторное монтирование." }
  ];

  return (
    <div>
      <h1>Блог</h1>
      <p>Выберите пост, чтобы открыть динамическую страницу.</p>
      {posts.map((post) => (
        <article className="post-card" key={post.id}>
          <h3><Link href={`/blog/${post.id}`}>{post.title}</Link></h3>
          <p>{post.description}</p>
          <Link href={`/blog/${post.id}/comments/5`}>Открыть пример комментария</Link>
        </article>
      ))}
    </div>
  );
}
