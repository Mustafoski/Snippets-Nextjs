'use client';
import Link from 'next/link';
import { useActionState } from 'react';
import * as actions from '../../../actions/index';

export default function SnippetCreatePage() {
  const [formState, action, isPending] = useActionState(actions.createSnippet, {
    message: '',
    title: '',
    code: '',
  });

  return (
    <section>
      <Link href='/' className='back-link'>
        <span aria-hidden='true'>&larr;</span> All snippets
      </Link>
      <div className='form-panel'>
        <p className='eyebrow'>Add to your library</p>
        <h1 className='page-heading'>New snippet</h1>
        <p className='page-description'>
          Give your code a name so it&apos;s easy to find later.
        </p>

        {/* noValidate lets the server action's validation run and show its error */}
        <form action={action} className='form-fields' noValidate>
          <div className='field'>
            <label className='field-label' htmlFor='title'>
              Snippet name
            </label>
            <input
              className='text-input'
              name='title'
              id='title'
              placeholder='e.g. Format a date'
              maxLength={100}
              defaultValue={formState.title}
              aria-invalid={formState.message ? true : undefined}
            />
          </div>
          <div className='field'>
            <label className='field-label' htmlFor='code'>
              Code <span className='field-hint'>JavaScript</span>
            </label>
            <textarea
              className='text-area'
              name='code'
              id='code'
              placeholder={
                'function greet(name) {\n  return `Hello, ${name}!`;\n}'
              }
              defaultValue={formState.code}
              spellCheck={false}
              aria-invalid={formState.message ? true : undefined}
            />
          </div>

          {formState.message && (
            <p className='form-error' role='alert'>
              {formState.message}
            </p>
          )}

          <div className='form-footer'>
            <span className='form-note'>Your snippet is saved privately.</span>
            <button
              type='submit'
              className='button button-accent'
              disabled={isPending}
            >
              {isPending ? (
                'Saving…'
              ) : (
                <>
                  Save snippet <span aria-hidden='true'>&rarr;</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
