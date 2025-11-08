import React from "react";

export default function NoteCard({ note, onEdit, onDelete }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-bold text-lg text-indigo-700">{note.title}</h3>
        <span className="text-xs text-slate-500">{note.date}</span>
      </div>

      <p className="text-slate-700 mb-3 whitespace-pre-line">
        {note.content.length > 100
          ? note.content.slice(0, 100) + "..."
          : note.content}
      </p>

      <div className="flex flex-wrap gap-2 mb-3">
        {note.tags.map((tag, i) => (
          <span
            key={i}
            className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full"
          >
            #{tag}
          </span>
        ))}
      </div>

      <div className="flex gap-2">
        <button
          onClick={onEdit}
          className="text-sm px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
        >
          Edit
        </button>
        <button
          onClick={onDelete}
          className="text-sm px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
