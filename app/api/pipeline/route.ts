import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const stages = await prisma.pipelineStage.findMany({ orderBy: { order: "asc" } });
    return NextResponse.json(stages);
  } catch (error) {
    console.error("Error fetching pipeline stages:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const stage = await prisma.pipelineStage.create({ data });
    return NextResponse.json(stage);
  } catch (error) {
    console.error("Error creating pipeline stage:", error);
    return NextResponse.json({ error: "Invalid data or server error" }, { status: 400 });
  }
}
