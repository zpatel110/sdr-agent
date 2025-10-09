import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { logLeadChange } from "@/lib/audit";

export async function GET() {
  try {
    const leads = await prisma.lead.findMany();
    return NextResponse.json(leads);
  } catch (error) {
    console.error("Error fetching leads:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const leadSchema = z.object({ 
      email: z.string().email(), 
      company: z.string().optional(),
      firstName: z.string().optional(),
      lastName: z.string().optional(),
      stage: z.string().optional()
    });
    const parsed = leadSchema.parse(data);
    const lead = await prisma.lead.create({ data: parsed });
    
    // Log audit trail
    await logLeadChange("CREATE", lead.id, null, lead);
    
    return NextResponse.json(lead);
  } catch (error) {
    console.error("Error creating lead:", error);
    return NextResponse.json({ error: "Invalid data or server error" }, { status: 400 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const data = await request.json();
    const { id, ...update } = data;
    
    if (!id) {
      return NextResponse.json({ error: "Lead ID is required" }, { status: 400 });
    }
    
    // Get the current lead data for audit trail
    const beforeLead = await prisma.lead.findUnique({ where: { id } });
    if (!beforeLead) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }
    
    const lead = await prisma.lead.update({ where: { id }, data: update });
    
    // Log audit trail
    await logLeadChange("UPDATE", lead.id, beforeLead, lead);
    
    return NextResponse.json(lead);
  } catch (error) {
    console.error("Error updating lead:", error);
    return NextResponse.json({ error: "Lead not found or server error" }, { status: 404 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');
    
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
