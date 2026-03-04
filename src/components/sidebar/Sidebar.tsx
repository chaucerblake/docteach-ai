"use client";

import { ChatSession } from "@/types";

interface SidebarProps {
  sessions: ChatSession[];
  activeSessionId: string | null;
  onNewChat: () => void;
  onSelectSession: (id: string) => void;
}

export function Sidebar({
  sessions,
  activeSessionId,
  onNewChat,
  onSelectSession,
}: SidebarProps) {
  return (
    <aside className="flex h-screen w-64 flex-shrink-0 flex-col border-r border-border bg-bg-sidebar">
      {/* Logo */}
      <div className="flex items-center gap-3 p-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-accent-purple to-purple-800">
          <svg
            className="h-5 w-5 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
        </div>
        <span className="text-lg font-bold text-text-primary">DocTeach AI</span>
      </div>

      {/* New Chat button */}
      <div className="px-3">
        <button
          onClick={onNewChat}
          className="flex w-full items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm text-text-secondary transition-colors hover:bg-bg-input hover:text-text-primary"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          New Chat
        </button>
      </div>

      {/* Features section */}
      <div className="mt-6 px-5">
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-text-muted">
          Features
        </p>
        <nav className="space-y-1">
          {[
            { icon: "💬", label: "Chat", active: true },
            { icon: "📁", label: "Archived" },
            { icon: "📚", label: "Library" },
          ].map((item) => (
            <button
              key={item.label}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                item.active
                  ? "bg-bg-input text-text-primary"
                  : "text-text-secondary hover:bg-bg-input hover:text-text-primary"
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Chat History */}
      <div className="mt-6 flex-1 overflow-y-auto px-5">
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-text-muted">
          Workspaces
        </p>
        <div className="space-y-1">
          {sessions.length === 0 ? (
            <p className="px-3 py-2 text-xs text-text-muted">
              No previous chats
            </p>
          ) : (
            sessions.map((session) => (
              <button
                key={session.id}
                onClick={() => onSelectSession(session.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                  activeSessionId === session.id
                    ? "bg-bg-input text-text-primary"
                    : "text-text-secondary hover:bg-bg-input hover:text-text-primary"
                }`}
              >
                <span>📄</span>
                <span className="truncate">{session.title}</span>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Upgrade section */}
      <div className="m-3 rounded-xl bg-bg-card p-4">
        <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-bg-input">
          ✨
        </div>
        <p className="text-sm font-medium text-text-primary">
          Upgrade to premium
        </p>
        <p className="mt-1 text-xs text-text-muted">
          Boost productivity with seamless automation and responsive AI.
        </p>
        <button className="mt-3 w-full rounded-lg bg-accent-purple py-2 text-sm font-medium text-white transition-colors hover:bg-purple-600">
          Upgrade
        </button>
      </div>
    </aside>
  );
}
