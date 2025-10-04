import { EditTopicForm } from "@/components/EditTopicForm";

const findTopicById = async (id: string) => {
    try {
        const res = await fetch(`http://localhost:3000/api/topics/${id}`, {
            cache: "no-store",
        });
        if(!res.ok) {
            throw new Error("Failed to update topic");
        }
        return res.json();
    } catch (error) {
        console.error("Error updating topics.", error);
    }
}

export default async function EditTopic({ params }: {params: Promise<{id: string}>}) {
  const { id } = await params;
  const { topic } = await findTopicById(id);
  const {title, description} = topic;

  return (
    <>
      <EditTopicForm id={id} title={title} description={description} />
    </>
  );
}
