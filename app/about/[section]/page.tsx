import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CorporatePage } from "@/components/company/CorporatePages";
import { corporatePageIds, corporatePages, isCorporatePageId } from "@/data/corporatePages";

type Props = { params: Promise<{ section: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return corporatePageIds.map((section) => ({ section }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section } = await params;
  if (!isCorporatePageId(section)) return {};
  const page = corporatePages[section];
  return {
    title: `${page.titleFa} | ${page.titleEn}`,
    description: `${page.titleFa}: گروه توسعه مهندسی بام.`,
    alternates: { canonical: `/about/${section}` },
  };
}

export default async function CorporateSection({ params }: Props) {
  const { section } = await params;
  if (!isCorporatePageId(section)) notFound();
  return <CorporatePage id={section} />;
}
