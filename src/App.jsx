// import React, { useState, useEffect } from "react";
// import SearchBar from "./components/SearchBar";
// import NoteForm from "./components/NoteForm";
// import NoteCard from "./components/NoteCard";

// export default function App() {
//   const [notes, setNotes] = useState(() => {
//     const saved = localStorage.getItem("notes");
//     return saved ? JSON.parse(saved) : [];
//   });

//   const [search, setSearch] = useState("");
//   const [editingNote, setEditingNote] = useState(null);

//   // Save notes to localStorage automatically
//   useEffect(() => {
//     localStorage.setItem("notes", JSON.stringify(notes));
//   }, [notes]);

//   // Add or update note
//   const handleSave = (noteData) => {
//     if (editingNote) {
//       setNotes(notes.map((n) => (n.id === editingNote.id ? noteData : n)));
//       setEditingNote(null);
//     } else {
//       setNotes([noteData, ...notes]);
//     }
//   };

//   // Delete note
//   const handleDelete = (id) => {
//     if (window.confirm("Delete this note?")) {
//       setNotes(notes.filter((n) => n.id !== id));
//     }
//   };

//   // Filter notes by search (title or tag)
//   const filteredNotes = notes.filter((note) => {
//     const q = search.toLowerCase();
//     return (
//       note.title.toLowerCase().includes(q) ||
//       note.tags.some((t) => t.toLowerCase().includes(q))
//     );
//   });

//   return (
//     <div className="max-w-5xl mx-auto p-6">
//       <h1 className="text-3xl font-bold text-center text-indigo-700 mb-6">
//         📝 My Notes App
//       </h1>

//       <SearchBar search={search} setSearch={setSearch} />

//       <NoteForm
//         onSave={handleSave}
//         editingNote={editingNote}
//         cancelEdit={() => setEditingNote(null)}
//       />

//       <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
//         {filteredNotes.length === 0 && (
//           <p className="text-center text-slate-500 col-span-full">
//             No notes found.
//           </p>
//         )}

//         {filteredNotes.map((note) => (
//           <NoteCard
//             key={note.id}
//             note={note}
//             onEdit={() => setEditingNote(note)}
//             onDelete={() => handleDelete(note.id)}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

// =====================================================================================
// All logic and UI in one file (no separate components yet)
// ✅ Plain variable names (title, content, search)


import React, { useState, useEffect } from "react";

export default function App() {
  // notes = list of all notes.
  // setNotes = function to update that list.
  // useState loads any previously saved notes from localStorage.
  // If nothing is saved, it starts with an empty list [].


  // 🧩 1️⃣ Notes state — load saved notes from localStorage if any
  // “When the app starts, run this code and return the starting value for notes.”
  // localStorage only stores text, not objects
  // Turn it back into normal JavaScript data so I can use it

  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    // console.log(saved);
    return saved ? JSON.parse(saved) : [];
  });

  // 🧩 2️⃣ Other states
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  // 💾 3️⃣ Save notes to localStorage every time they change
  // React watches the variable notes.
  // Whenever notes changes (add, edit, or delete), this effect runs automatically.
  // It updates the "notes" data inside localStorage with the latest version of notes
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // 📝 4️⃣ Add or update note
  // trim() removes spaces, so blank notes aren’t allowed.
  const handleSave = () => {
    if (!title.trim() && !content.trim()) {
      alert("Please enter a title or content!");
      return;
    }

    // Then we create a new note
    // in localstorage data is stored ;ike this:
    // [{id: 1762522628729, title: "c", content: "b", date: "11/7/2025, 7:12:49 PM"}]

    // line is very important in your notes app because it creates a new note object each time you add or edit a note.
    // If you are editing an existing note, use its old id (editingId).
    // Otherwise (if it’s a new note), create a new id using Date.now().

    const newNote = {
      id: editingId || Date.now(), // same id if editing
      title,
      content,
      date: new Date().toLocaleString(),
    };

// If you’re editing, it updates the old note.
    if (editingId) 
    {  
      setNotes(notes.map((n) => (n.id === editingId ? newNote : n)));
      setEditingId(null);
    } else {
      // If not, it adds a new one at the top of the list.
      setNotes([newNote, ...notes]);
    }

    // Clear form
    setTitle("");
    setContent("");
  };

  // ✏️ 5️⃣ Edit a note
  const handleEdit = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditingId(note.id);
  };

  // ❌ 6️⃣ Delete a note
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      setNotes(notes.filter((n) => n.id !== id));
    }
  };

  // 🔍 7️⃣ Filter notes by search
  const filteredNotes = notes.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.content.toLowerCase().includes(search.toLowerCase())
  );

  // 🖼️ 8️⃣ UI
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center text-indigo-600 mb-6">
        📝 Simple Notes App
      </h1>

      {/* 🔍 Search bar */}
      <input
        type="text"
        placeholder="Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border p-2 rounded mb-4"
      />

      {/* ✏️ Add or edit form */}
      <div className="border p-4 rounded mb-6 bg-indigo-50">
        <input
          type="text"
          placeholder="Note title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-2 rounded mb-2"
        />
        <textarea
          placeholder="Write your note here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full border p-2 rounded mb-2 h-24"
        />
        <button
          onClick={handleSave}
          className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600"
        >
          {editingId ? "Update Note" : "Add Note"}
        </button>
        {/* If editingId has a value (means we are editing an existing note),
            then show Update Note,
            otherwise show Add Note. */}
      </div>

      {/* 🧾 Notes list */}
      {filteredNotes.length === 0 ? (
        <p className="text-center text-gray-500">No notes found.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filteredNotes.map((note) => (
            <div key={note.id} className="border p-4 rounded bg-white shadow">
              <h2 className="text-lg font-semibold">{note.title || "(No Title)"}</h2>
              <p className="text-sm text-gray-600 mb-2">{note.date}</p>
              <p className="mb-3 whitespace-pre-wrap">{note.content}</p>

              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(note)}
                  className="px-3 py-1 bg-yellow-400 text-white rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(note.id)}
                  className="px-3 py-1 bg-red-500 text-white rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

