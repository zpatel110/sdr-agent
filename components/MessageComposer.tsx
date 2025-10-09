"use client";
import { useState } from "react";

interface Lead {
  id: string;
  firstName?: string | null;
  lastName?: string | null;
  email?: string | null;
  company?: string | null;
}

interface MessageComposerProps {
  lead: Lead;
  onMessageSent?: () => void;
}

export default function MessageComposer({ lead, onMessageSent }: MessageComposerProps) {
  const [body, setBody] = useState("");
  const [subject, setSubject] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSend() {
    if (!body.trim()) {
      setMessage("Please enter a message body");
      return;
    }

    setIsLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/messages/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          leadId: lead.id, 
          body: body.trim(), 
          subject: subject.trim() || undefined 
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      await response.json();
      setMessage("Message sent successfully!");
      setBody("");
      setSubject("");
      
      if (onMessageSent) {
        onMessageSent();
      }
    } catch (error) {
      setMessage("Error sending message. Please try again.");
      console.error("Error sending message:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Send Message to {lead.firstName} {lead.lastName}
        </h3>
        <p className="text-sm text-gray-600">
          {lead.email} {lead.company && `• ${lead.company}`}
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
            Subject (Optional)
          </label>
          <input
            id="subject"
            type="text"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter message subject..."
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            disabled={isLoading}
          />
        </div>

        <div>
          <label htmlFor="body" className="block text-sm font-medium text-gray-700 mb-1">
            Message Body *
          </label>
          <textarea
            id="body"
            className="w-full border border-gray-300 rounded-md px-3 py-2 h-32 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            placeholder="Enter your message..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            disabled={isLoading}
            required
          />
        </div>

        {message && (
          <div className={`text-sm p-3 rounded-md ${
            message.includes("successfully") 
              ? "bg-green-100 text-green-800 border border-green-200" 
              : "bg-red-100 text-red-800 border border-red-200"
          }`}>
            {message}
          </div>
        )}

        <div className="flex justify-end">
          <button
            onClick={handleSend}
            disabled={isLoading || !body.trim()}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? "Sending..." : "Send Message"}
          </button>
        </div>
      </div>
    </div>
  );
}
