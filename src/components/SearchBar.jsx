import React from "react";

export default function SearchBar({ search, setSearch }) {
  return (
    <div className="flex justify-center mb-6">
      <input
        type="text"
        placeholder="🔍 Search notes by title or tag..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full md:w-1/2 px-4 py-2 border rounded-lg shadow-sm 
                   focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />
    </div>
  );
}
