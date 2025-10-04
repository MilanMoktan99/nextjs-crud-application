"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export function EditTopicForm({
  id,
  title,
  description,
}: {
  id: string;
  title: string;
  description: string;
}) {

  const [newTitle, setNewTitle] = useState(title);
  const [newDescription, setNewDescription] = useState(description);

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:3000/api/topics/${id}`, {
        method: "PUT",
        headers: {
          "Content-type": "application/json"
        },
        body: JSON.stringify({newTitle, newDescription})
      });
      if(!res.ok) {
        throw new Error("Failed to update topic.");
      }
      router.refresh();
      router.push('/');
    } catch (error) {
      console.error("Error updating topic.", error);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
        <input
          onChange={e => setNewTitle(e.target.value)}
          value={newTitle}
          type="text"
          placeholder="Topic title"
          className="border px-4 py-2"
        />
        <textarea
          onChange={e => setNewDescription(e.target.value)}
          value={newDescription}
          placeholder="Topic description"
          rows={5}
          className="border px-4 py-2 resize-none"
        />
        <button type="submit" className="bg-green-500 text-white w-fit font-medium px-4 py-2 rounded-xl cursor-pointer">
          Update Topic
        </button>
      </form>
    </>
  );
}
