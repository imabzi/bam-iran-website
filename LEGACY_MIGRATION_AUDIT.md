# Legacy content migration audit: bamgroup.ir → new BAM website

Audit date: 4 December 2026. Source: the live legacy site https://bamgroup.ir/ (WordPress 7.1.5, Elementor).
Every page below was opened in a desktop browser and its visible content extracted. The WordPress API
was also checked: it reports **3 posts** (news) and 116 pages.

Status keys: **Migrated** (content moved into the new site), **Already present** (an earlier migration
had already brought it over; verified against the source again), **Mapped** (an existing record or
category stands for it), **Not migrated** (with the reason).

## 1. Navigation (legacy menu)

| Legacy menu | Legacy items | New site |
| --- | --- | --- |
| خانه | — | `/` |
| پروژه ها | 5 categories (section 3) | `/projects` (unified archive, filters) |
| اخبار | 3 posts (section 4) | `/journal` |
| درباره ما | 8 pages (section 2) | `/about` + About dropdown with all 8 |
| ارتباط با ما | contact page | `/contact` (header button «تماس با ما») |
| English | `/en/home` | the site's own EN/AR language switch |

## 2. Corporate pages (درباره ما)

Content is stored verbatim in `data/corporate.ts` (generated from the live pages) and, for the company
text, in the existing `data/company.ts`. Pages: `app/about/[section]`, `components/company/CorporatePages.tsx`.

| Legacy page | Source URL | Content sections | Destination | Status | Notes |
| --- | --- | --- | --- | --- | --- |
| گروه بام | https://bamgroup.ir/گروه-بام/ | Introduction, operating fields and regions, management goals, awards paragraph | `/about/company` (full text); `/about` shows the first paragraph and links to it | Already present → reorganised | Text was already in `data/company.ts`, verbatim. The About overview no longer repeats the full text. |
| ارزش‌های محوری | https://bamgroup.ir/ارزش-های-محوری/ | 9 «پایبندی به …» statements | `/about/values` | Migrated | All 9, in order, verbatim. |
| معرفی شرکت‌ها | https://bamgroup.ir/معرفی-شرکت-ها/ | شرکت بام خانه سبز: introduction, 13-point approach to regeneration, outlook (2 paragraphs), address, phone | `/about/companies` | Migrated | Only this company is introduced on the source; no other subsidiaries were added. Its operating status is not stated, so none is shown. Phone `33549651` is shown as published (no area code on the source) and is not linked. |
| چشم‌انداز و مأموریت | https://bamgroup.ir/چشم-انداز-و-ماموریت/ | Vision, Mission | `/about/vision-mission` | Migrated | Published as one paragraph with two inline labels; split at those labels into two blocks, each statement unchanged. |
| بخش مهندسی | https://bamgroup.ir/بخش-مهندسی/ | Introduction naming the 3 departments; 8 responsibilities | `/about/engineering` | Migrated | Full scope (coordination of architectural/MEP/structural/equipment documents, planning, QC instructions, HSE instructions, scheduling, assessment, contracts, QC certificates). The homepage Engineering Excellence section follows it on the same page. |
| سیاست QHSE | https://bamgroup.ir/سیاست-qhse/ | 2 policy paragraphs; 3 key commitments | `/about/qhse` | Migrated | No certifications or accreditations added (the source names none). |
| تعهد به 100 اصل کیفیت | https://bamgroup.ir/تعهد-به-100-اصل-کیفیت/ | Introduction + 100 numbered principles | `/about/quality-principles` | Migrated | All 100, original order and numbering, verified in the rendered page (100 items, numbered 1–100). **Principle 65 repeats principle 5 word for word on the source**; both are kept. Client-side search added. |
| جوایز | https://bamgroup.ir/جوایز/ | 9 awards (1389–1395); paragraph on the 1395 summit | `/awards` (existing page, reused) | Already present + enriched | The 9 awards match the 9 published records in `data/awards.ts` one to one (Persian names verbatim in `officialFa`); nothing duplicated. The 1395 summit paragraph (22 Azar 1395) was added as the description of the two 1395 awards. Two source typos were corrected in that paragraph (spacing in «22 آذر», «بین الملی» → «بین المللی»). |

### Assets on corporate pages

Each legacy page has one header image (`/wp-content/uploads/2023/03/…`, about 590 px wide), plus the
legacy logo. **Not migrated**: their resolution is too low for the new layouts, and the QHSE image
appears to be a generic stock photograph of unknown origin. The corporate pages use typography only.
The awards page image (`جایزه-1.jpg`, 196×256) was likewise not migrated.

## 3. Projects

All 39 project links in the 5 legacy categories were opened. Every project already exists in the unified
archive; **no new records were needed**. No slug, image, status or category was changed.

### Category mapping

| Legacy category | Projects | Current category |
| --- | --- | --- |
| مراکز اداری و تجاری | 7 | تجاری (`commercial-leisure`) |
| مراکز بهداشتی و درمانی | 7 | پزشکی (`healthcare`) |
| ساختمان‌های مسکونی | 20 | مسکونی (`residential`) |
| شهرک‌سازی | 2 | پروژه‌های کلان (`large-scale`) for M05; R24 stays مسکونی (see notes) |
| پروژه‌های خارج از کشور | 3 | بین‌المللی (`international`) |

Sports and Hospitality are unchanged.

### Record mapping

| Legacy project | Code | Status of content |
| --- | --- | --- |
| بام سنتر فرمانیه / آوان / شریعتی / دفتر مرکزی / یگانه / کامرانیه | T02 / T03 / T04 / T01 / T05 / T06 | Already present (descriptions from the legacy pages) |
| بام آدرس شیراز (زند) | T14 | Already present |
| بیمارستان نیکان غرب (link `بیمارستان-نیکان`) | H04 | **Source inaccessible**: the legacy link redirects to an image file, not a page. Record kept as is. |
| ساختمان پزشکان عرفان | H02 (کلینیک عرفان) | Already present |
| کلینیک نیکان | H08 | **Migrated**: description and floors (13) added |
| بیمارستان بیماری‌های خاص | H03 (مرکز ملی سرطان) | Already present (same 12-storey cancer hospital) |
| بیمارستان سپید | H05 | Already present. The source's "under construction" and 32,000 m² are not used: the hospital opened in 1401 and the built-up area conflicts with other sources (see PROJECT_RESEARCH_REPORT.md). |
| درمانگاه شهرداری منطقه 14 / کلینیک طهرانی | H06 / H07 | Already present |
| 20 residential projects (بام نیایش … بام سروستان) | R01–R20 | Already present: migrated from these pages earlier (PROJECT_RESEARCH_REPORT.md cites each); key figures spot-checked again (Rad 2,490 m², Mehmandoost 1,543 m², Saman 140 units, Nasrin 10 units, Niloufar 14 floors / 9 units, Sarvestan 3,023 m²) |
| شهرک بام لند شیراز | M05 | Already present |
| بام آدرس چالوس | R24 | Already present. Listed under شهرک‌سازی on the legacy site; kept under مسکونی here. The source gives 4,860 m² for a site of about 200 × 250 m, which do not agree, so no site area is published. |
| پروژه بام لند تاجیکستان | I04 (تاجیک مال) | **Migrated**: description, city, floors, use, architect, builder. Same building (matching renders; the current renders read "Mall of Tajikistan"). **Status conflict**: the legacy page (July 2025) says "در حال اجرا"; the archive lists it as completed by default. Not changed: needs BAM's confirmation. The source also gives 95,000 m² as both "total built-up area" and "site area", so no area is published. |
| پروژه 311 Boulevard دبی | I01 (311) | **Migrated**: description, location (JVC, Dubai), 15 floors, site 5,625.09 m², built-up 65,625 m², 399 units, use |
| پروژه 77 Boulevard دبی | I02 (B77) | **Migrated**: description, location, use, architect, developer (BAMX Properties). The source's area (21,000 sq ft) and expected return (12%) are not published as facts. |

T14 note: the source gives "مساحت زیر بنای مفید: 107,478 m²" (useful floor area); not published as built-up area.

## 4. News (اخبار)

| Legacy article | Date | New site | Status |
| --- | --- | --- | --- |
| افتتاح 35 واحد مسکونی در منطقه زلزله زده کرمانشاه منطقه آبدالان | 2023-02-15 | `/journal/abdalan-35-residential-units` | Already present (verbatim, original date and cover) |
| بازدید شهردار محترم منطقه پنج از پروژه بیمارستان نیکان غرب | 2023-02-15 | `/journal/district-5-mayor-visits-nikan-west-hospital` | Already present |
| بازدید مدیرعامل گروه توسعه مهندسی بام از بافت های فرسوده و تاریخی | 2023-02-15 | `/journal/ceo-visit-historic-urban-fabric` | Already present |

The WordPress API confirms there are no other posts.

## 5. Contact (ارتباط با ما)

Verified on https://bamgroup.ir/ارتباط-با-ما/ (4 December 2026); all values match the brief.

| Group | Address | Phones | Email | New site |
| --- | --- | --- | --- | --- |
| دفتر مرکزی | تهران، بلوار اندرزگو، خیابان وطن پور شمالی، پلاک 5 | 021-22683298, 021-22683385 | info@bamgroup.ir | Already present |
| دفتر فروش | — | 021-22685171, 021-22685191 | sales@bamgroup.ir | Already present |
| دفتر مهندس فرزاد دلیری | … پلاک 5، طبقه 8 | 021-22395087, 021-22395083 | farzad.daliri@yahoo.com | **Migrated** (third block, `tel:` and `mailto:` links) |

The legacy contact form was not migrated: the new site has no form backend, and a form that pretends to
send would mislead visitors.

## 6. Open questions for BAM

1. I04 (بام‌لند تاجیکستان / Mall of Tajikistan): completed or under construction?
2. LinkedIn URL (the toolbar icon stays disabled until one is supplied).
3. Higher-resolution images for the corporate pages, if wanted.
4. English and Arabic translations of the migrated corporate pages (shown in Persian with a note until then).
