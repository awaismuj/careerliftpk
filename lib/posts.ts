import posts from "@/data/posts.json";
import type { Post } from "@/types/post";

export function getAllPosts(): Post[] {
  return [...(posts as Post[])].sort((a, b) =>
    b.publishedAtISO.localeCompare(a.publishedAtISO)
  );
}

export function getPostBySlug(slug: string): Post | undefined {
  return (posts as Post[]).find((p) => p.slug === slug);
}

