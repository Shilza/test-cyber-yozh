"use client";

import Link from "next/link";
import { useState, useTransition } from "react";

import { postNumber } from "@/entities/post";
import { archivePageKey, postHref } from "@/shared/routes";
import { entryIdClass, errorFeedbackClass, kickerClass, outlineButtonClass } from "@/shared/ui";

import { loadMorePosts } from "../api/load-more-posts";
import type { ArchiveBatch } from "../model/archive";

type Props = { initialBatch: ArchiveBatch; initialPage: number };

export function PostArchive({ initialBatch, initialPage }: Props) {
  const [{ posts, remaining, nextCursor, page }, setArchive] = useState({
    ...initialBatch,
    page: initialPage,
  });
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function showMore() {
    if (nextCursor === null || isPending) return;

    setError("");
    startTransition(async () => {
      try {
        const result = await loadMorePosts(nextCursor);
        if ("error" in result) {
          setError(result.error);
          return;
        }

        const { batch } = result;
        const nextPage = batch.posts.length > 0 ? page + 1 : page;
        if (nextPage !== page) {
          const url = new URL(window.location.href);
          url.searchParams.set(archivePageKey, String(nextPage));
          window.history.replaceState(null, "", url);
        }

        setArchive((archive) => ({
          ...batch,
          page: nextPage,
          posts: [...archive.posts, ...batch.posts],
        }));
      } catch {
        setError("Could not load more posts. Please try again.");
      }
    });
  }

  return (
    <section className="mt-[51px] scroll-mt-[26px] mobile:mt-[34px]" id="archive" aria-labelledby="archive-heading">
      <header className="mb-5 flex items-baseline justify-between gap-4 border-b border-line pb-[11px] mobile:items-end">
        <h2 id="archive-heading" className="text-[clamp(36px,4vw,52px)] leading-none tracking-[-0.045em]">The archive</h2>
        <p className={`${kickerClass} text-right text-muted mobile:tracking-[0.08em]`} role="status">
          Showing {posts.length} of {posts.length + remaining} posts
        </p>
      </header>
      {posts.length === 0 && <p>No posts are available.</p>}
      <ul className="grid grid-cols-3 gap-[17px] tablet:grid-cols-2 mobile:grid-cols-1 mobile:gap-[11px]">
        {posts.map((post) => (
          <li
            className="flex min-w-0 rounded-[3px] border border-line bg-card transition-[border-color,background-color]
              duration-160 ease-[ease] hover:border-[#b99880] hover:bg-[#fffcf3]
              focus-within:border-[#b99880] focus-within:bg-[#fffcf3] motion-reduce:transition-none"
            key={post.id}
          >
            <Link
              href={postHref(post.id, page)}
              prefetch={false}
              className="flex min-h-[235px] min-w-0 flex-1 flex-col px-[25px] pt-[23px] pb-[19px]
                mobile:min-h-0 mobile:px-[19px] mobile:pt-[19px] mobile:pb-[15px]"
              aria-labelledby={`title-${post.id}`}
            >
              <span className={entryIdClass}>Post {postNumber(post.id)}</span>
              <h3
                id={`title-${post.id}`}
                className="mt-4 line-clamp-2 text-[clamp(23px,2.2vw,31px)] leading-[1.08] font-[560] tracking-[-0.025em] wrap-anywhere"
              >
                {post.title}
              </h3>
              <p className="mt-2.5 mb-[19px] line-clamp-2 text-[14px] leading-normal wrap-anywhere text-muted">{post.excerpt}</p>
              <span className="mt-auto flex items-center justify-between border-t border-line pt-[13px] text-[13px] font-bold text-accent" aria-hidden="true">
                Read post <span className="text-[16px]">↗</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-[26px] text-center empty:hidden">
        {error && <p role="alert" className={errorFeedbackClass}>{error}</p>}
        {nextCursor !== null && (
          <button className={outlineButtonClass} type="button" onClick={showMore} disabled={isPending}>
            {isPending ? "Loading posts…" : "Show More"}
            <span aria-hidden="true">↓</span>
          </button>
        )}
      </div>
    </section>
  );
}
