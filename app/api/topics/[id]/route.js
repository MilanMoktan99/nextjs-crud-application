import { NextResponse } from "next/server";
import connectMongodb from "@/libs/mongodb";
import Topic from "@/models/topic";

export async function PUT(req, { params }) {
  try {
    const { id } = await params;
    const { newTitle: title, newDescription: description } = await req.json();
    await connectMongodb();
    await Topic.findByIdAndUpdate(id, { title, description });
    return NextResponse.json(
      { message: "Data updated successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Unable to update data.", error);
    return NextResponse.json(
      { message: "Unable to update data." },
      { status: 500 }
    );
  }
}

export async function GET(req, { params }) {
  try {
    const { id } = await params;
    await connectMongodb();
    const topic = await Topic.findOne({ _id: id });
    return NextResponse.json({ topic }, { status: 200 });
  } catch (error) {
    console.error("Failed to fetch data.", error);
    return NextResponse.json(
      { message: "Failed to fetch data." },
      { status: 500 }
    );
  }
}
