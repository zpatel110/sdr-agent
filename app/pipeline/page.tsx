"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PipelineBoard from "@/components/PipelineBoard";
import { useState } from "react";
import Link from "next/link";

export default function PipelinePage() {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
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
                <h1 className="text-3xl font-bold text-gray-900 mt-2">Sales Pipeline</h1>
                <p className="mt-1 text-sm text-gray-500">
                  Drag and drop leads between stages to update their status
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto py-6">
          <PipelineBoard />
        </div>
      </div>
    </QueryClientProvider>
  );
}
