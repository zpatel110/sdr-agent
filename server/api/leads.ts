import { prisma } from "@/lib/prisma";
import { scoreLead } from "@/lib/scoringEngine";
import { z } from "zod";

export async function GET(req: Request) {
  const leads = await prisma.lead.findMany();
  return Response.json(leads);
}

export async function POST(req: Request) {
  const data = await req.json();
  const leadSchema = z.object({ 
    email: z.string().email(), 
    company: z.string().optional(),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    stage: z.string().optional()
  });
  const parsed = leadSchema.parse(data);
  const lead = await prisma.lead.create({ data: parsed });
  return Response.json(lead);
}

export async function PUT(req: Request) {
  const data = await req.json();
  const { id, ...update } = data;
  const lead = await prisma.lead.update({ where: { id }, data: update });
  return Response.json(lead);
}

export async function POST_score(req: Request) {
  const { id } = await req.json();
  const lead = await prisma.lead.findUnique({ where: { id } });
  if (!lead) {
    return Response.json({ error: "Lead not found" }, { status: 404 });
  }
  
  const rules = await prisma.scoringRule.findMany({ where: { enabled: true } });
  const { score, breakdown } = scoreLead(lead, rules);
  
  await prisma.lead.update({ 
    where: { id }, 
    data: { 
      score, 
      properties: { 
        ...(lead.properties as any || {}), 
        breakdown 
      } 
    } 
  });
  
  return Response.json({ score, breakdown });
}
