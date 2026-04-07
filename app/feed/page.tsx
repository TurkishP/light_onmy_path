import Link from "next/link";
import { FeedExperience } from "@/components/feed/feed-experience";

export default async function FeedPage({
  searchParams
}: {
  searchParams: Promise<{ scope?: "all" | "group" | "community" | "following" | "public" }>;
}) {
  const { scope = "all" } = await searchParams;

  return (
    <FeedExperience initialScope={scope} />
  );
}
