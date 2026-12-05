import type { TextValue } from "@/lib/i18n";

// BAM's corporate history: the seven milestones of the history published in
// BAMX Horizon magazine, approved for the website in the 1405 update. This is
// the only copy. The homepage timeline and the About page both read it.
//
// Years are Gregorian, as in the magazine. Keep the meaning of each milestone
// as approved: 1995 is Dr Kavosi's professional beginning and 2004 is the
// founding of BAM, two separate events. 2028 and 2032 are plans and a vision,
// never achievements, and are labelled as such wherever they appear.
//
// Persian only for this phase. English and Arabic text is added later; until
// then English hides the timeline and Arabic shows the Persian original.

export type MilestoneKind = "history" | "plan" | "vision";

// What the visual panel shows for a milestone. A photograph is used only where
// it is an existing BAM project that belongs to that period (its completion or
// opening year) or that the milestone names. Otherwise abstract linework is
// drawn, never a building presented as a real historical project.
export type MilestoneVisual =
  | { type: "drawing"; drawing: "origin" | "foundation" | "network" | "horizon" }
  | {
      type: "photo";
      projectCode: string;
      src: string;
      position?: string;
      caption: TextValue;
      render?: boolean; // An architectural rendering, not a photograph.
    };

// The homepage timeline's photo collage: three photographs per milestone in
// one of three editorial patterns (components/history/HistoryTimeline.tsx,
// styles in app/styles/corporate.css under "History collage").
//
// To replace a photograph, overwrite its file in public/home/history/ (same
// name) or point `src` at a new file, and update width, height and alt; set
// `illustrative: false` and add a `caption` once it is a verified BAM image.
// Sources and licences: public/home/history/IMAGE_SOURCES.md.
export type CollageImage = {
  src: string;
  width: number;
  height: number;
  alt: TextValue;
  position?: string; // CSS object-position within its cell.
  caption?: TextValue; // Shown on BAM's own images: what and when.
  illustrative?: boolean; // Temporary stock photography, labelled تصویر نمایشی.
};

type CollageImages = [CollageImage, CollageImage, CollageImage];

// Pattern A, vertical-feature: a tall feature image beside a landscape and a
// square. Pattern B, horizontal-feature: a wide image over a square and a
// slightly tall one. Pattern C, asymmetric-editorial: "dominant" (a large
// near-square, a tall image and a wide strip) or "panorama" (a wide image, a
// tower-like tall image and a square). Sides are physical, whatever the
// language direction.
export type MilestoneCollage =
  | { layout: "vertical-feature"; feature: "left" | "right"; images: CollageImages }
  | { layout: "horizontal-feature"; square: "left" | "right"; images: CollageImages }
  | { layout: "asymmetric-editorial"; arrangement: "dominant" | "panorama"; images: CollageImages };

export type Milestone = {
  id: string;
  years: [number] | [number, number];
  kind: MilestoneKind;
  label: TextValue; // The short name of the stage.
  heading: TextValue;
  text: TextValue;
  visual: MilestoneVisual; // The About page's single visual.
  collage: MilestoneCollage; // The homepage timeline's collage.
};

const historyImage = (file: string, width: number, height: number, alt: string, extra: Partial<CollageImage> = {}): CollageImage => ({
  src: `/home/history/${file}.webp`,
  width,
  height,
  alt: { fa: alt },
  illustrative: true,
  ...extra,
});

export const historyIntro = {
  kicker: { fa: "تاریخچه بام" } satisfies TextValue,
  title: { fa: "از یک ایده تا یک میراث ماندگار" } satisfies TextValue,
  subtitle: { fa: "روایتی از شکل‌گیری، رشد و توسعه بام در مسیر معماری و ساخت‌وساز" } satisfies TextValue,
  yearsNote: { fa: "سال‌ها به میلادی" } satisfies TextValue,
};

// Labels for the schematic network diagram of the 2024 milestone.
export const networkLabels: Record<"iran" | "uae" | "armenia" | "tajikistan", TextValue> = {
  iran: { fa: "ایران" },
  uae: { fa: "امارات" },
  armenia: { fa: "ارمنستان" },
  tajikistan: { fa: "تاجیکستان" },
};

export const milestoneKindLabels: Record<Exclude<MilestoneKind, "history">, TextValue> = {
  plan: { fa: "برنامه آینده" },
  vision: { fa: "چشم‌انداز آینده" },
};

// The collage's note on temporary stock photography.
export const collageNotes = {
  allIllustrative: { fa: "تصاویر نمایشی" } satisfies TextValue,
  othersIllustrative: { fa: "سایر تصاویر نمایشی است" } satisfies TextValue,
};

export const milestones: Milestone[] = [
  {
    id: "1995",
    years: [1995],
    kind: "history",
    label: { fa: "آغاز مسیر حرفه‌ای" },
    heading: { fa: "آغاز تجربه در ساخت‌وساز و توسعه" },
    text: { fa: "دکتر مهدی کاووسی فعالیت حرفه‌ای خود را در حوزه ساخت‌وساز، توسعه املاک و سرمایه‌گذاری آغاز کرد؛ مسیری که در سال‌های بعد به شکل‌گیری و توسعه مجموعه بام انجامید." },
    visual: { type: "drawing", drawing: "origin" },
    collage: {
      layout: "vertical-feature",
      feature: "left",
      images: [
        historyImage("1995-01", 960, 1459, "کارگاه ساختمانی در مرحله اجرای سازه"),
        historyImage("1995-02", 1024, 683, "میلگردهای آرماتوربندی در کارگاه ساختمانی"),
        historyImage("1995-03", 1024, 683, "نقشه‌های فنی و معماری روی میز طراحی", { position: "60% 50%" }),
      ],
    },
  },
  {
    id: "2004",
    years: [2004],
    kind: "history",
    label: { fa: "تأسیس بام" },
    heading: { fa: "شکل‌گیری شرکت بام در تهران" },
    text: { fa: "شرکت بام در تهران تأسیس شد و با تکیه بر تجربه حرفه‌ای دکتر کاووسی، فعالیت خود را به‌عنوان مجموعه‌ای متمرکز بر ساخت‌وساز و توسعه پروژه‌های ساختمانی گسترش داد." },
    visual: { type: "drawing", drawing: "foundation" },
    collage: {
      layout: "vertical-feature",
      feature: "right",
      images: [
        historyImage("2004-01", 992, 1600, "دکتر مهدی کاووسی، مدیرعامل گروه بام", { illustrative: false, position: "50% 30%", caption: { fa: "دکتر مهدی کاووسی، مدیرعامل" } }),
        historyImage("2004-02", 1024, 683, "اسکلت ساختمان در حال ساخت با جرثقیل‌های برجی", { position: "50% 65%" }),
        historyImage("2004-03", 960, 640, "ابزار ترسیم روی نقشه معماری"),
      ],
    },
  },
  {
    id: "2007-2011",
    years: [2007, 2011],
    kind: "history",
    label: { fa: "گسترش سبد پروژه‌ها" },
    heading: { fa: "توسعه فعالیت در بخش‌های مختلف" },
    text: { fa: "بام با اجرای پروژه‌های مسکونی، صنعتی و درمانی، دامنه فعالیت‌های خود را گسترش داد و حضور خود را در تهران و سایر مناطق ایران تقویت کرد." },
    // Completed in 1390 (2011–12), when it received the national luxury award.
    visual: {
      type: "photo",
      projectCode: "R01",
      src: "/projects/bam-jamshidieh/exterior/exterior-01.jpg",
      position: "50% 45%",
      caption: { fa: "بام جمشیدیه، تکمیل ۱۳۹۰" },
    },
    collage: {
      layout: "horizontal-feature",
      square: "left",
      images: [
        historyImage("2007-2011-01", 1600, 1067, "نمای بیرونی ساختمان مسکونی بام جمشیدیه", { illustrative: false, position: "50% 45%", caption: { fa: "بام جمشیدیه، تکمیل ۱۳۹۰" } }),
        historyImage("2007-2011-02", 960, 636, "نمای فلزی یک ساختمان صنعتی", { position: "30% 50%" }),
        historyImage("2007-2011-03", 690, 1024, "نمای یک ساختمان مسکونی با بالکن"),
      ],
    },
  },
  {
    id: "2012-2017",
    years: [2012, 2017],
    kind: "history",
    label: { fa: "توسعه تخصصی" },
    heading: { fa: "گسترش فعالیت در حوزه‌های متنوع ساخت‌وساز" },
    text: { fa: "دامنه پروژه‌های بام به حوزه‌های متنوع‌تری از جمله بیمارستان‌ها، مراکز درمانی، مراکز تجاری، هتل‌ها و پروژه‌های مسکونی شاخص توسعه یافت." },
    // Opened in Esfand 1391 (March 2013).
    visual: {
      type: "photo",
      projectCode: "H06",
      src: "/projects/district-14-specialized-clinic/exterior/exterior-01.jpg",
      caption: { fa: "درمانگاه تخصصی شهرداری منطقه ۱۴، افتتاح ۱۳۹۱" },
    },
    collage: {
      layout: "vertical-feature",
      feature: "right",
      images: [
        historyImage("2012-2017-01", 1600, 1344, "نمای بیرونی درمانگاه تخصصی شهرداری منطقه ۱۴", { illustrative: false, position: "52% 50%", caption: { fa: "درمانگاه تخصصی منطقه ۱۴، افتتاح ۱۳۹۱" } }),
        historyImage("2012-2017-02", 1024, 679, "فضای داخلی آتریوم با سقف شیشه‌ای"),
        historyImage("2012-2017-03", 934, 1200, "جزئیات سازه سقف یک بنای معاصر"),
      ],
    },
  },
  {
    id: "2024",
    years: [2024],
    kind: "history",
    label: { fa: "توسعه بین‌المللی" },
    heading: { fa: "گسترش فعالیت‌ها در بازارهای بین‌المللی" },
    text: { fa: "مجموعه با توسعه فعالیت‌های بین‌المللی خود تحت برند BAMX، حضور در بازارهایی از جمله امارات متحده عربی، ارمنستان و تاجیکستان را گسترش داد." },
    visual: { type: "drawing", drawing: "network" },
    collage: {
      layout: "horizontal-feature",
      square: "right",
      images: [
        historyImage("2024-01", 1024, 683, "دو ساختمان معاصر در برابر آسمان آبی", { position: "50% 35%" }),
        historyImage("2024-02", 900, 1200, "برج شیشه‌ای در حال ساخت", { position: "50% 40%" }),
        historyImage("2024-03", 900, 1200, "نمای سنگی و شیشه‌ای یک ساختمان معاصر"),
      ],
    },
  },
  {
    id: "2028",
    years: [2028],
    kind: "plan",
    label: { fa: "برنامه‌های تحویل آینده" },
    heading: { fa: "تحویل پروژه‌های برنامه‌ریزی‌شده" },
    text: { fa: "بر اساس برنامه‌های توسعه مطرح‌شده در تاریخچه مجموعه، تحویل تعدادی از پروژه‌های منتخب در امارات و ایران، از جمله بام لند شیراز، برای این دوره پیش‌بینی شده است." },
    // Named in the milestone. An architectural rendering of a project in progress.
    visual: {
      type: "photo",
      projectCode: "M05",
      src: "/projects/bam-land-shiraz-township/exterior/exterior-01.jpg",
      caption: { fa: "بام لند شیراز، رندر معماری" },
      render: true,
    },
    collage: {
      layout: "asymmetric-editorial",
      arrangement: "dominant",
      images: [
        historyImage("2028-01", 1600, 1247, "رندر معماری بام لند شیراز", { illustrative: false, caption: { fa: "بام لند شیراز، رندر معماری" } }),
        historyImage("2028-02", 800, 1200, "جرثقیل برجی در کارگاه ساختمانی", { position: "40% 50%" }),
        historyImage("2028-03", 1024, 683, "ماکت معماری یک مجموعه شهری", { position: "50% 60%" }),
      ],
    },
  },
  {
    id: "2032",
    years: [2032],
    kind: "vision",
    label: { fa: "چشم‌انداز توسعه" },
    heading: { fa: "افق‌های جدید در توسعه منطقه‌ای" },
    text: { fa: "چشم‌انداز مجموعه بر ورود به بازارهای جدید، توسعه همکاری‌های راهبردی و شناسایی فرصت‌های تازه در حوزه ساخت‌وساز و توسعه املاک در منطقه متمرکز است." },
    visual: { type: "drawing", drawing: "horizon" },
    collage: {
      layout: "asymmetric-editorial",
      arrangement: "panorama",
      images: [
        historyImage("2032-01", 1024, 678, "نمای شیشه‌ای یک بنای معاصر"),
        historyImage("2032-02", 683, 1024, "برجی در مه", { position: "50% 70%" }),
        historyImage("2032-03", 1024, 683, "ماکت معماری ساختمان‌های شهری", { position: "65% 50%" }),
      ],
    },
  },
];

// The founding year, used by the "years since founding" statistic.
export const foundingYear = 2004;
