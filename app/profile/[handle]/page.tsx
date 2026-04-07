import { notFound } from "next/navigation";
import { ProfileView } from "@/components/privacy/profile-view";
import { getUserByHandle } from "@/lib/data/mock";

export default async function ProfilePage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const user = getUserByHandle(handle);

  if (!user) {
    notFound();
  }

  return <ProfileView handle={handle} />;
}
