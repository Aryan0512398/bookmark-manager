import { useState, useEffect } from "react";
import axios from "axios";

export default function BookmarkForm({ reload }) {

  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [categories, setCategories] = useState([]);

  const fetchCategories = () => {
    axios
      .get("http://localhost:5000/api/categories")
      .then((res) => setCategories(res.data.categories));
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    if (!title || !url) {
      alert("Title and URL are required");
      return;
    }

    try {
      new URL(url);
    } catch {
      alert("Invalid URL");
      return;
    }

    await axios.post("http://localhost:5000/api/bookmarks", {
      title,
      url,
      description,
      categoryId,
    });

    setTitle("");
    setUrl("");
    setDescription("");
    setCategoryId("");

    reload();
    fetchCategories(); 
  };

  return (
    <form onSubmit={submit} className="flex flex-wrap gap-3 w-full">

      <input
        id="titleInput"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border px-3 py-2 rounded-lg flex-1 min-w-45"
      />

      <input
        placeholder="URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="border px-3 py-2 rounded-lg flex-1 min-w-45"
      />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border px-3 py-2 rounded-lg flex-1 min-w-45"
      />

      <select
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}
        className="border px-3 py-2 rounded-lg min-w-40"
      >
        <option value="">Select Category</option>

        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}

      </select>

      <button className="bg-blue-600 text-white px-5 py-2 rounded-lg cursor-pointer">
        Add
      </button>

    </form>
  );
}