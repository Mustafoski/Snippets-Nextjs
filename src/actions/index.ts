'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { db } from '@/db';

export async function editSnippet(id: number, code: string) {
  await db.snippet.update({
    where: { id },
    data: { code },
  });

  revalidatePath('/');
  revalidatePath(`/snippets/${id}`);
  redirect(`/snippets/${id}`);
}

export async function deleteSnippet(id: number) {
  await db.snippet.delete({
    where: { id },
  });

  revalidatePath('/');
  redirect('/');
}

interface CreateSnippetState {
  message: string;
  title: string;
  code: string;
}

export async function createSnippet(
  formState: CreateSnippetState,
  formData: FormData,
): Promise<CreateSnippetState> {
  const title = formData.get('title');
  const code = formData.get('code');

  if (typeof title !== 'string' || typeof code !== 'string') {
    return { message: 'Invalid form data', title: '', code: '' };
  }

  const trimmedTitle = title.trim();
  const trimmedCode = code.trim();

  if (trimmedTitle.length < 3) {
    return { message: 'Title must be at least 3 characters', title, code };
  }
  if (!trimmedCode) {
    return { message: 'Code cannot be empty', title, code };
  }

  try {
    await db.snippet.create({
      data: { title: trimmedTitle, code: trimmedCode },
    });
  } catch (err) {
    return {
      message: err instanceof Error ? err.message : 'Something went wrong',
      title,
      code,
    };
  }

  // revalidatePath and redirect stay outside the try/catch:
  // redirect works by throwing internally
  revalidatePath('/');
  redirect('/');
}
