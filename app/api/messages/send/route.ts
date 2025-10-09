import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { logMessageChange } from "@/lib/audit";

const sendMessageSchema = z.object({
  leadId: z.string().uuid(),
  body: z.string().min(1, "Message body is required"),
  subject: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { leadId, body: messageBody, subject } = sendMessageSchema.parse(body);

    // Verify lead exists
    const lead = await prisma.lead.findUnique({
      where: { id: leadId }
    });

    if (!lead) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    // Create message record
    const message = await prisma.message.create({
      data: {
        leadId,
        body: messageBody,
        subject: subject || null,
        status: "SENT",
        sentAt: new Date()
      }
    });

    // Log audit trail
    await logMessageChange("CREATE", message.id, null, message);

    // Simulated delivery
    console.log("Simulated send:", {
      leadId,
      leadEmail: lead.email,
      subject: subject || "No Subject",
      body: messageBody.substring(0, 100) + "..."
    });

    return NextResponse.json({
      message: "Message sent successfully",
      messageId: message.id,
      sentAt: message.sentAt
    });
  } catch (error) {
    console.error("Error sending message:", error);
    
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
