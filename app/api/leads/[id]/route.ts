import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { logLeadChange } from "@/lib/audit";

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    if (!id) {
      return NextResponse.json({ error: "Lead ID is required" }, { status: 400 });
    }
    
    // Get the current lead data for audit trail
    const beforeLead = await prisma.lead.findUnique({ where: { id } });
    if (!beforeLead) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }
    
    await prisma.lead.delete({ where: { id } });
    
    // Log audit trail
    await logLeadChange("DELETE", id, beforeLead, null);
    
    return NextResponse.json({ message: "Lead deleted successfully" });
  } catch (error) {
    console.error("Error deleting lead:", error);
    return NextResponse.json({ error: "Lead not found or server error" }, { status: 404 });
  }
}
