import React from 'react';
import type { Note } from '../types';

interface SidebarProps {
  notes: Note[];
  selectedNoteId: string | null;
  onSelect: (id: string) => void;
  onAdd: () => void;
  onDelete: (id: string) => void;
}

export function Sidebar({ notes, selectedNoteId, onSelect, onAdd, onDelete }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-title">Notes</h1>
        <button className="btn-add" onClick={onAdd} title="New note">+</button>
      </div>
      <ul className="note-list">
        {notes.map((note) => (
          <li
            key={note.id}
            className={`note-item ${note.id === selectedNoteId ? 'active' : ''}`}
            onClick={() => onSelect(note.id)}
          >
            <span className="note-item-title">{note.title || 'Untitled'}</span>
            <span className="note-item-date">
              {note.updatedAt.toLocaleDateString()}
            </span>
            <button
              className="btn-delete"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(note.id);
              }}
              title="Delete note"
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
