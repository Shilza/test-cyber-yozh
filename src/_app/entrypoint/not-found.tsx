import Link from "next/link";

import { entryIdClass, pageTitleClass, primaryButtonClass } from "@/shared/ui";

export function NotFound() {
  return (
    <div className="mt-6 mb-[34px] w-full max-w-[780px] mobile:mt-3">
      <p className={entryIdClass}>404</p>
      <h1 className={pageTitleClass}>Page not found</h1>
      <p className="mt-[15px] mb-[23px] text-muted">Check the address or pick a post from the archive.</p>
      <Link href="/#archive" className={primaryButtonClass}>Post archive <span aria-hidden="true">↗</span></Link>
    </div>
  );
}
