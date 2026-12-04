import type { Dictionary } from "@/lib/i18n";
import { corporateSources } from "./corporate";

// The corporate pages built at /about/<id> (app/about/[section]). Their order
// and names follow the official site's "درباره ما" menu; the eighth item of
// that menu, Awards, is the existing /awards page. Content: data/corporate.ts.

export const corporatePageIds = ["company", "values", "companies", "vision-mission", "engineering", "qhse", "quality-principles"] as const;
export type CorporatePageId = (typeof corporatePageIds)[number];

export type CorporatePageMeta = {
  id: CorporatePageId;
  label: (t: Dictionary) => string;
  // For metadata, which is built on the server without a language.
  titleEn: string;
  titleFa: string;
  source: string;
};

export const corporatePages: Record<CorporatePageId, CorporatePageMeta> = {
  company: { id: "company", label: (t) => t.navAboutCompany, titleEn: "BAM Group", titleFa: "گروه بام", source: corporateSources.company },
  values: { id: "values", label: (t) => t.navAboutValues, titleEn: "Core Values", titleFa: "ارزش‌های محوری", source: corporateSources.values },
  companies: { id: "companies", label: (t) => t.navAboutCompanies, titleEn: "Our Companies", titleFa: "معرفی شرکت‌ها", source: corporateSources.companies },
  "vision-mission": { id: "vision-mission", label: (t) => t.navAboutVisionMission, titleEn: "Vision and Mission", titleFa: "چشم‌انداز و مأموریت", source: corporateSources.visionMission },
  engineering: { id: "engineering", label: (t) => t.navAboutEngineering, titleEn: "Engineering Division", titleFa: "بخش مهندسی", source: corporateSources.engineering },
  qhse: { id: "qhse", label: (t) => t.navAboutQhse, titleEn: "QHSE Policy", titleFa: "سیاست QHSE", source: corporateSources.qhse },
  "quality-principles": { id: "quality-principles", label: (t) => t.navAboutQualityPrinciples, titleEn: "Commitment to 100 Quality Principles", titleFa: "تعهد به ۱۰۰ اصل کیفیت", source: corporateSources.qualityPrinciples },
};

export function isCorporatePageId(value: string): value is CorporatePageId {
  return (corporatePageIds as readonly string[]).includes(value);
}
