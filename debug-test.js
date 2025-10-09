const jsonLogic = require("json-logic-js");

const lead = {
  email: "test@example.com",
  company: "Tech Corp",
  stage: "qualified"
};

const condition1 = { "!": { "var": "email" } };
const condition2 = { "!": { "var": "company" } };
const condition3 = { "==": [{ "var": "stage" }, "qualified"] };

console.log("Lead:", lead);
console.log("Condition1 (!email):", condition1, "Result:", jsonLogic.apply(condition1, lead));
console.log("Condition2 (!company):", condition2, "Result:", jsonLogic.apply(condition2, lead));
console.log("Condition3 (stage==qualified):", condition3, "Result:", jsonLogic.apply(condition3, lead));
