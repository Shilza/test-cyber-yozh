import Link from "next/link";
import { notFound } from "next/navigation";

import { postNumber } from "@/entities/post";
import { getPost } from "@/entities/post/index.server";
import { commentsHref, parsePostId, postHref, readArchivePage, type ArchiveSearchParams } from "@/shared/routes";
import { backLinkClass, entryIdClass, pageTitleClass, readingHeaderClass } from "@/shared/ui";

import { getComments } from "../api/comments";
import { CommentThread } from "./comment-thread";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<ArchiveSearchParams>;
};

export async function generateMetadata({ params }: Props) {
  const id = parsePostId((await params).id);
  if (id === null) return {};
  const post = await getPost(id);
  return post ? { title: `Comments on ${post.title}`, alternates: { canonical: commentsHref(id) } } : {};
}

export async function CommentsPage({ params, searchParams }: Props) {
  const id = parsePostId((await params).id);
  if (id === null) notFound();

  const post = await getPost(id);
  if (!post) notFound();
  const comments = await getComments(post.id).catch((error: unknown) => {
    console.error("Could not load comments for post", post.id, error);
    return null;
  });
  const archivePage = readArchivePage(await searchParams);

  return (
    <div className="mt-6 max-w-[1040px] mobile:mt-3">
      <Link href={postHref(id, archivePage)} className={backLinkClass}><span aria-hidden="true">←</span> Back to post</Link>
      <header className={readingHeaderClass}>
        <p className={entryIdClass}>Post {postNumber(post.id)}</p>
        <h1 className={pageTitleClass}>Comments</h1>
        <p className="mt-2 font-serif text-[24px] text-muted">{post.title}</p>
      </header>
      <CommentThread postId={id} initialComments={comments} />
    </div>
  );
}
