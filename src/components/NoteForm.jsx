import React, { useState, useEffect } from "react";

export default function NoteForm({ onSave, editingNote, cancelEdit }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  // When editing a note, fill in old data
  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
      setTags(editingNote.tags.join(", "));
    } else {
      setTitle("");
      setContent("");
      setTags("");
    }
  }, [editingNote]);

  const handleSave = () => {
    if (!title.trim()) return alert("Title cannot be empty!");

    const note = {
      id: editingNote ? editingNote.id : Date.now(),
      title,
      content,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t),
      date: new Date().toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    };

    onSave(note);
    setTitle("");
    setContent("");
    setTags("");
  };

  return (
    <div className="bg-white p-5 rounded-lg shadow-lg">
      <h2 className="text-lg font-semibold text-indigo-600 mb-3">
        {editingNote ? "✏️ Edit Note" : "🪶 Add a New Note"}
      </h2>

      <input
        type="text"
        placeholder="Note title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full mb-3 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-300"
      />

      <textarea
        placeholder="Write your note here..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full mb-3 px-3 py-2 border rounded h-24 focus:outline-none focus:ring-2 focus:ring-indigo-300"
      ></textarea>

      <input
        type="text"
        placeholder="Tags (e.g. work, personal)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        className="w-full mb-4 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-300"
      />

      <div className="flex gap-2">
        <button
          onClick={handleSave}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
        >
          {editingNote ? "Update Note" : "Add Note"}
        </button>
        {editingNote && (
          <button
            onClick={cancelEdit}
            className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 transition"
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}
