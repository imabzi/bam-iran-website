"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDeferredValue, useId, useState, type ReactNode } from "react";
import { company } from "@/data/company";
import { coreValues, engineeringDepartment, groupCompanies, qhsePolicy, qualityPrinciples, visionMission } from "@/data/corporate";
import { corporatePages, type CorporatePageId } from "@/data/corporatePages";
import { formatNumber, resolveText, type Language, type TextValue } from "@/lib/i18n";
import { aboutGroup, aboutNavigation, isActivePath } from "@/lib/navigation";
import { useDocumentTitle, useLanguage } from "@/lib/usePreferences";
import { Header } from "../Header";
import { SiteFooter } from "../SiteFooter";
import { Ltr } from "../Text";
import { Breadcrumbs } from "../ui";
import { EngineeringExcellence } from "../corporate/Engineering";

/**
 * The corporate pages under About (/about/<id>): the official site's "درباره ما"
 * pages, with their content verbatim from data/corporate.ts. The content
 * exists only in Persian, so English and Arabic show the Persian original,
 * marked as such, until an approved translation is added.
 */

// The text in the active language, or the Persian original.
function useText(language: Language) {
  return (value: TextValue) => resolveText(value, language) ?? { text: value.fa ?? "", lang: "fa" as Language };
}

const pad = (value: number, language: Language) => formatNumber(value, language, { minimumIntegerDigits: 2, useGrouping: false });

export function CorporatePage({ id }: { id: CorporatePageId }) {
  const { language, t } = useLanguage();
  const page = corporatePages[id];
  const label = page.label(t);
  useDocumentTitle(`${label} — ${t.brand}`);
  // Persian content in an English page keeps its own language and direction.
  const contentLang = language === "fa" ? undefined : "fa";
  const contentDir = language === "en" ? "rtl" : undefined;

  return (
    <>
      <Header />
      <main id="main" className="inner-page corporate-page">
        <div className="container">
          <Breadcrumbs items={[{ href: "/", label: t.navHome }, { href: aboutNavigation.href, label: aboutNavigation.label(t) }, { label }]} label={t.breadcrumbLabel} />
        </div>
        <section className="page-intro container corporate-intro">
          <span className="kicker">{aboutNavigation.label(t)}</span>
          <h1 className="page-title">{label}</h1>
        </section>
        <div className="container corporate-layout">
          <AboutIndex />
          <article className="corporate-body" lang={contentLang} dir={contentDir}>
            {language !== "fa" && t.persianOnlyNote && (
              <p className="corporate-note" lang={language} dir={language === "en" ? "ltr" : undefined}>{t.persianOnlyNote}</p>
            )}
            {id === "company" && <CompanyBody />}
            {id === "values" && <ValuesBody />}
            {id === "companies" && <CompaniesBody />}
            {id === "vision-mission" && <VisionMissionBody />}
            {id === "engineering" && <EngineeringBody />}
            {id === "qhse" && <QhseBody />}
            {id === "quality-principles" && <PrinciplesBody />}
          </article>
        </div>
        {id === "engineering" && <EngineeringExcellence variant="full" />}
      </main>
      <SiteFooter />
    </>
  );
}

/** The About pages, as a side index on wide screens and a list after the content on narrow ones. */
export function AboutIndex({ variant = "aside" }: { variant?: "aside" | "grid" }) {
  const { language, t } = useLanguage();
  const pathname = usePathname() ?? "";
  const items = aboutGroup.children;
  if (variant === "grid") {
    return (
      <nav className="about-index-grid" aria-label={t.aboutSections}>
        <ol>
          {items.filter((item) => item.href !== aboutNavigation.href).map((item, index) => (
            <li key={item.href}>
              <Link href={item.href} className="about-index-card">
                <span className="about-index-number">{pad(index + 1, language)}</span>
                <span className="about-index-label">{item.label(t)}</span>
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    );
  }
  return (
    <nav className="about-index" aria-label={t.aboutSections}>
      <ul>
        {items.map((item) => {
          const current = isActivePath(pathname, item.href);
          return (
            <li key={item.href}>
              <Link href={item.href} className={current ? "about-index-link active" : "about-index-link"} aria-current={current ? "page" : undefined}>
                {item.label(t)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="corporate-lead">{children}</p>;
}

function CompanyBody() {
  const { language } = useLanguage();
  const text = useText(language);
  return (
    <div className="corporate-prose">
      {company.about.map((paragraph, index) => {
        const value = text(paragraph);
        return index === 0 ? <Lead key={index}>{value.text}</Lead> : <p key={index}>{value.text}</p>;
      })}
    </div>
  );
}

function ValuesBody() {
  const { language } = useLanguage();
  const text = useText(language);
  return (
    <ol className="numbered-statements">
      {coreValues.map((value, index) => (
        <li key={index}>
          <span className="statement-number" aria-hidden="true">{pad(index + 1, language)}</span>
          <p className="statement-text">{text(value).text}</p>
        </li>
      ))}
    </ol>
  );
}

function CompaniesBody() {
  const { language, t } = useLanguage();
  const text = useText(language);
  return (
    <>
      {groupCompanies.map((item) => (
        <section key={item.id} className="company-profile" aria-labelledby={`company-${item.id}`}>
          <h2 id={`company-${item.id}`} className="corporate-heading">{text(item.name).text}</h2>
          <Lead>{text(item.intro).text}</Lead>

          <h3 className="corporate-subheading">{t.aboutApproach}</h3>
          <p>{text(item.approachLead).text}</p>
          <ul className="approach-list">
            {item.approach.map((point, index) => (
              <li key={index}>{text(point).text}</li>
            ))}
          </ul>

          <h3 className="corporate-subheading">{t.aboutOutlook}</h3>
          <div className="corporate-prose">
            {item.outlook.map((paragraph, index) => (
              <p key={index}>{text(paragraph).text}</p>
            ))}
          </div>

          <dl className="company-contact">
            <div>
              <dt>{t.address}</dt>
              <dd>{text(item.address).text}</dd>
            </div>
            <div>
              <dt>{t.phone}</dt>
              <dd><Ltr>{item.phone}</Ltr></dd>
            </div>
          </dl>
        </section>
      ))}
    </>
  );
}

function VisionMissionBody() {
  const { language, t } = useLanguage();
  const text = useText(language);
  const parts = [
    { id: "vision", label: t.visionLabel, value: visionMission.vision },
    { id: "mission", label: t.missionLabel, value: visionMission.mission },
  ];
  return (
    <div className="vision-mission">
      {parts.map((part, index) => (
        <section key={part.id} className="vision-mission-part" aria-labelledby={`vm-${part.id}`}>
          <span className="statement-number" aria-hidden="true">{pad(index + 1, language)}</span>
          <h2 id={`vm-${part.id}`} className="corporate-heading" lang={language}>{part.label}</h2>
          <p className="vision-mission-text">{text(part.value).text}</p>
        </section>
      ))}
    </div>
  );
}

function EngineeringBody() {
  const { language, t } = useLanguage();
  const text = useText(language);
  return (
    <>
      <Lead>{text(engineeringDepartment.intro).text}</Lead>
      <h2 className="corporate-subheading" lang={language}>{t.aboutDepartments}</h2>
      <ol className="department-list">
        {engineeringDepartment.departments.map((department, index) => (
          <li key={index}>
            <span className="statement-number" aria-hidden="true">{pad(index + 1, language)}</span>
            <span>{text(department).text}</span>
          </li>
        ))}
      </ol>
      <h2 className="corporate-subheading" lang={language}>{t.aboutResponsibilities}</h2>
      <ol className="numbered-statements numbered-statements-compact">
        {engineeringDepartment.responsibilities.map((item, index) => (
          <li key={index}>
            <span className="statement-number" aria-hidden="true">{pad(index + 1, language)}</span>
            <p className="statement-text">{text(item).text}</p>
          </li>
        ))}
      </ol>
    </>
  );
}

function QhseBody() {
  const { language, t } = useLanguage();
  const text = useText(language);
  return (
    <>
      <div className="corporate-prose">
        {qhsePolicy.paragraphs.map((paragraph, index) =>
          index === 0 ? <Lead key={index}>{text(paragraph).text}</Lead> : <p key={index}>{text(paragraph).text}</p>
        )}
      </div>
      <h2 className="corporate-subheading" lang={language}>{t.aboutCommitments}</h2>
      <ol className="commitment-list">
        {qhsePolicy.commitments.map((item, index) => (
          <li key={index}>
            <span className="commitment-number" aria-hidden="true">{pad(index + 1, language)}</span>
            <p>{text(item).text}</p>
          </li>
        ))}
      </ol>
    </>
  );
}

// Search ignores Arabic/Persian letter variants, half-spaces and extra spaces.
function normalise(value: string) {
  return value
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[‌‏‎]/g, " ")
    .replace(/[ً-ٟ]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function PrinciplesBody() {
  const { language, t } = useLanguage();
  const text = useText(language);
  const searchId = useId();
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const needle = normalise(deferred);
  const total = qualityPrinciples.items.length;
  // Numbered by position, so a filtered list keeps each principle's own number.
  const visible = qualityPrinciples.items
    .map((item, index) => ({ number: index + 1, text: text(item).text }))
    .filter((item) => !needle || normalise(item.text).includes(needle));

  return (
    <>
      <Lead>{text(qualityPrinciples.intro).text}</Lead>
      <div className="principles-search" lang={language} dir={language === "en" ? "ltr" : undefined}>
        <label htmlFor={searchId} className="principles-search-label">{t.principlesSearch}</label>
        <input
          id={searchId}
          type="search"
          className="principles-search-input"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          autoComplete="off"
          dir="auto"
        />
        <span className="principles-count" aria-live="polite">{t.principlesCount(visible.length, total)}</span>
      </div>
      {visible.length === 0 ? (
        <p className="empty-state" lang={language}>{t.principlesSearchEmpty}</p>
      ) : (
        <ol className="principles-list">
          {visible.map((item) => (
            <li key={item.number} value={item.number}>
              <span className="principle-number" aria-hidden="true">{pad(item.number, language)}</span>
              <p className="principle-text">{item.text}</p>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
