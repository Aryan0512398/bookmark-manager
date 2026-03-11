import { useState } from "react";

export default function SearchBar({ setSearch }) {
  const [value, setValue] = useState("");

  const handleChange = (e) => {
    setValue(e.target.value);
    setSearch(e.target.value);
  };

  return (
    <input
      id="searchInput"
      type="text"
      placeholder="Search bookmarks..."
      value={value}
      onChange={handleChange}
      className="border border-gray-300 px-4 py-2 rounded-lg w-96"
    />
  );
}
