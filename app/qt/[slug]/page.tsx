import { notFound } from "next/navigation";
import { QtDetailView } from "@/components/privacy/qt-detail-view";
import { getEntryBySlug } from "@/lib/data/mock";

export default async function QtDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getEntryBySlug(slug);

  if (!entry) {
    notFound();
  }

  return <QtDetailView slug={slug} />;
}
