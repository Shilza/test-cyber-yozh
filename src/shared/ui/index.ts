const buttonClass = "inline-flex min-h-[45px] w-fit items-center justify-center gap-[19px] rounded-[3px] border " +
  "px-[17px] py-[9px] text-[14px] font-[740] transition-[background-color] duration-160 ease-[ease] " +
  "[&:is(button)]:cursor-pointer disabled:cursor-wait disabled:opacity-[.68] motion-reduce:transition-none";

export const primaryButtonClass = `${buttonClass} border-transparent bg-forest text-[#fff9e9] hover:not-disabled:bg-[#334a32]`;
export const outlineButtonClass = `${buttonClass} border-[#a6a89a] bg-transparent text-ink hover:not-disabled:bg-[#eeeddf]`;

export const kickerClass = "text-[11px] leading-[1.4] font-[750] tracking-[0.15em] uppercase";
export const entryIdClass = `${kickerClass} text-accent`;
export const readingHeaderClass = "mt-[33px] mb-7 border-b border-line pb-6";
export const pageTitleClass = "mt-3 text-[clamp(39px,6vw,76px)] leading-[.99] tracking-[-0.046em] wrap-anywhere";
export const backLinkClass = "inline-flex items-center gap-2 text-[14px] font-bold text-accent underline-offset-4 hover:underline";
export const feedbackClass = "my-[9px] text-[14px] text-muted empty:m-0";
export const errorFeedbackClass = "my-[9px] text-[14px] text-error";
