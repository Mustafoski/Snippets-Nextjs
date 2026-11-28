'use client';

import type { Snippet } from '@generated/prisma/client';
import Editor from '@monaco-editor/react';
import { useState } from 'react';
import * as actions from '@/actions';

interface SnippetEditFormProps {
  snippet: Snippet;
}

export default function SnippetEditForm({ snippet }: SnippetEditFormProps) {
  const [code, setCode] = useState(snippet.code);

  const handleEditorChange = (value: string = '') => {
    setCode(value);
  };

  const editSnippetAction = actions.editSnippet.bind(null, snippet.id, code);

  return (
    <div className="editor-panel">
      <Editor
        height="min(58vh, 520px)"
        theme="vs-dark"
        language="javascript"
        defaultValue={snippet.code}
        options={{
          minimap: { enabled: false },
          fontFamily: "'DM Mono', 'SFMono-Regular', Consolas, monospace",
          fontSize: 13,
          lineHeight: 23,
          padding: { top: 18, bottom: 18 },
          scrollBeyondLastLine: false,
          roundedSelection: false,
        }}
        onChange={handleEditorChange}
      />
      <form action={editSnippetAction} className="editor-footer">
        <span className="editor-status">Changes are ready to save</span>
        <button type="submit" className="button button-accent">
          Save changes <span aria-hidden="true">&rarr;</span>
        </button>
      </form>
    </div>
  );
}
