import { NextResponse, type NextRequest } from "next/server";

import { commentsHref, parsePostId, postHref } from "@/shared/routes";

export const config = {
  matcher: ["/posts/:id", "/posts/:id/comments"],
};

export function proxy(request: NextRequest) {
  const [, , value = "", section] = request.nextUrl.pathname.split("/");
  let decoded: string;
  try {
    decoded = decodeURIComponent(value);
  } catch {
    return NextResponse.next();
  }
  const id = parsePostId(decoded);
  if (id === null) return NextResponse.next();

  const destination = request.nextUrl.clone();
  destination.pathname = section?.toLowerCase() === "comments" ? commentsHref(id) : postHref(id);
  return NextResponse.redirect(destination, 308);
}
