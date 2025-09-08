export interface HistoryEntry {
  id: string;
  originalImages: (File | null)[];
  prompt: string;
  editedImage: string; // base64 data URL
  apiResponseText: string | null;
}