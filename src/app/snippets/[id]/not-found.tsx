import Link from 'next/link';

export default function SnippetNotFound() {
  return (
    <div className="not-found">
      <span className="not-found-code">404 &middot; NOT FOUND</span>
      <h1 className="page-heading">Snippet not found</h1>
      <p className="page-description">
        It may have been removed, or the link might be out of date.
      </p>
      <Link href="/" className="button">
        <span aria-hidden="true">&larr;</span> Back to your snippets
      </Link>
    </div>
  );
}
