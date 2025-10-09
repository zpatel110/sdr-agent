import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    return NextResponse.json({ 
      user: session.user,
      message: "Successfully authenticated" 
    });
  } catch (error) {
    console.error("Error in /api/me:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
