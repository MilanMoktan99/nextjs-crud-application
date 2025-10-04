"use client";

import { HiTrash } from "react-icons/hi";

export default function RemoveBtn({ id }: { id: string }) {
  const removeTopic = async () => {
    const confirmed = confirm("Are you sure?");

    if (!confirmed) return;

    try {
      const res = await fetch(`http://localhost:3000/api/topics?id=${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        throw new Error("Failed to delete topic.");
      }
      window.location.reload();
    } catch (error) {
      console.error("Error deleting topics", error);
    }
  };
  return (
    <>
      <button onClick={removeTopic} className="cursor-pointer">
        <HiTrash size={24} color="red" />
      </button>
    </>
  );
}
