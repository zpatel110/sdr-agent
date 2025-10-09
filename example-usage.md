# Leads API Usage Examples

## API Endpoints

### 1. Create a Lead
```bash
POST /api/leads
Content-Type: application/json

{
  "email": "john@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "company": "Acme Corp",
  "stage": "new"
}
```

### 2. Get All Leads
```bash
GET /api/leads
```

### 3. Update a Lead
```bash
PUT /api/leads
Content-Type: application/json

{
  "id": "lead-uuid-here",
  "stage": "qualified",
  "company": "Updated Company"
}
```

### 4. Score a Lead
```bash
POST /api/leads/score
Content-Type: application/json

{
  "id": "lead-uuid-here"
}
```

## Scoring Rules Example

To create scoring rules, you can insert them directly into the database:

```sql
INSERT INTO "ScoringRule" (id, name, weight, enabled, condition) VALUES
('rule1', 'Has Email', 10, true, '{"if": [{"var": "email"}, true, false]}'),
('rule2', 'Has Company', 15, true, '{"if": [{"var": "company"}, true, false]}'),
('rule3', 'Is Qualified', 25, true, '{"==": [{"var": "stage"}, "qualified"]}'),
('rule4', 'Is Enterprise Company', 20, true, '{"==": [{"var": "company"}, "Enterprise Corp"]}');
```

## Scoring Engine Features

- **Flexible Conditions**: Uses jsonlogic for complex rule conditions
- **Weighted Scoring**: Each rule has a configurable weight
- **Rule Management**: Rules can be enabled/disabled
- **Score Breakdown**: Returns detailed breakdown of which rules applied
- **Automatic Updates**: Scores are saved back to the lead record

## Example Scoring Logic

The scoring engine evaluates rules like:
- If lead has email: +10 points
- If lead has company: +15 points  
- If lead stage is "qualified": +25 points
- If company is "Enterprise Corp": +20 points

Total possible score: 70 points
