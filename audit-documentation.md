# Audit Log System

## Overview
The audit log system provides comprehensive tracking of all changes to leads and messages, creating a complete audit trail for compliance and debugging purposes.

## Features

### Automatic Logging
- **Lead Changes**: All CREATE and UPDATE operations on leads
- **Message Changes**: All CREATE operations on messages
- **Before/After States**: Complete snapshots of data before and after changes
- **Timestamp Tracking**: Precise timing of all operations
- **Entity Tracking**: Clear identification of what was changed

### Audit Log Model
```sql
model AuditLog {
  id        String   @id @default(uuid())
  entity    String   -- "Lead" or "Message"
  entityId  String   -- ID of the changed entity
  action    String   -- "CREATE", "UPDATE", "DELETE"
  before    Json?    -- State before change
  after     Json?    -- State after change
  createdAt DateTime @default(now())
}
```

## API Endpoints

### Get Audit Logs
```bash
GET /api/audit
```

**Query Parameters:**
- `limit` - Number of logs to return (default: 100, max: 1000)
- `entity` - Filter by entity type ("Lead" or "Message")
- `entityId` - Filter by specific entity ID

**Response:**
```json
{
  "logs": [
    {
      "id": "uuid",
      "entity": "Lead",
      "entityId": "lead-uuid",
      "action": "UPDATE",
      "before": { "stage": "New", "score": null },
      "after": { "stage": "Contacted", "score": 75 },
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "count": 1,
  "hasMore": false
}
```

## Usage

### Accessing Audit Logs
1. Navigate to `/audit` in the application
2. Use filters to narrow down results
3. View detailed before/after states
4. Track all changes to leads and messages

### Filtering Options
- **Entity Type**: Filter by Lead or Message changes
- **Entity ID**: Track changes to a specific lead or message
- **Time Range**: View recent changes (default: last 100)

### Audit Log Details
- **Entity**: What type of object was changed
- **Action**: What operation was performed
- **Before State**: Complete data before the change
- **After State**: Complete data after the change
- **Timestamp**: When the change occurred

## Technical Implementation

### Audit Functions
```typescript
// Log any audit event
logAudit(entity: string, entityId: string, action: string, before?: unknown, after?: unknown)

// Log lead changes
logLeadChange(action: string, leadId: string, before?: unknown, after?: unknown)

// Log message changes
logMessageChange(action: string, messageId: string, before?: unknown, after?: unknown)
```

### Integration Points
- **Lead API**: Automatic logging on CREATE and UPDATE operations
- **Message API**: Automatic logging on CREATE operations
- **Error Handling**: Audit logging failures don't break main operations

### Data Storage
- **JSON Fields**: Before and after states stored as JSON
- **Deep Cloning**: Prevents reference issues with object mutations
- **Error Resilience**: Audit failures are logged but don't affect main operations

## Audit Trail Examples

### Lead Creation
```json
{
  "entity": "Lead",
  "entityId": "lead-123",
  "action": "CREATE",
  "before": null,
  "after": {
    "id": "lead-123",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "company": "Acme Corp",
    "stage": "New",
    "score": null
  }
}
```

### Lead Update
```json
{
  "entity": "Lead",
  "entityId": "lead-123",
  "action": "UPDATE",
  "before": {
    "stage": "New",
    "score": null
  },
  "after": {
    "stage": "Contacted",
    "score": 75
  }
}
```

### Message Creation
```json
{
  "entity": "Message",
  "entityId": "msg-456",
  "action": "CREATE",
  "before": null,
  "after": {
    "id": "msg-456",
    "leadId": "lead-123",
    "body": "Hello John, following up on our conversation.",
    "subject": "Follow-up",
    "status": "SENT",
    "sentAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## Compliance & Security

### Data Privacy
- **Sensitive Data**: Audit logs may contain personal information
- **Retention**: Consider data retention policies
- **Access Control**: Restrict access to audit logs

### Performance Considerations
- **Log Volume**: Monitor database size as logs accumulate
- **Query Performance**: Index on entity, entityId, and createdAt
- **Cleanup**: Implement log rotation or archival strategies

### Monitoring
- **Log Volume**: Track number of audit entries
- **Error Rates**: Monitor audit logging failures
- **Performance**: Watch for impact on main operations

## Customization

### Adding New Entities
1. Update audit functions to support new entity types
2. Integrate logging into new entity operations
3. Update audit log viewer to handle new entity types

### Custom Actions
- **Business Actions**: Log custom business events
- **User Actions**: Track user-specific operations
- **System Events**: Log system-level changes

### Advanced Filtering
- **Date Ranges**: Filter by time periods
- **User Filtering**: Track changes by specific users
- **Action Filtering**: Filter by specific action types

## Testing

### Manual Testing
```bash
# Test audit logging
npx tsx scripts/test-audit.ts
```

### API Testing
```bash
# Get all audit logs
curl http://localhost:3000/api/audit

# Filter by entity
curl "http://localhost:3000/api/audit?entity=Lead"

# Filter by entity ID
curl "http://localhost:3000/api/audit?entityId=lead-123"
```

The audit system provides complete visibility into all data changes, ensuring compliance and enabling effective debugging and monitoring of the SDR system.
