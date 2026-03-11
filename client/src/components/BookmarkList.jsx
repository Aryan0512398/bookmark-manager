import { useEffect, useState } from "react";
import axios from "axios";

import {
  DndContext,
  closestCenter
} from "@dnd-kit/core";

import {
  arrayMove,
  SortableContext,
  rectSortingStrategy
} from "@dnd-kit/sortable";

import BookmarkCard from "./BookmarkCard";

export default function BookmarkList({ search, category, refresh }) {

  const [bookmarks, setBookmarks] = useState([]);

  const fetchBookmarks = () => {

    let url = "http://localhost:5000/api/bookmarks";

    const params = [];

    if (search) params.push(`search=${search}`);
    if (category) params.push(`category=${category}`);

    if (params.length > 0) {
      url += "?" + params.join("&");
    }

    axios.get(url).then((res) => {
      setBookmarks(res.data.bookmarks);
    });

  };

  const handleDragEnd = (event) => {

    const { active, over } = event;

    if (!over || active.id === over.id) return;

    setBookmarks((items) => {

      const oldIndex = items.findIndex(i => i.id === active.id);
      const newIndex = items.findIndex(i => i.id === over.id);

      return arrayMove(items, oldIndex, newIndex);

    });

  };

  useEffect(() => {
    fetchBookmarks();
  }, [search, category, refresh]);

  if (bookmarks.length === 0) {
    return (
      <div className="text-center mt-20 text-gray-400">
        <p className="text-lg">No bookmarks yet</p>
        <p className="text-sm">Add your first bookmark above 🚀</p>
      </div>
    );
  }

  return (

    <DndContext
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >

      <SortableContext
        items={bookmarks.map(b => b.id)}
        strategy={rectSortingStrategy}
      >

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {bookmarks.map((b) => (
            <BookmarkCard
              key={b.id}
              bookmark={b}
              refresh={fetchBookmarks}
            />
          ))}

        </div>

      </SortableContext>

    </DndContext>

  );
}