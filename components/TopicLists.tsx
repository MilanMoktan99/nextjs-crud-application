import Link from "next/link";
import { HiPencilAlt, HiTrash } from "react-icons/hi";
import RemoveBtn from "./RemoveBtn";

const getTopics = async () => {
  try {
    const res = await fetch("http://localhost:3000/api/topics", {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("failed to fetch data.");
    return await res.json();
  } catch (error) {
    console.error("failed to fetch data.", error);
  }
};

export default async function TopicLists() {
  const { topics } = await getTopics();
  return (
    <>
      {topics.map((t: {
        _id: string,
        title: string,
        description: string
      }) => (
        <div key={t._id} className="border border-slate-300 p-4 mt-4 flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold">{t.title}</h2>
            <div>{t.description}</div>
          </div>
          <div className="flex gap-2">
            <RemoveBtn id={t._id} />
            <Link href={`/edit-topic/${t._id}`}>
              <HiPencilAlt size={24} />
            </Link>
          </div>
        </div>
      ))}
    </>
  );
}
