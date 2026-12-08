import type { Post } from "@/entities/post";
import { getPosts } from "@/entities/post/index.server";

import type { ArchiveBatch } from "../model/archive";

const pageSize = 12;
const excerptLength = 144;

async function getSortedArchivePosts(): Promise<Post[]> {
  const byId = new Map((await getPosts()).map((post) => [post.id, post]));
  return [...byId.values()].sort((first, second) => first.id - second.id);
}

function makeBatch(posts: Post[], limit: number): ArchiveBatch {
  const cards = posts.slice(0, limit).map(({ id, title, body }) => {
    const text = body.replace(/\s+/g, " ").trim();
    const excerpt = text.length > excerptLength
      ? `${text.slice(0, excerptLength).replace(/\s+\S*$/, "")}…`
      : text;
    return { id, title, excerpt };
  });
  const remaining = posts.length - cards.length;
  return {
    posts: cards,
    remaining,
    nextCursor: remaining > 0 ? cards[cards.length - 1].id : null,
  };
}

export async function getInitialArchive(requestedPage: number) {
  const posts = await getSortedArchivePosts();
  const lastPage = Math.max(1, Math.ceil(posts.length / pageSize));
  const page = Math.min(requestedPage, lastPage);
  return { page, batch: makeBatch(posts, page * pageSize) };
}

export async function getArchiveBatch(afterId: number): Promise<ArchiveBatch> {
  const posts = await getSortedArchivePosts();
  return makeBatch(posts.filter((post) => post.id > afterId), pageSize);
}
