# Pipeline Stages & Kanban UI

## Overview
The pipeline feature provides a drag-and-drop Kanban board for managing leads through different sales stages.

## Features

### Pipeline Stages
- **Database Model**: `PipelineStage` with id, name, and order fields
- **Default Stages**: New, Contacted, Qualified, Proposal, Negotiation, Closed Won, Closed Lost
- **Ordered Display**: Stages are displayed in order based on the `order` field

### Drag & Drop Functionality
- **Lead Movement**: Drag leads between pipeline stages
- **Real-time Updates**: Lead stage is updated via API call when dropped
- **Visual Feedback**: Hover effects and smooth transitions
- **Responsive Design**: Works on desktop and mobile devices

### API Endpoints

#### Get Pipeline Stages
```bash
GET /api/pipeline
```
Returns all pipeline stages ordered by the `order` field.

#### Create Pipeline Stage
```bash
POST /api/pipeline
Content-Type: application/json

{
  "name": "New Stage",
  "order": 8
}
```

#### Update Lead Stage
```bash
PUT /api/leads
Content-Type: application/json

{
  "id": "lead-uuid",
  "stage": "Qualified"
}
```

## Usage

### Accessing the Pipeline
1. Navigate to `/pipeline` in the application
2. The pipeline board displays all stages with their leads
3. Drag leads between stages to update their status

### Setting Up Pipeline Stages
1. Use the seed script to create default stages:
   ```bash
   npx tsx scripts/seed-pipeline.ts
   ```

2. Or create stages manually via the API

### Lead Management
- Leads are automatically grouped by their current stage
- Each lead card shows: name, email, company, and score
- Drag and drop updates the lead's stage in the database
- Changes are reflected immediately in the UI

## Technical Implementation

### Components
- **PipelineBoard**: Main drag-and-drop board component
- **DndContext**: Handles drag and drop events
- **SortableContext**: Manages sortable items within stages

### State Management
- **React Query**: For data fetching and caching
- **Mutations**: For updating lead stages
- **Real-time Updates**: Automatic refetching after mutations

### Database Schema
```sql
model PipelineStage {
  id    String @id @default(uuid())
  name  String @unique
  order Int
}
```

## Customization

### Adding New Stages
1. Create via API or database directly
2. Ensure unique names and proper ordering
3. Stages will appear automatically in the UI

### Styling
- Uses Tailwind CSS for responsive design
- Customizable card styles and colors
- Hover effects and transitions

### Lead Display
- Shows essential lead information
- Displays lead score if available
- Responsive card layout
