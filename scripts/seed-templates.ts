import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function seedTemplates() {
  try {
    // Create default message templates
    const templates = [
      {
        name: "Initial Outreach",
        subject: "Quick question about your business",
        content: `Hi {{firstName}},

I hope this email finds you well. I came across {{company}} and was impressed by your work in the industry.

I wanted to reach out because I've been helping similar companies streamline their operations and increase efficiency. Would you be open to a brief 15-minute conversation to discuss how we might be able to help {{company}}?

Best regards,
[Your Name]`
      },
      {
        name: "Follow-up",
        subject: "Following up on my previous email",
        content: `Hi {{firstName}},

I wanted to follow up on my previous email about potentially helping {{company}} streamline operations.

I understand you're busy, so I'll keep this brief. Would you be available for a quick 10-minute call this week to discuss how we might be able to help your team?

If now isn't the right time, I completely understand. Just let me know when would be better.

Best regards,
[Your Name]`
      },
      {
        name: "Meeting Confirmation",
        subject: "Confirming our meeting",
        content: `Hi {{firstName}},

Thank you for agreeing to meet with me. I'm looking forward to our conversation about how we can help {{company}}.

Just to confirm:
- Date: [Meeting Date]
- Time: [Meeting Time]
- Duration: 30 minutes
- Meeting Link: [Meeting Link]

I'll send you a calendar invite shortly. Please let me know if you need to reschedule.

Best regards,
[Your Name]`
      },
      {
        name: "Thank You",
        subject: "Thank you for your time",
        content: `Hi {{firstName}},

Thank you for taking the time to speak with me today. I really enjoyed our conversation about {{company}} and the challenges you're facing.

As discussed, I'll send over the proposal by [Date]. In the meantime, please don't hesitate to reach out if you have any questions.

I look forward to potentially working together.

Best regards,
[Your Name]`
      }
    ];

    for (const template of templates) {
      await prisma.messageTemplate.upsert({
        where: { name: template.name },
        update: template,
        create: template
      });
    }

    console.log("Message templates seeded successfully!");
  } catch (error) {
    console.error("Error seeding templates:", error);
  } finally {
    await prisma.$disconnect();
  }
}

seedTemplates();
