'use client';

import Link from 'next/link';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <section>
      <div className='form-panel'>
        <h1 className='page-heading'>Something went wrong</h1>
        <p className='form-error' role='alert'>
          {error.message}
        </p>

        <div className='form-footer'>
          <Link href='/' className='back-link'>
            <span aria-hidden='true'>&larr;</span> All snippets
          </Link>
          <button
            type='button'
            className='button button-accent'
            onClick={() => reset()}
          >
            Try again
          </button>
        </div>
      </div>
    </section>
  );
}