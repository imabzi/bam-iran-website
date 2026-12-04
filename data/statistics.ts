import type { TextValue } from "@/lib/i18n";
import { publishedAwards } from "./awards";
import { foundingYear } from "./history";

// BAM in Numbers. Only approved or derived values are published. A metric
// without an approved value is never filled with an estimate or with a count of
// archive records, which is not BAM's historical total:
// - "placeholder" keeps its column on the page and shows a restrained dash;
// - "pending" is not shown at all.

export type Metric = {
  id: string;
  value?: number;
  /** Derived metrics: completed years since this year, recomputed in the browser. */
  sinceYear?: number;
  prefix?: TextValue; // e.g. "بیش از"
  unit?: TextValue;
  label: TextValue;
  note?: TextValue;
  /** Illustration in public/icons/stats (512 x 512, transparent WebP). */
  icon?: string;
  publication: "published" | "placeholder" | "pending";
  source: string;
};

// Inlined at build time (next.config.ts), so the server and the browser agree
// on first render. The browser then corrects it to the current year.
export const buildYear = Number(process.env.BAM_BUILD_YEAR) || foundingYear;

export const statisticsIntro = {
  kicker: { fa: "بام در یک نگاه" } satisfies TextValue,
  title: { fa: "مقیاس تجربه بام" } satisfies TextValue,
};

// In reading order: in Persian (RTL) the first metric is the rightmost column.
export const metrics: Metric[] = [
  {
    id: "construction-scale",
    value: 10,
    prefix: { fa: "بیش از" },
    unit: { fa: "میلیون مترمربع" },
    label: { fa: "ساخت‌وساز و توسعه" },
    icon: "/icons/stats/stat-construction.webp",
    publication: "published",
    source: "BAM management, 1405 website update",
  },
  {
    id: "years",
    value: buildYear - foundingYear,
    sinceYear: foundingYear,
    unit: { fa: "سال" },
    label: { fa: "فعالیت از تأسیس بام" },
    note: { fa: "تأسیس در سال ۲۰۰۴ میلادی" },
    icon: "/icons/stats/stat-experience.webp",
    publication: "published",
    source: "Completed years since the founding of BAM in 2004 (data/history.ts). Not the 1995 professional beginnings.",
  },
  {
    // Awaiting BAM's official company-wide completed-project count. The
    // website archive is a selection, so its length is not this figure.
    id: "completed-projects",
    label: { fa: "پروژه‌های تکمیل‌شده" },
    icon: "/icons/stats/stat-completed.webp",
    publication: "placeholder",
    source: "To be supplied by BAM",
  },
  {
    // Awaiting BAM's official total of delivered units.
    id: "delivered-units",
    label: { fa: "واحد تحویل‌شده" },
    publication: "pending",
    source: "To be supplied by BAM",
  },
  {
    id: "honors",
    value: publishedAwards.length,
    label: { fa: "افتخارات ملی و بین‌المللی" },
    note: { fa: "۲۰۱۰ تا ۲۰۱۶ میلادی" },
    icon: "/icons/stats/stat-honors.webp",
    publication: "published",
    source: "Count of the published awards in data/awards.ts",
  },
];

/** The metrics shown on the page: published ones, and placeholders that hold their column. */
export const displayedMetrics = metrics.filter(
  (metric) => (metric.publication === "published" && metric.value !== undefined) || metric.publication === "placeholder"
);
