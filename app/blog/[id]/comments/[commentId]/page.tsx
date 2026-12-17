interface CommentPageProps {
  params: Promise<{ id: string; commentId: string }>;
}

export default async function CommentPage({ params }: CommentPageProps) {
  const { id, commentId } = await params;

  return (
    <section className="panel">
      <h1>Комментарий {commentId}</h1>
      <p>К посту №{id}</p>
      <p>Оба значения получены из вложенных динамических сегментов URL.</p>
    </section>
  );
}
