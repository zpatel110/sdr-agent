import { prisma } from "./prisma";

export async function logAudit(
  entity: string,
  entityId: string,
  action: string,
  before?: unknown,
  after?: unknown
) {
  try {
    await prisma.auditLog.create({
      data: {
        entity,
        entityId,
        action,
        before: before ? JSON.parse(JSON.stringify(before)) : null,
        after: after ? JSON.parse(JSON.stringify(after)) : null,
      },
    });
  } catch (error) {
    console.error("Failed to log audit:", error);
    // Don't throw error to avoid breaking the main operation
  }
}

export async function logLeadChange(
  action: string,
  leadId: string,
  before?: unknown,
  after?: unknown
) {
  await logAudit("Lead", leadId, action, before, after);
}

export async function logMessageChange(
  action: string,
  messageId: string,
  before?: unknown,
  after?: unknown
) {
  await logAudit("Message", messageId, action, before, after);
}
