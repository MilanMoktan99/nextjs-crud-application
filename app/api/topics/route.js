import connectMongodb from "@/libs/mongodb";
import Topic from "@/models/topic";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { title, description } = await req.json();
    await connectMongodb();
    await Topic.create({ title, description });
    return NextResponse.json({ message: "Topic created" }, { status: 201 });
  } catch (error) {
    console.error("Error Creating Topic: ", error);
    return NextResponse.json(
      { message: "Failed to create topic." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectMongodb();
    const topics = await Topic.find();
    return NextResponse.json({topics});
  } catch (error) {
    console.error("Failed to get data", error);
    return NextResponse.json({ message: "Unable to fetch data." }, { status: 500 });
  }
}

export async function DELETE(req) {
    try {
        const id = req.nextUrl.searchParams.get("id");
        await connectMongodb();
        await Topic.findByIdAndDelete(id);
        return NextResponse.json({ message: "Topic Deleted successfully." }, {status: 200});
    } catch (error) {
        console.error("Failed to delete tasks.", error);
        return NextResponse.json({message: "Failed to delete task."}, {status: 501});
    }
}

