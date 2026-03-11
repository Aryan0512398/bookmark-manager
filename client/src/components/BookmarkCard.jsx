import { useState } from "react";
import axios from "axios";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

export default function BookmarkCard({ bookmark, refresh }) {

  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(bookmark.title);
  const [clicks, setClicks] = useState(bookmark.clicks || 0);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition
  } = useSortable({ id: bookmark.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  };

  const handleClick = async () => {
    await axios.post(`http://localhost:5000/api/bookmarks/click/${bookmark.id}`);
    setClicks(clicks + 1);
  };

  const updateBookmark = async () => {
    await axios.put(`http://localhost:5000/api/bookmarks/${bookmark.id}`, {
      ...bookmark,
      title,
    });

    setEditing(false);
    refresh();
  };

  const deleteBookmark = async () => {
    await axios.delete(`http://localhost:5000/api/bookmarks/${bookmark.id}`);
    refresh();
  };

  const domain = new URL(bookmark.url).hostname;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition w-full"
    >

      {/* Drag Handle */}
      <div {...listeners} className="cursor-grab text-gray-400 mb-2">
        ☰ Drag
      </div>

      <div className="flex items-center gap-3 mb-2">

        <img
          src={`https://www.google.com/s2/favicons?domain=${domain}&sz=32`}
          alt="icon"
          className="w-6 h-6"
        />

        {editing ? (
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border px-2 py-1 rounded"
          />
        ) : (
          <h3 className="font-semibold text-gray-800">
            {bookmark.title}
          </h3>
        )}

      </div>

      <a
        href={bookmark.url}
        target="_blank"
        onClick={handleClick}
        className="text-blue-500 text-sm break-all hover:underline"
      >
        {bookmark.url}
      </a>

      <p className="text-xs ml-4 bg-blue-100 text-blue-600 inline-block px-2 py-1 rounded mt-1">
        👁 {clicks} visits
      </p>

      <p className="text-gray-500 text-sm mt-2">
        {bookmark.description}
      </p>

      <p className="text-xs bg-gray-100 inline-block px-2 py-1 rounded mt-2">
        Category {bookmark.categoryId}
      </p>

      <div className="flex gap-3 mt-3">

        <button
          onClick={deleteBookmark}
          className="text-red-500 text-sm hover:underline cursor-pointer"
        >
          Delete
        </button>

        <button
          onClick={() => setEditing(true)}
          className="text-blue-500 text-sm hover:underline cursor-pointer"
        >
          Edit
        </button>

        <button
          onClick={updateBookmark}
          className="text-green-500 text-sm cursor-pointer"
        >
          Save
        </button>

      </div>

    </div>
  );
}