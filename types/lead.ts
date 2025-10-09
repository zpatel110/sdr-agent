import { JsonValue } from "@prisma/client/runtime/library";

export interface Lead {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  firstName?: string | null;
  lastName?: string | null;
  email?: string | null;
  company?: string | null;
  stage?: string | null;
  score?: number | null;
  properties?: JsonValue;
}

export interface ScoringRule {
  id: string;
  name: string;
  weight: number;
  enabled: boolean;
  condition: JsonValue;
}

export interface ScoreResult {
  score: number;
  breakdown: Record<string, number>;
}
