"use client";

import Link from "next/link";

import { backLinkClass, pageTitleClass, primaryButtonClass } from "@/shared/ui";

export function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <div className="mt-6 mb-[34px] w-full max-w-[780px] mobile:mt-3">
      <h1 className={pageTitleClass}>Couldn’t load this page</h1>
      <p className="mt-[15px] mb-[23px] text-muted">There was a problem retrieving the archive. Please try again.</p>
      <div className="flex flex-wrap gap-4">
        <button type="button" className={primaryButtonClass} onClick={retry}>Try again</button>
        <Link href="/" className={backLinkClass}>Go to homepage <span aria-hidden="true">↗</span></Link>
      </div>
    </div>
  );
}
