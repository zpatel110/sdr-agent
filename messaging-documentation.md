# Message Templates, Composer & Send Flow

## Overview
The messaging system provides a complete solution for sending messages to leads with template support and simulated delivery.

## Features

### Message Composer
- **Lead Selection**: Choose from available leads
- **Message Composition**: Subject and body fields
- **Template Support**: Pre-built message templates
- **Real-time Validation**: Form validation and error handling
- **Success Feedback**: Confirmation when messages are sent

### Message Templates
- **Pre-built Templates**: Common sales message templates
- **Template Management**: Create, view, and manage templates
- **Variable Support**: Templates support lead data variables
- **API Access**: Full CRUD operations for templates

### Simulated Send Flow
- **Database Records**: All messages are stored in the database
- **Status Tracking**: Messages have status (PENDING, SENT)
- **Timestamp Tracking**: Records when messages were sent
- **Simulated Delivery**: Console logging for testing

## Database Schema

### MessageTemplate
```sql
model MessageTemplate {
  id      String  @id @default(uuid())
  name    String  @unique
  subject String?
  content String
}
```

### Message
```sql
model Message {
  id        String   @id @default(uuid())
  leadId    String
  body      String
  subject   String?
  status    String   @default("PENDING")
  sentAt    DateTime?
}
```

## API Endpoints

### Send Message
```bash
POST /api/messages/send
Content-Type: application/json

{
  "leadId": "lead-uuid",
  "body": "Message content",
  "subject": "Optional subject"
}
```

### Message Templates
```bash
# Get all templates
GET /api/templates

# Create template
POST /api/templates
Content-Type: application/json

{
  "name": "Template Name",
  "subject": "Optional Subject",
  "content": "Template content with {{variables}}"
}
```

## Usage

### Accessing Messages
1. Navigate to `/messages` in the application
2. Select a lead from the list
3. Compose and send a message
4. View message templates for reference

### Setting Up Templates
1. Use the seed script to create default templates:
   ```bash
   npx tsx scripts/seed-templates.ts
   ```

2. Or create templates via the API

### Sending Messages
1. Select a lead from the leads list
2. Enter subject (optional) and message body
3. Click "Send Message"
4. Confirmation appears when message is sent

## Template Variables

Templates support the following variables:
- `{{firstName}}` - Lead's first name
- `{{lastName}}` - Lead's last name
- `{{company}}` - Lead's company
- `{{email}}` - Lead's email

## Technical Implementation

### Components
- **MessageComposer**: Main message composition component
- **MessagesPage**: Full messaging interface
- **Lead Selection**: Interactive lead picker

### State Management
- **React Query**: Data fetching and caching
- **Form State**: Local state for message composition
- **Error Handling**: Comprehensive error states

### API Features
- **Input Validation**: Zod schema validation
- **Error Responses**: Detailed error messages
- **Status Tracking**: Message status management
- **Simulated Delivery**: Console logging for testing

## Message Flow

1. **Lead Selection**: User selects a lead from the list
2. **Message Composition**: User enters subject and body
3. **Validation**: Form validates required fields
4. **API Call**: Message sent to `/api/messages/send`
5. **Database Storage**: Message record created with SENT status
6. **Simulation**: Console log shows simulated delivery
7. **Confirmation**: UI shows success message

## Customization

### Adding New Templates
1. Create via API or database directly
2. Use variable placeholders for personalization
3. Templates appear automatically in the UI

### Message Status
- **PENDING**: Message created but not sent
- **SENT**: Message successfully sent
- **FAILED**: Message delivery failed (future feature)

### Styling
- Uses Tailwind CSS for responsive design
- Customizable form styles and colors
- Professional message composition interface
