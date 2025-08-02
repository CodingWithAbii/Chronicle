export type JournalEntry = {
  id: string;
  date: string; // Stored as ISO string to be compatible with JSON
  title: string;
  content: string;
  summary?: string | null;
};
