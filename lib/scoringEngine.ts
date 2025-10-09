import jsonLogic from "json-logic-js";
import { Lead, ScoreResult } from "@/types/lead";

interface ScoringRule {
  id: string;
  name: string;
  weight: number;
  enabled: boolean;
  condition: any; // eslint-disable-line @typescript-eslint/no-explicit-any
}

export function scoreLead(lead: Lead, rules: ScoringRule[]): ScoreResult {
  let total = 0;
  const breakdown: Record<string, number> = {};
  
  for (const rule of rules.filter(r => r.enabled)) {
    const result = jsonLogic.apply(rule.condition, lead);
    if (result) {
      total += rule.weight;
      breakdown[rule.id] = rule.weight;
    }
  }
  
  return { score: total, breakdown };
}
