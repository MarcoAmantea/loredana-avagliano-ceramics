import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteContent } from "@/data/siteContent";
import { WorkView } from "@/components/WorkView";

type Params = Promise<{ slug: string }>;
export const dynamicParams = false;
export function generateStaticParams() { return siteContent.it.works.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const work = siteContent.it.works.find(w => w.slug === slug);
  return work ? { title: work.title + " — " + siteContent.it.artist.name, description: work.description } : {};
}
export default async function WorkPage({ params }: { params: Params }) {
  const { slug } = await params;
  if (!siteContent.it.works.some(w => w.slug === slug)) notFound();
  return <WorkView slug={slug} />;
}
