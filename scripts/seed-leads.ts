import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const sampleLeads = [
  {
    firstName: 'John',
    lastName: 'Smith',
    email: 'john.smith@techcorp.com',
    company: 'TechCorp Inc.',
    stage: 'Prospecting',
    score: 85
  },
  {
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@innovate.com',
    company: 'Innovate Solutions',
    stage: 'Qualified',
    score: 92
  },
  {
    firstName: 'Michael',
    lastName: 'Brown',
    email: 'michael.brown@startup.io',
    company: 'Startup.io',
    stage: 'Proposal',
    score: 78
  },
  {
    firstName: 'Emily',
    lastName: 'Davis',
    email: 'emily.davis@enterprise.com',
    company: 'Enterprise Systems',
    stage: 'Negotiation',
    score: 88
  },
  {
    firstName: 'David',
    lastName: 'Wilson',
    email: 'david.wilson@globaltech.com',
    company: 'GlobalTech',
    stage: 'Closed Won',
    score: 95
  },
  {
    firstName: 'Lisa',
    lastName: 'Anderson',
    email: 'lisa.anderson@cloudsoft.com',
    company: 'CloudSoft',
    stage: 'Prospecting',
    score: 72
  },
  {
    firstName: 'Robert',
    lastName: 'Taylor',
    email: 'robert.taylor@datacorp.com',
    company: 'DataCorp',
    stage: 'Qualified',
    score: 89
  },
  {
    firstName: 'Jennifer',
    lastName: 'Martinez',
    email: 'jennifer.martinez@fintech.com',
    company: 'FinTech Solutions',
    stage: 'Proposal',
    score: 81
  },
  {
    firstName: 'Christopher',
    lastName: 'Garcia',
    email: 'chris.garcia@retailplus.com',
    company: 'RetailPlus',
    stage: 'Negotiation',
    score: 76
  },
  {
    firstName: 'Amanda',
    lastName: 'Lee',
    email: 'amanda.lee@healthtech.com',
    company: 'HealthTech',
    stage: 'Closed Lost',
    score: 45
  }
];

const pipelineStages = [
  { name: 'Prospecting', order: 1 },
  { name: 'Qualified', order: 2 },
  { name: 'Proposal', order: 3 },
  { name: 'Negotiation', order: 4 },
  { name: 'Closed Won', order: 5 },
  { name: 'Closed Lost', order: 6 }
];

async function seedData() {
  try {
    console.log('🌱 Starting to seed database...');

    // Create pipeline stages
    console.log('📊 Creating pipeline stages...');
    for (const stage of pipelineStages) {
      await prisma.pipelineStage.upsert({
        where: { name: stage.name },
        update: stage,
        create: stage
      });
    }

    // Create sample leads
    console.log('👥 Creating sample leads...');
    for (const lead of sampleLeads) {
      await prisma.lead.create({
        data: lead
      });
    }

    console.log('✅ Database seeded successfully!');
    console.log(`📈 Created ${pipelineStages.length} pipeline stages`);
    console.log(`👥 Created ${sampleLeads.length} sample leads`);
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

seedData();
