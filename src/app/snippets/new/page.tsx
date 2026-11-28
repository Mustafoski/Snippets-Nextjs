import Link from 'next/link';
import { redirect } from 'next/navigation';
import { db } from '@/db';

export default function SnippetCreatePage() {
  async function createSnippet(formData: FormData) {
    'use server';

    const title = formData.get('title');
    const code = formData.get('code');

    if (typeof title !== 'string' || typeof code !== 'string') return;

    const trimmedTitle = title.trim();
    const trimmedCode = code.trim();
    if (!trimmedTitle || !trimmedCode) return;

    await db.snippet.create({
      data: { title: trimmedTitle, code: trimmedCode },
    });

    redirect('/');
  }

  return (
    <section>
      <Link href="/" className="back-link">
        <span aria-hidden="true">&larr;</span> All snippets
      </Link>
      <div className="form-panel">
        <p className="eyebrow">Add to your library</p>
        <h1 className="page-heading">New snippet</h1>
        <p className="page-description">
          Give your code a name so it&apos;s easy to find later.
        </p>

        <form action={createSnippet} className="form-fields">
          <div className="field">
            <label className="field-label" htmlFor="title">Snippet name</label>
            <input
              className="text-input"
              name="title"
              id="title"
              placeholder="e.g. Format a date"
              maxLength={100}
              required
            />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="code">
              Code <span className="field-hint">JavaScript</span>
            </label>
            <textarea
              className="text-area"
              name="code"
              id="code"
              placeholder={'function greet(name) {\n  return `Hello, ${name}!`;\n}'}
              required
              spellCheck={false}
            />
          </div>
          <div className="form-footer">
            <span className="form-note">Your snippet is saved privately.</span>
            <button type="submit" className="button button-accent">
              Save snippet <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
