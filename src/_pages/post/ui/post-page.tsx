import Link from "next/link";
import { notFound } from "next/navigation";

import { postNumber } from "@/entities/post";
import { getPost } from "@/entities/post/index.server";
import { archiveHref, commentsHref, parsePostId, postHref, readArchivePage, type ArchiveSearchParams } from "@/shared/routes";
import { backLinkClass, entryIdClass, pageTitleClass, primaryButtonClass, readingHeaderClass } from "@/shared/ui";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<ArchiveSearchParams>;
};

export async function generateMetadata({ params }: Props) {
  const id = parsePostId((await params).id);
  if (id === null) return {};
  const post = await getPost(id);
  return post ? { title: post.title, alternates: { canonical: postHref(id) } } : {};
}

export async function PostPage({ params, searchParams }: Props) {
  const id = parsePostId((await params).id);
  if (id === null) notFound();
  const post = await getPost(id);
  if (!post) notFound();
  const archivePage = readArchivePage(await searchParams);

  return (
    <article className="mt-6 mb-[34px] w-full max-w-[780px] mobile:mt-3">
      <Link href={archiveHref(archivePage)} className={backLinkClass}><span aria-hidden="true">←</span> Post archive</Link>
      <header className={readingHeaderClass}>
        <p className={entryIdClass}>Post {postNumber(post.id)}</p>
        <h1 className={pageTitleClass}>{post.title}</h1>
      </header>
      <p className="font-serif text-[clamp(22px,3vw,28px)] leading-[1.45] wrap-anywhere whitespace-pre-line">{post.body}</p>
      <div className="mt-[34px]">
        <Link href={commentsHref(post.id, archivePage)} prefetch={false} className={primaryButtonClass}>
          View comments <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
