import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function seedPipeline() {
  try {
    // Create default pipeline stages
    const stages = [
      { name: "New", order: 1 },
      { name: "Contacted", order: 2 },
      { name: "Qualified", order: 3 },
      { name: "Proposal", order: 4 },
      { name: "Negotiation", order: 5 },
      { name: "Closed Won", order: 6 },
      { name: "Closed Lost", order: 7 }
    ];

    for (const stage of stages) {
      await prisma.pipelineStage.upsert({
        where: { name: stage.name },
        update: stage,
        create: stage
      });
    }

    console.log("Pipeline stages seeded successfully!");
  } catch (error) {
    console.error("Error seeding pipeline:", error);
  } finally {
    await prisma.$disconnect();
  }
}

seedPipeline();
