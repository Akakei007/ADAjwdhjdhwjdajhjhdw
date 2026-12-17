interface PostPageProps {
  params: Promise<{ id: string }>;
}

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params;

  return (
    <section className="panel">
      <h1>Пост №{id}</h1>
      <p>Это содержимое поста с идентификатором {id}.</p>
      <p>Значение <code>id</code> получено из динамического сегмента URL.</p>
    </section>
  );
}
