"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function ArchiveLink({ className }: { className: string }) {
  const pathname = usePathname();

  if (pathname === "/") {
    return <a href="#archive" className={className}>Post archive</a>;
  }

  return <Link href="/#archive" className={className}>Post archive</Link>;
}
