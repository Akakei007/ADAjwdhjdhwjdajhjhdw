interface CoursePageProps {
  params: Promise<{ id: string }>;
}

const courseInfo: Record<string, { title: string; description: string }> = {
  nextjs: {
    title: "Курс Next.js",
    description: "Изучение App Router, статических и динамических маршрутов, Link, layouts и templates."
  },
  typescript: {
    title: "Курс TypeScript",
    description: "Изучение типов, интерфейсов и типизации компонентов React."
  }
};

export default async function CoursePage({ params }: CoursePageProps) {
  const { id } = await params;
  const course = courseInfo[id];

  if (!course) {
    return (
      <section className="panel">
        <h1>Курс не найден</h1>
        <p>Курс с идентификатором «{id}» отсутствует в списке.</p>
      </section>
    );
  }

  return (
    <section className="panel">
      <h1>{course.title}</h1>
      <p>{course.description}</p>
      <p className="muted">Динамический параметр маршрута: {id}</p>
    </section>
  );
}
