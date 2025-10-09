import { scoreLead } from "../scoringEngine";

describe("scoreLead", () => {
  it("should calculate score correctly with enabled rules", () => {
    const lead = {
      email: "test@example.com",
      company: "Tech Corp",
      stage: "qualified"
    };

    const rules = [
      {
        id: "rule1",
        name: "Has Email",
        weight: 10,
        enabled: true,
        condition: { "if": [{ "var": "email" }, true, false] }
      },
      {
        id: "rule2", 
        name: "Has Company",
        weight: 15,
        enabled: true,
        condition: { "if": [{ "var": "company" }, true, false] }
      },
      {
        id: "rule3",
        name: "Is Qualified",
        weight: 25,
        enabled: true,
        condition: { "==": [{ "var": "stage" }, "qualified"] }
      },
      {
        id: "rule4",
        name: "Disabled Rule",
        weight: 100,
        enabled: false,
        condition: { "==": [{ "var": "stage" }, "qualified"] }
      }
    ];

    const result = scoreLead(lead, rules);

    expect(result.score).toBe(50); // 10 + 15 + 25
    expect(result.breakdown).toEqual({
      rule1: 10,
      rule2: 15,
      rule3: 25
    });
  });

  it("should return zero score for lead that matches no rules", () => {
    const lead = {
      email: "test@example.com",
      company: "Tech Corp",
      stage: "new"
    };

    const rules = [
      {
        id: "rule1",
        name: "Is Qualified",
        weight: 10,
        enabled: true,
        condition: { "==": [{ "var": "stage" }, "qualified"] }
      }
    ];

    const result = scoreLead(lead, rules);

    // The condition should be false since stage is "new", not "qualified"
    expect(result.score).toBe(0);
    expect(result.breakdown).toEqual({});
  });

  it("should only apply enabled rules", () => {
    const lead = {
      email: "test@example.com",
      company: "Tech Corp"
    };

    const rules = [
      {
        id: "rule1",
        name: "Has Email",
        weight: 10,
        enabled: true,
        condition: { "if": [{ "var": "email" }, true, false] }
      },
      {
        id: "rule2",
        name: "Disabled Rule",
        weight: 100,
        enabled: false,
        condition: { "!": { "var": "company" } }
      }
    ];

    const result = scoreLead(lead, rules);

    expect(result.score).toBe(10);
    expect(result.breakdown).toEqual({
      rule1: 10
    });
  });
});
