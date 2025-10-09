import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { scoreLead } from "@/lib/scoringEngine";

export async function POST(request: NextRequest) {
  try {
    const { id } = await request.json();
    
    if (!id) {
      return NextResponse.json({ error: "Lead ID is required" }, { status: 400 });
    }
    
    const lead = await prisma.lead.findUnique({ where: { id } });
    if (!lead) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }
    
    const rules = await prisma.scoringRule.findMany({ where: { enabled: true } });
    const { score, breakdown } = scoreLead(lead, rules);
    
    await prisma.lead.update({ 
      where: { id }, 
      data: { 
        score, 
        properties: { 
          ...(lead.properties as Record<string, unknown> || {}), 
          breakdown 
        } 
      } 
    });
    
    return NextResponse.json({ score, breakdown });
  } catch (error) {
    console.error("Error scoring lead:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
