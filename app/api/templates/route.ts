import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const templateSchema = z.object({
  name: z.string().min(1, "Template name is required"),
  subject: z.string().optional(),
  content: z.string().min(1, "Template content is required"),
});

export async function GET() {
  try {
    const templates = await prisma.messageTemplate.findMany({
      orderBy: { name: "asc" }
    });
    return NextResponse.json(templates);
  } catch (error) {
    console.error("Error fetching templates:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, subject, content } = templateSchema.parse(body);

    const template = await prisma.messageTemplate.create({
      data: {
        name,
        subject: subject || null,
        content
      }
    });

    return NextResponse.json(template);
  } catch (error) {
    console.error("Error creating template:", error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json({ 
        error: "Invalid request data", 
        details: error.issues 
      }, { status: 400 });
    }

    return NextResponse.json({ 
      error: "Internal server error" 
    }, { status: 500 });
  }
}
