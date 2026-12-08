import { isPositiveInteger } from "../lib/validation";

export const postIdPattern = "[1-9][0-9]*";
export const archivePageKey = "archivePage";

export type ArchiveSearchParams = { [archivePageKey]?: string | string[] };

const positiveDecimal = new RegExp(`^${postIdPattern}$`);

function parsePositiveDecimal(value: string): number | null {
  if (!positiveDecimal.test(value)) return null;

  const number = Number(value);
  return isPositiveInteger(number) && String(number) === value ? number : null;
}

export function parsePostId(value: string): number | null {
  return parsePositiveDecimal(value);
}

export function readArchivePage({ archivePage }: ArchiveSearchParams): number {
  return typeof archivePage === "string" ? (parsePositiveDecimal(archivePage) ?? 1) : 1;
}

function withArchivePage(path: string, page: number) {
  return page > 1 ? `${path}?${archivePageKey}=${page}` : path;
}

export function archiveHref(page: number) {
  return `${withArchivePage("/", page)}#archive`;
}

export function postHref(id: number, page = 1) {
  return withArchivePage(`/post-${id}`, page);
}

export function commentsHref(id: number, page = 1) {
  return withArchivePage(`/post-${id}-comments`, page);
}
