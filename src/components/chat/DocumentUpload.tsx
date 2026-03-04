"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";

interface DocumentUploadProps {
  onUploadComplete: (text: string, filename: string) => void;
  isUploading: boolean;
  setIsUploading: (uploading: boolean) => void;
}

export function DocumentUpload({
  onUploadComplete,
  isUploading,
  setIsUploading,
}: DocumentUploadProps) {
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;

      setError(null);
      setIsUploading(true);

      try {
        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();

        if (!res.ok) {
          setError(data.error || "Upload failed");
          return;
        }

        onUploadComplete(data.text, data.filename);
      } catch {
        setError("Failed to upload file. Please try again.");
      } finally {
        setIsUploading(false);
      }
    },
    [onUploadComplete, setIsUploading]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
    disabled: isUploading,
  });

  return (
    <div className="flex w-full max-w-lg flex-col items-center">
      {/* Welcome section */}
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-gradient-to-br from-accent-purple/30 to-purple-900/30 p-4">
          <svg
            className="h-full w-full text-accent-purple"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-semibold text-text-primary">
          Ready to Create Something New?
        </h2>
        <p className="mt-2 text-sm text-text-muted">
          Upload a PDF document and let AI teach you its contents
        </p>
      </div>

      {/* Quick action buttons */}
      <div className="mb-6 flex gap-3">
        {[
          { label: "Upload PDF", icon: "📄" },
          { label: "Learn", icon: "💡" },
          { label: "Summarize", icon: "📋" },
        ].map((action) => (
          <span
            key={action.label}
            className="flex items-center gap-2 rounded-full border border-border bg-bg-card px-4 py-2 text-sm text-text-secondary"
          >
            {action.icon} {action.label}
          </span>
        ))}
      </div>

      {/* Drop zone */}
      <div
        {...getRootProps()}
        className={`w-full cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center transition-all ${
          isDragActive
            ? "border-accent-purple bg-accent-purple/10"
            : "border-border bg-bg-card hover:border-accent-purple/50 hover:bg-bg-card/80"
        } ${isUploading ? "pointer-events-none opacity-60" : ""}`}
      >
        <input {...getInputProps()} />

        {isUploading ? (
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent-purple border-t-transparent" />
            <p className="text-sm text-text-secondary">Processing document...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-bg-input">
              <svg
                className="h-6 w-6 text-text-muted"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary">
                {isDragActive
                  ? "Drop your PDF here"
                  : "Drag & drop a PDF here, or click to browse"}
              </p>
              <p className="mt-1 text-xs text-text-muted">PDF up to 10MB</p>
            </div>
          </div>
        )}
      </div>

      {error && (
        <p className="mt-3 text-sm text-red-400">{error}</p>
      )}
    </div>
  );
}
