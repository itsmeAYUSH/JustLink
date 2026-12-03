import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InfoView } from "@/components/info-view";
import { INFO_BY_SLUG, INFO_PAGES } from "@/lib/content";
import { SITE_NAME } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return INFO_PAGES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = INFO_BY_SLUG.get((await params).slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: { title: `${page.title} · ${SITE_NAME}`, description: page.description, url: `/${page.slug}` },
    twitter: { title: `${page.title} · ${SITE_NAME}`, description: page.description },
  };
}

export default async function InfoPageRoute({ params }: { params: Promise<{ slug: string }> }) {
  const page = INFO_BY_SLUG.get((await params).slug);
  if (!page) notFound();
  return <InfoView page={page} />;
}
