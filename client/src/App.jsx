import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import CategorySidebar from "./components/CategorySidebar";
import BookmarkList from "./components/BookmarkList";
import BookmarkForm from "./components/BookmarkForm";

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const reload = () => {
    setRefresh(!refresh);
  };
  const exportBookmarks = async () => {
    const res = await fetch("http://localhost:5000/api/bookmarks");
    const data = await res.json();

    const blob = new Blob([JSON.stringify(data.bookmarks, null, 2)], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "bookmarks.json";
    a.click();
  };
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Ctrl + Enter → Focus Add Bookmark
      if (e.ctrlKey && e.key === "Enter") {
        e.preventDefault();
        document.getElementById("titleInput")?.focus();
      }

      // Ctrl + / → Focus Search
      if (e.ctrlKey && e.key === "/") {
        e.preventDefault();
        document.getElementById("searchInput")?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyPress);

    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, []);
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          Bookmark Manager
        </h1>
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <button
            onClick={exportBookmarks}
            className="bg-green-500 cursor-pointer hover:bg-green-600 text-white px-4 py-2 rounded-lg transition"
          >
            Export Bookmarks
          </button>

          <label className="bg-blue-500 cursor-pointer hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition">
            Import Bookmarks
            <input
              type="file"
              accept="application/json"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files[0];
                if (!file) return;

                const text = await file.text();
                const bookmarks = JSON.parse(text);

                for (let b of bookmarks) {
                  await fetch("http://localhost:5000/api/bookmarks", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(b),
                  });
                }

                window.location.reload();
              }}
            />
          </label>
        </div>
        {/* Search + Add Form */}
        <div className="bg-white p-4 rounded-xl shadow mb-8">
          <div className="flex flex-col md:flex-row gap-4 md:items-center">
            <SearchBar setSearch={setSearch} />

            <BookmarkForm reload={reload} />
          </div>
        </div>

        {/* Sidebar + Bookmarks */}
        <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-8">
          <CategorySidebar setCategory={setCategory} />

          <BookmarkList search={search} category={category} refresh={refresh} />
        </div>
      </div>
    </div>
  );
}
