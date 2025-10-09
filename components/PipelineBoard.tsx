"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { DndContext, closestCenter, DragEndEvent, DragStartEvent, DragOverlay } from "@dnd-kit/core";
import { SortableContext, rectSortingStrategy, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useState } from "react";

interface PipelineStage {
  id: string;
  name: string;
  order: number;
}

interface Lead {
  id: string;
  firstName?: string | null;
  lastName?: string | null;
  email?: string | null;
  company?: string | null;
  stage?: string | null;
  score?: number | null;
}

function DraggableLead({ lead }: { lead: Lead }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: lead.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`bg-gray-50 border border-gray-200 rounded-lg p-3 cursor-move hover:shadow-md transition-shadow ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      <div className="font-medium text-sm">
        {lead.firstName} {lead.lastName}
      </div>
      <div className="text-xs text-gray-600 mt-1">
        {lead.email}
      </div>
      {lead.company && (
        <div className="text-xs text-gray-500 mt-1">
          {lead.company}
        </div>
      )}
      {lead.score && (
        <div className="text-xs text-blue-600 mt-1 font-medium">
          Score: {lead.score}
        </div>
      )}
    </div>
  );
}

export default function PipelineBoard() {
  const queryClient = useQueryClient();
  const [activeId, setActiveId] = useState<string | null>(null);
  
  const { data: stages, isLoading: stagesLoading } = useQuery({
    queryKey: ["stages"],
    queryFn: async () => {
      const response = await fetch("/api/pipeline");
      if (!response.ok) throw new Error("Failed to fetch stages");
      return response.json() as Promise<PipelineStage[]>;
    }
  });

  const { data: leads, isLoading: leadsLoading } = useQuery({
    queryKey: ["leads"],
    queryFn: async () => {
      const response = await fetch("/api/leads");
      if (!response.ok) throw new Error("Failed to fetch leads");
      return response.json() as Promise<Lead[]>;
    }
  });

  const updateLeadMutation = useMutation({
    mutationFn: async ({ leadId, stage }: { leadId: string; stage: string }) => {
      const response = await fetch("/api/leads", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: leadId, stage })
      });
      if (!response.ok) throw new Error("Failed to update lead");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leads"] });
    }
  });

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    setActiveId(null);
    
    if (!over || !stages) return;
    
    const leadId = active.id as string;
    const newStageId = over.id as string;
    const newStage = stages.find(stage => stage.id === newStageId);
    
    if (newStage) {
      updateLeadMutation.mutate({ leadId, stage: newStage.name });
    }
  };

  const getLeadsForStage = (stageName: string) => {
    if (!leads) return [];
    return leads.filter(lead => lead.stage === stageName);
  };

  const getActiveLead = () => {
    if (!activeId || !leads) return null;
    return leads.find(lead => lead.id === activeId);
  };

  if (stagesLoading || leadsLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-lg">Loading pipeline...</div>
      </div>
    );
  }

  return (
    <DndContext 
      collisionDetection={closestCenter} 
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
        {stages?.map(stage => {
          const stageLeads = getLeadsForStage(stage.name);
          
          return (
            <div key={stage.id} id={stage.id} className="bg-white rounded-lg shadow-md p-4 min-h-[400px]">
              <h3 className="font-semibold text-lg mb-4 text-gray-800 border-b pb-2">
                {stage.name}
                <span className="ml-2 text-sm text-gray-500">({stageLeads.length})</span>
              </h3>
              
              <SortableContext items={stageLeads.map(lead => lead.id)} strategy={rectSortingStrategy}>
                <div className="space-y-2">
                  {stageLeads.map(lead => (
                    <DraggableLead key={lead.id} lead={lead} />
                  ))}
                </div>
              </SortableContext>
            </div>
          );
        })}
      </div>
      
      <DragOverlay>
        {activeId ? (
          <div className="bg-white border-2 border-blue-500 rounded-lg p-3 shadow-lg">
            {(() => {
              const activeLead = getActiveLead();
              return activeLead ? (
                <>
                  <div className="font-medium text-sm">
                    {activeLead.firstName} {activeLead.lastName}
                  </div>
                  <div className="text-xs text-gray-600 mt-1">
                    {activeLead.email}
                  </div>
                  {activeLead.company && (
                    <div className="text-xs text-gray-500 mt-1">
                      {activeLead.company}
                    </div>
                  )}
                  {activeLead.score && (
                    <div className="text-xs text-blue-600 mt-1 font-medium">
                      Score: {activeLead.score}
                    </div>
                  )}
                </>
              ) : null;
            })()}
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
