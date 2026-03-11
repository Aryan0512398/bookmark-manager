import { useEffect, useState } from "react";
import axios from "axios";

export default function CategorySidebar({ setCategory }) {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/categories")
      .then((res) => setCategories(res.data.categories));
  }, []);

  const addCategory = async () => {
    if (!newCategory) return;

    await axios.post("http://localhost:5000/api/categories", {
      name: newCategory,
    });

    setNewCategory("");

    const res = await axios.get("http://localhost:5000/api/categories");
    setCategories(res.data.categories);
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow h-fit">
      <h2 className="font-semibold mb-4">Categories</h2>

      <div
        className="cursor-pointer hover:text-blue-600"
        onClick={() => setCategory(null)}
      >
        All
      </div>

      {categories.map((c) => (
        <div
          key={c.id}
          className="cursor-pointer mt-2 hover:text-blue-600"
          onClick={() => setCategory(c.id)}
        >
          <div className="flex justify-between">
            <span>{c.name}</span>

            <span className="text-xs bg-gray-100 px-2 rounded">
              {c.bookmarkCount || 0}
            </span>
          </div>{" "}
        </div>
      ))}
      <div className="mt-4 flex gap-2">
        <input
          placeholder="New category"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          className="border px-2 py-1 rounded w-full"
        />

        <button
          onClick={addCategory}
          className="bg-blue-500 text-white px-3 rounded cursor-pointer"
        >
          Add
        </button>
      </div>
    </div>
  );
}
