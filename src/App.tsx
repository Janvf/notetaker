import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { NoteEditor } from './components/NoteEditor';
import type { Note } from './types';

const initialNotes: Note[] = [
  {
    id: '1',
    title: 'Welcome to Notetaker',
    content: 'This is your first note. Start typing to begin...',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export function App() {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(initialNotes[0].id);

  const selectedNote = notes.find((n) => n.id === selectedNoteId) ?? null;

  const addNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: 'Untitled',
      content: '',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setNotes((prev) => [newNote, ...prev]);
    setSelectedNoteId(newNote.id);
  };

  const updateNote = (id: string, changes: Partial<Note>) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...changes, updatedAt: new Date() } : n))
    );
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    if (selectedNoteId === id) {
      setSelectedNoteId(notes.find((n) => n.id !== id)?.id ?? null);
    }
  };

  return (
    <div className="app">
      <Sidebar
        notes={notes}
        selectedNoteId={selectedNoteId}
        onSelect={setSelectedNoteId}
        onAdd={addNote}
        onDelete={deleteNote}
      />
      <main className="editor-area">
        {selectedNote ? (
          <NoteEditor note={selectedNote} onUpdate={(changes) => updateNote(selectedNote.id, changes)} />
        ) : (
          <div className="empty-state">
            <p>No note selected</p>
          </div>
        )}
      </main>
    </div>
  );
}
