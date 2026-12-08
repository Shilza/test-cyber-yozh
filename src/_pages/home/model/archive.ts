export type ArchiveBatch = {
  posts: { id: number; title: string; excerpt: string }[];
  remaining: number;
  nextCursor: number | null;
};
