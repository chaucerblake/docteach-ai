"use client";

import { MarkdownRenderer } from "@/components/ui/MarkdownRenderer";
import type { UIMessage } from "ai";

interface MessageBubbleProps {
  message: UIMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  // Extract text content from message parts
  const textContent = message.parts
    ?.filter((part): part is Extract<typeof part, { type: "text" }> => part.type === "text")
    .map((part) => part.text)
    .join("\n") || "";

  // For user messages that contain the document context, show a summary
  const isDocUpload = textContent.startsWith("I've uploaded a document titled");
  const displayText = isUser && isDocUpload
    ? `📄 Uploaded document for analysis`
    : textContent;

  return (
    <div
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      {/* Avatar */}
      <div
        className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-sm ${
          isUser
            ? "bg-accent/20 text-accent"
            : "bg-accent-purple/20 text-accent-purple"
        }`}
      >
        {isUser ? "You" : "AI"}
      </div>

      {/* Message content */}
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-3 ${
          isUser
            ? "bg-bg-input text-text-primary"
            : "bg-bg-card text-text-primary"
        }`}
      >
        {isUser ? (
          <p className="text-sm leading-relaxed">{displayText}</p>
        ) : (
          <MarkdownRenderer content={displayText} />
        )}
      </div>
    </div>
  );
}
