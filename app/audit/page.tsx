"use client";

import { useState } from "react";
import { useQuery, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Link from "next/link";

interface AuditLog {
  id: string;
  entity: string;
  entityId: string;
  action: string;
  before: unknown;
  after: unknown;
  createdAt: string;
}

function AuditContent() {
  const [selectedEntity, setSelectedEntity] = useState<string>("");
  const [selectedEntityId, setSelectedEntityId] = useState<string>("");

  const { data: auditData, isLoading } = useQuery({
    queryKey: ["audit", selectedEntity, selectedEntityId],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (selectedEntity) params.append("entity", selectedEntity);
      if (selectedEntityId) params.append("entityId", selectedEntityId);
      
      const response = await fetch(`/api/audit?${params.toString()}`);
      if (!response.ok) throw new Error("Failed to fetch audit logs");
      return response.json() as Promise<{ logs: AuditLog[]; count: number; hasMore: boolean }>;
    }
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const formatAuditData = (data: unknown) => {
    if (!data) return "N/A";
    
    if (typeof data === 'object' && data !== null) {
      const obj = data as Record<string, unknown>;
      return (
        <div className="space-y-2">
          {Object.entries(obj).map(([key, value]) => (
            <div key={key} className="flex">
              <span className="font-medium text-gray-700 w-24">{key}:</span>
              <span className="text-gray-600">
                {typeof value === 'object' ? JSON.stringify(value) : String(value)}
              </span>
            </div>
          ))}
        </div>
      );
    }
    
    return <span className="text-gray-600">{String(data)}</span>;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading audit logs...</div>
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
              <h1 className="text-3xl font-bold text-gray-900 mt-2">Audit Logs</h1>
              <p className="mt-1 text-sm text-gray-500">
                Track all changes to leads and messages
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-6">
        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Filters</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="entity" className="block text-sm font-medium text-gray-700 mb-1">
                Entity Type
              </label>
              <select
                id="entity"
                value={selectedEntity}
                onChange={(e) => setSelectedEntity(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Entities</option>
                <option value="Lead">Lead</option>
                <option value="Message">Message</option>
              </select>
            </div>
            <div>
              <label htmlFor="entityId" className="block text-sm font-medium text-gray-700 mb-1">
                Entity ID
              </label>
              <input
                id="entityId"
                type="text"
                value={selectedEntityId}
                onChange={(e) => setSelectedEntityId(e.target.value)}
                placeholder="Enter entity ID..."
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Audit Logs */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Audit Logs ({auditData?.count || 0})
            </h2>
          </div>
          
          <div className="divide-y divide-gray-200">
            {auditData?.logs?.map((log) => (
              <div key={log.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {log.entity}
                      </span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {log.action}
                      </span>
                      <span className="text-sm text-gray-500">
                        {formatDate(log.createdAt)}
                      </span>
                    </div>
                    
                    <div className="text-sm text-gray-600 mb-2">
                      <strong>Entity ID:</strong> {log.entityId}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Before</h4>
                        <div className="bg-gray-50 p-3 rounded-md text-sm overflow-auto max-h-32">
                          {formatAuditData(log.before)}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-2">After</h4>
                        <div className="bg-gray-50 p-3 rounded-md text-sm overflow-auto max-h-32">
                          {formatAuditData(log.after)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {auditData?.logs?.length === 0 && (
            <div className="p-6 text-center text-gray-500">
              No audit logs found
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AuditPage() {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <AuditContent />
    </QueryClientProvider>
  );
}
