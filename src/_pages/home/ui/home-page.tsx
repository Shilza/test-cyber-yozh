import Image from "next/image";

import { readArchivePage, type ArchiveSearchParams } from "@/shared/routes";
import { kickerClass } from "@/shared/ui";

import { getInitialArchive } from "../api/archive";
import { PostArchive } from "./post-archive";

export async function HomePage({ searchParams }: { searchParams: Promise<ArchiveSearchParams> }) {
  const requestedPage = readArchivePage(await searchParams);
  const { batch, page } = await getInitialArchive(requestedPage);

  return (
    <>
      <section
        className="grid min-h-[425px] grid-cols-[45%_55%] overflow-hidden rounded-sm border border-[#293723]
          bg-forest text-[#f8f1dd] mobile:min-h-0 mobile:grid-cols-1"
        aria-labelledby="welcome-heading"
      >
        <div className="relative z-1 self-center px-[clamp(28px,4.2vw,67px)] py-[49px] mobile:px-6 mobile:pt-8 mobile:pb-[9px]">
          <p className={`${kickerClass} mb-[25px] flex items-center gap-[9px] text-gold mobile:mb-5
            before:size-1.5 before:shrink-0 before:rotate-45 before:bg-current before:content-['']`}>
            The JSONPlaceholder archive
          </p>
          <h1
            id="welcome-heading"
            className="text-[clamp(59px,7.3vw,111px)] leading-[.84] font-[460] tracking-[-0.055em]
              mobile:text-[clamp(55px,12vw,76px)]"
          >
            The Cyber Yozh<br />Journal<span className="text-gold">.</span>
          </h1>
          <p className="mt-[21px] max-w-[27ch] text-[16px] leading-[1.55] text-[#dcd9c7] mobile:mt-3.5 mobile:text-[15px]">
            Browse the posts and join the conversation on any entry.
          </p>
          <a
            href="#archive"
            className="mt-[26px] inline-flex items-center gap-4 border-b border-[#9d8258] pb-1 text-[14px]
              font-bold text-gold hover:border-current hover:text-[#f7d598] focus-visible:outline-gold mobile:mt-[15px]"
          >
            Browse posts <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div
          className="relative min-w-0 after:absolute after:inset-0 after:bg-[linear-gradient(90deg,var(--color-forest)_0%,transparent_23%)]
            mobile:h-[47vw] mobile:max-h-[270px] mobile:min-h-[180px]
            mobile:after:bg-[linear-gradient(180deg,var(--color-forest),transparent_28%)]"
        >
          <Image
            src="/hedgehog.webp"
            alt="A golden engraving of a hedgehog among ferns and wildflowers"
            fill
            className="object-cover object-[59%_center] mobile:object-[60%_53%]"
            sizes="(max-width: 660px) 100vw, (max-width: 1250px) 56vw, 680px"
            preload
          />
        </div>
      </section>
      <PostArchive key={requestedPage} initialBatch={batch} initialPage={page} />
    </>
  );
}
