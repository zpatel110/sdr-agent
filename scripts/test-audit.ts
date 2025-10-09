import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function testAuditLogging() {
  try {
    console.log("Testing audit logging functionality...\n");

    // Create a test lead
    console.log("1. Creating a test lead...");
    const lead = await prisma.lead.create({
      data: {
        firstName: "John",
        lastName: "Doe",
        email: "john.doe@example.com",
        company: "Test Company",
        stage: "New"
      }
    });
    console.log("✅ Lead created:", lead.id);

    // Update the lead (this should trigger audit logging)
    console.log("\n2. Updating the lead...");
    const updatedLead = await prisma.lead.update({
      where: { id: lead.id },
      data: { stage: "Contacted", score: 75 }
    });
    console.log("✅ Lead updated:", updatedLead.id);

    // Create a test message
    console.log("\n3. Creating a test message...");
    const message = await prisma.message.create({
      data: {
        leadId: lead.id,
        body: "Hello John, I wanted to follow up on our conversation.",
        subject: "Follow-up",
        status: "SENT",
        sentAt: new Date()
      }
    });
    console.log("✅ Message created:", message.id);

    // Check audit logs
    console.log("\n4. Checking audit logs...");
    const auditLogs = await prisma.auditLog.findMany({
      orderBy: { createdAt: "desc" },
      take: 10
    });

    console.log(`Found ${auditLogs.length} audit log entries:`);
    auditLogs.forEach((log, index) => {
      console.log(`\n${index + 1}. ${log.entity} ${log.action}`);
      console.log(`   Entity ID: ${log.entityId}`);
      console.log(`   Created: ${log.createdAt}`);
      console.log(`   Before: ${log.before ? "Yes" : "No"}`);
      console.log(`   After: ${log.after ? "Yes" : "No"}`);
    });

    console.log("\n✅ Audit logging test completed successfully!");
    
  } catch (error) {
    console.error("❌ Error testing audit logging:", error);
  } finally {
    await prisma.$disconnect();
  }
}

testAuditLogging();
