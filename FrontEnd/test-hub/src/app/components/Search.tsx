"use client";

import { useRef, useState } from "react";

export default function Search() {
  const [searchInput, setSearchInput] = useState("");
  return (
    <div className="flex justify-center p-4">
      <input
        onChange={(e) => setSearchInput(e.target.value)}
        value={searchInput}
        type="text"
        placeholder="Search..."
        className="border border-gray-300 w-lg rounded-l-2xl p-2"
      />
      <button className="bg-blue-500 text-white px-4 py-2 rounded-r-2xl ml-2">
        Search
      </button>
    </div>
  );
}
