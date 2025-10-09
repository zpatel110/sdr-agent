import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    // Count only messages that have been sent
    const count = await prisma.message.count({ where: { status: "SENT" } });
    return NextResponse.json({ count });
  } catch (error) {
    console.error("Error fetching messages count:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}


