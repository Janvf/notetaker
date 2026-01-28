import React from 'react';
import type { Note } from '../types';

interface NoteEditorProps {
  note: Note;
  onUpdate: (changes: Partial<Note>) => void;
}

export function NoteEditor({ note, onUpdate }: NoteEditorProps) {
  return (
    <div className="note-editor">
      <input
        className="note-title-input"
        value={note.title}
        placeholder="Title"
        onChange={(e) => onUpdate({ title: e.target.value })}
      />
      <textarea
        className="note-content-input"
        value={note.content}
        placeholder="Start writing..."
        onChange={(e) => onUpdate({ content: e.target.value })}
      />
      <span className="note-meta">
        Last edited {note.updatedAt.toLocaleString()}
      </span>
    </div>
  );
}
