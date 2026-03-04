"use client";

import { useState, useCallback } from "react";
import { useChat } from "@ai-sdk/react";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { ChatHeader } from "@/components/chat/ChatHeader";
import { ChatMessages } from "@/components/chat/ChatMessages";
import { ChatInput } from "@/components/chat/ChatInput";
import { DocumentUpload } from "@/components/chat/DocumentUpload";
import { FeatureCards } from "@/components/chat/FeatureCards";
import { buildDocumentContext } from "@/lib/prompts";
import type { ChatSession, UploadedDocument } from "@/types";

export default function ChatPage() {
  const [document, setDocument] = useState<UploadedDocument | null>(null);
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const { messages, sendMessage, status, setMessages } = useChat();

  const isLoading = status === "submitted" || status === "streaming";

  const handleDocumentUpload = useCallback(
    (text: string, filename: string) => {
      const doc: UploadedDocument = {
        id: crypto.randomUUID(),
        name: filename,
        extractedText: text,
      };
      setDocument(doc);

      // Send document context as first message
      const contextMessage = buildDocumentContext(text, filename);
      sendMessage({ text: contextMessage });
    },
    [sendMessage]
  );

  const handleNewChat = useCallback(() => {
    // Save current session if it has messages
    if (document && messages.length > 0) {
      setSessions((prev) => [
        {
          id: crypto.randomUUID(),
          title: document.name,
          createdAt: new Date(),
        },
        ...prev,
      ]);
    }
    setDocument(null);
    setMessages([]);
    setActiveSessionId(null);
  }, [document, messages, setMessages]);

  const handleSendMessage = useCallback(
    (text: string) => {
      sendMessage({ text });
    },
    [sendMessage]
  );

  const chatTitle = document ? document.name : "New Chat";
  const showUploadZone = !document && messages.length === 0;

  return (
    <div className="flex h-screen bg-bg-primary text-text-primary">
      <Sidebar
        sessions={sessions}
        activeSessionId={activeSessionId}
        onNewChat={handleNewChat}
        onSelectSession={setActiveSessionId}
      />
      <main className="flex min-w-0 flex-1 flex-col">
        <ChatHeader title={chatTitle} />
        <div className="flex flex-1 flex-col overflow-hidden">
          {showUploadZone ? (
            <div className="flex flex-1 flex-col items-center justify-center p-8">
              <DocumentUpload
                onUploadComplete={handleDocumentUpload}
                isUploading={isUploading}
                setIsUploading={setIsUploading}
              />
            </div>
          ) : (
            <ChatMessages messages={messages} isLoading={isLoading} />
          )}
        </div>
        {showUploadZone && <FeatureCards />}
        <ChatInput
          onSend={handleSendMessage}
          isLoading={isLoading}
          disabled={showUploadZone || isUploading}
        />
      </main>
    </div>
  );
}
