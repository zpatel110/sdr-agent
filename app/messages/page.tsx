"use client";

import { useState } from "react";
import { useQuery, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import MessageComposer from "@/components/MessageComposer";
import Link from "next/link";

interface Lead {
  id: string;
  firstName?: string | null;
  lastName?: string | null;
  email?: string | null;
  company?: string | null;
  stage?: string | null;
  score?: number | null;
}

interface Message {
  id: string;
  leadId: string;
  body: string;
  subject?: string | null;
  status: string;
  sentAt?: Date | null;
}

function MessagesContent() {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [, setMessages] = useState<Message[]>([]);

  const { data: leads, isLoading: leadsLoading } = useQuery({
    queryKey: ["leads"],
    queryFn: async () => {
      const response = await fetch("/api/leads");
      if (!response.ok) throw new Error("Failed to fetch leads");
      return response.json() as Promise<Lead[]>;
    }
  });

  const { data: templates } = useQuery({
    queryKey: ["templates"],
    queryFn: async () => {
      const response = await fetch("/api/templates");
      if (!response.ok) throw new Error("Failed to fetch templates");
      return response.json();
    }
  });

  const handleMessageSent = () => {
    // Refresh messages or show success state
    console.log("Message sent successfully");
  };

  const loadMessages = async (leadId: string) => {
    try {
      const response = await fetch(`/api/messages?leadId=${leadId}`);
      if (response.ok) {
        const data = await response.json();
        setMessages(data);
      }
    } catch (error) {
      console.error("Error loading messages:", error);
    }
  };

  const handleLeadSelect = (lead: Lead) => {
    setSelectedLead(lead);
    loadMessages(lead.id);
  };

  if (leadsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading messages...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <div className="flex items-center space-x-4">
                <Link
                  href="/"
                  className="text-gray-600 hover:text-gray-900 text-sm font-medium"
                >
                  ← Back to Dashboard
                </Link>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mt-2">Messages</h1>
              <p className="mt-1 text-sm text-gray-500">
                Send messages to leads and manage communication
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Leads List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Leads</h2>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {leads?.map((lead) => (
                  <div
                    key={lead.id}
                    onClick={() => handleLeadSelect(lead)}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedLead?.id === lead.id
                        ? "bg-blue-100 border border-blue-300"
                        : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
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
                    {lead.stage && (
                      <div className="text-xs text-blue-600 mt-1">
                        Stage: {lead.stage}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Message Composer */}
          <div className="lg:col-span-2">
            {selectedLead ? (
              <MessageComposer lead={selectedLead} onMessageSent={handleMessageSent} />
            ) : (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <div className="text-gray-500">
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No lead selected</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Select a lead from the list to start composing a message.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Message Templates */}
        {templates && templates.length > 0 && (
          <div className="mt-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Message Templates</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {templates.map((template: { id: string; name: string; subject?: string; content: string }) => (
                  <div key={template.id} className="border border-gray-200 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900">{template.name}</h3>
                    {template.subject && (
                      <p className="text-sm text-gray-600 mt-1">Subject: {template.subject}</p>
                    )}
                    <p className="text-sm text-gray-500 mt-2 line-clamp-3">
                      {template.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function MessagesPage() {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <MessagesContent />
    </QueryClientProvider>
  );
}
