import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db } from '@/db';
import SnippetEditForm from '@/components/snippet-edit-form';

interface SnippetEditPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function SnippetEditPage(props: SnippetEditPageProps) {
  const { id } = await props.params;

  const snippetId = Number(id);
  if (!Number.isInteger(snippetId) || snippetId <= 0) notFound();
  const snippet = await db.snippet.findFirst({
    where: { id: snippetId },
  });

  if (!snippet) {
    return notFound();
  }

  return (
    <section>
      <Link href={`/snippets/${snippet.id}`} className="back-link">
        <span aria-hidden="true">&larr;</span> Back to snippet
      </Link>
      <div className="detail-top">
        <div>
          <p className="eyebrow">Editing snippet</p>
          <h1 className="page-heading">{snippet.title}</h1>
        </div>
      </div>
      <SnippetEditForm snippet={snippet} />
    </section>
  );
}
