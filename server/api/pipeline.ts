import { prisma } from "@/lib/prisma";

export async function GET() {
  const stages = await prisma.pipelineStage.findMany({ orderBy: { order: "asc" } });
  return Response.json(stages);
}

export async function POST(req: Request) {
  const data = await req.json();
  const stage = await prisma.pipelineStage.create({ data });
  return Response.json(stage);
}
