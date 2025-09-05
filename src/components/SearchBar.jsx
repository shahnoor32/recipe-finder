import React from "react";

export default function SearchBar({ value, onChange, onSearch, suggestions = [] }) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="flex items-center gap-3 bg-white shadow-lg rounded-full p-2 px-3">
        <input
          value={value}
          onChange={onChange}
          onKeyDown={(e) => e.key === "Enter" && onSearch()}
          placeholder="Type ingredients separated by commas — e.g. tomato, egg, onion"
          className="flex-1 outline-none px-2 py-3 rounded-full bg-transparent text-gray-800"
        />
        <button
          onClick={onSearch}
          className="rounded-full px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white font-medium shadow hover:scale-105 transition-transform"
        >
          Find Recipes
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              const current = value ? value + ", " + s : s;
              // emulate onChange event quickly
              onChange({ target: { value: current } });
            }}
            className="text-sm px-3 py-1 bg-gray-100 rounded-full hover:bg-gray-200"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
