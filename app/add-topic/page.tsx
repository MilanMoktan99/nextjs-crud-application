"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddTopic() {
  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(!title || !description) {
      alert("Title and decription is needed");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/api/topics", {
        method: "POST",
        headers: {
          "Content-type": "application/json"
        },
        body: JSON.stringify({title, description})
      });
      if(res.ok) {
        router.push("/");
      } else {
        throw new Error("Failed to create a topic.");
      }
    } catch (error) {
      console.error("Failed to create topic.", error);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
        <input 
          onChange={(e) => setTitle(e.target.value)}
          value={title}
          type="text"
          placeholder="Topic title"
          className="border px-4 py-2"
        />
        <textarea
          onChange={(e) => setDescription(e.target.value)}
          value={description}
          placeholder="Topic description"
          rows={5}
          className="border px-4 py-2 resize-none"
        />
        <button type="submit" className="bg-green-500 text-white w-fit font-medium px-4 py-2 rounded-xl cursor-pointer">
          Add Topic
        </button>
      </form>
    </>
  );
}
