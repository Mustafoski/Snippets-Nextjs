import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db } from '@/db';
import * as actions from '@/actions';

interface SnippetShowPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function SnippetShowPage(props: SnippetShowPageProps) {
  const { id } = await props.params;
  const snippetId = Number(id);

  if (!Number.isInteger(snippetId) || snippetId <= 0) notFound();

  const snippet = await db.snippet.findFirst({
    where: { id: snippetId },
  });

  if (!snippet) notFound();
  const deleteSnippetAction = actions.deleteSnippet.bind(null, snippet.id);

  return (
    <section>
      <Link href='/' className='back-link'>
        <span aria-hidden='true'>&larr;</span> All snippets
      </Link>
      <div className='detail-top'>
        <div>
          <p className='eyebrow'>Snippet &middot; JavaScript</p>
          <h1 className='page-heading'>{snippet.title}</h1>
        </div>
        <div className='detail-actions'>
          <Link
            href={`/snippets/${snippet.id}/edit`}
            className='button button-quiet'
          >
            Edit
          </Link>
          <form action={deleteSnippetAction}>
            <button
              className='button button-danger'
              type='submit'
              aria-label={`Delete ${snippet.title}`}
            >
              Delete
            </button>
          </form>
        </div>
      </div>
      <div className='code-panel'>
        <div className='code-toolbar'>
          <span className='window-dots' aria-hidden='true'>
            <i />
            <i />
            <i />
          </span>
          <span>JavaScript</span>
        </div>
        <pre className='code-content'>
          <code>{snippet.code}</code>
        </pre>
      </div>
    </section>
  );
}

export async function generateStaticParams() {
  const snippets = await db.snippet.findMany();

  return snippets.map((snippet) => {
    return {
      id: snippet.id.toString(),
    };
  });
}
