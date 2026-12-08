import type { NextConfig } from "next";

import { postIdPattern } from "./src/shared/routes";

const postId = `:id(${postIdPattern})`;

const nextConfig: NextConfig = {
  output: "standalone",
  async rewrites() {
    return [
      {
        source: `/post-${postId}-comments`,
        destination: "/posts/:id/comments",
      },
      {
        source: `/post-${postId}`,
        destination: "/posts/:id",
      },
    ];
  },
};

export default nextConfig;
