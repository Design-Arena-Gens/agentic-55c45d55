"use client";

import { useState } from "react";

export default function NotesContent() {
  const [selectedNote, setSelectedNote] = useState(0);
  const [notes, setNotes] = useState([
    { title: "Welcome to Notes", content: "This is your first note. Start typing to create more!" },
    { title: "Shopping List", content: "- Milk\n- Eggs\n- Bread\n- Coffee" },
    { title: "Meeting Notes", content: "Discussed Q1 objectives and timeline for new project launch." },
  ]);

  return (
    <div className="h-full flex">
      {/* Notes List */}
      <div className="w-64 bg-yellow-50 border-r border-yellow-200 overflow-y-auto">
        <div className="p-4 border-b border-yellow-200">
          <button className="w-full px-4 py-2 bg-yellow-400 hover:bg-yellow-500 rounded-lg font-medium text-sm">
            + New Note
          </button>
        </div>
        <div>
          {notes.map((note, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedNote(idx)}
              className={`w-full p-4 text-left border-b border-yellow-200 hover:bg-yellow-100 transition-colors ${
                selectedNote === idx ? "bg-yellow-100" : ""
              }`}
            >
              <div className="font-semibold text-sm mb-1">{note.title}</div>
              <div className="text-xs text-gray-600 line-clamp-2">{note.content}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Note Editor */}
      <div className="flex-1 flex flex-col bg-white">
        <div className="p-6 border-b border-gray-200">
          <input
            type="text"
            value={notes[selectedNote].title}
            onChange={(e) => {
              const newNotes = [...notes];
              newNotes[selectedNote].title = e.target.value;
              setNotes(newNotes);
            }}
            className="text-2xl font-bold w-full outline-none"
          />
        </div>
        <div className="flex-1 p-6">
          <textarea
            value={notes[selectedNote].content}
            onChange={(e) => {
              const newNotes = [...notes];
              newNotes[selectedNote].content = e.target.value;
              setNotes(newNotes);
            }}
            className="w-full h-full outline-none resize-none text-lg"
            placeholder="Start writing..."
          />
        </div>
      </div>
    </div>
  );
}
