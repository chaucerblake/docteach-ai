export interface ChatSession {
  id: string;
  title: string;
  createdAt: Date;
}

export interface UploadedDocument {
  id: string;
  name: string;
  extractedText: string;
}

export interface UploadResponse {
  success: boolean;
  text: string;
  filename: string;
  pageCount: number;
  error?: string;
}
