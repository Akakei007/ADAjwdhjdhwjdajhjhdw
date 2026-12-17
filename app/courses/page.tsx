import Link from "next/link";

const courses = [
  { id: "nextjs", title: "Next.js", description: "Маршрутизация, компоненты и layouts." },
  { id: "typescript", title: "TypeScript", description: "Типы, интерфейсы и типизация компонентов." }
];

export default function CoursesPage() {
  return (
    <div>
      <h1>Наши курсы</h1>
      {courses.map((course) => (
        <article className="course-card" key={course.id}>
          <h3><Link href={`/courses/${course.id}`}>{course.title}</Link></h3>
          <p>{course.description}</p>
        </article>
      ))}
    </div>
  );
}
