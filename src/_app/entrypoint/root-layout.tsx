import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/newsreader";
import "../styles/globals.css";

import { ArchiveLink } from "./archive-link";

const siteName = "The Cyber Yozh Journal";
const shellClass = "mx-auto w-[min(calc(100%_-_96px),1200px)] tablet:w-[calc(100%_-_56px)] mobile:w-[calc(100%_-_32px)]";
const barClass = "flex items-center justify-between gap-4";
const navLinkClass = "text-[14px] font-semibold text-muted underline-offset-4 hover:underline mobile:text-[13px]";

export const metadata: Metadata = {
  title: { default: siteName, template: `%s | ${siteName}` },
  description: "A reading room for the JSONPlaceholder post archive.",
};

export function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth motion-reduce:scroll-auto">
      <body className="flex min-h-screen flex-col bg-paper font-sans text-ink antialiased">
        <a
          className="fixed top-3 left-3 z-2 -translate-y-[150%] bg-card px-4 py-2.5 focus:translate-y-0"
          href="#main-content"
        >
          Skip to content
        </a>
        <header className="border-b border-line">
          <div className={`${shellClass} ${barClass} min-h-[72px] mobile:min-h-[62px]`}>
            <Link href="/" className="font-serif text-[24px] leading-none font-[650] tracking-[-0.025em] mobile:text-[20px]">
              {siteName}
            </Link>
            <nav aria-label="Main navigation">
              <ArchiveLink className={navLinkClass} />
            </nav>
          </div>
        </header>
        <main className={`${shellClass} flex-1 pt-[33px] pb-[76px] mobile:pt-[18px] mobile:pb-[52px]`} id="main-content">
          {children}
        </main>
        <footer className="border-t border-line">
          <div className={`${shellClass} ${barClass} min-h-[76px] mobile:min-h-[72px] mobile:flex-wrap mobile:py-3`}>
            <span className="font-serif text-[20px] font-semibold">{siteName}</span>
            <a href="https://jsonplaceholder.typicode.com/" className={navLinkClass}>
              Source data from JSONPlaceholder <span aria-hidden="true">↗</span>
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
