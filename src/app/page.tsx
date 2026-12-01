import Link from 'next/link';
import { db } from '@/db';



export default async function Home() {
  const snippets = await db.snippet.findMany();

  return (
    <section>
      <div className='section-heading'>
        <div>
          <p className='eyebrow'>Your personal code library</p>
          <h1 className='page-heading'>Snippets</h1>
          <p className='page-description'>
            Small pieces of code, saved for the moment you need them again.
          </p>
        </div>
        <Link href='/snippets/new' className='button button-accent'>
          <span aria-hidden='true'>+</span> New snippet
        </Link>
      </div>

      {snippets.length ? (
        <div className='snippet-list'>
          {snippets.map((snippet) => (
            <Link
              key={snippet.id}
              href={`/snippets/${snippet.id}`}
              className='snippet-card'
            >
              <div>
                <h2 className='snippet-title'>{snippet.title}</h2>
                <div className='snippet-meta'>
                  <span className='language-dot' /> JavaScript
                </div>
              </div>
              <span className='snippet-arrow' aria-hidden='true'>
                &#8599;
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className='empty-state'>
          <span className='empty-icon' aria-hidden='true'>
            &lt;/&gt;
          </span>
          <h2 className='empty-title'>Your library is ready</h2>
          <p className='empty-copy'>
            Save your first useful snippet and keep it close.
          </p>
          <Link href='/snippets/new' className='button'>
            Create your first snippet <span aria-hidden='true'>&rarr;</span>
          </Link>
        </div>
      )}
    </section>
  );
}
