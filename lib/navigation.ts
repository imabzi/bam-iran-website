import type { Dictionary } from "./i18n";

export type NavItem = { href: string; label: (t: Dictionary) => string };
export type NavGroup = NavItem & { children: NavItem[] };

export const homeNavigation: NavItem = { href: "/", label: (t) => t.navHome };
export const aboutNavigation: NavItem = { href: "/about", label: (t) => t.navAbout };
export const teamNavigation: NavItem = { href: "/team", label: (t) => t.navTeam };
export const awardsNavigation: NavItem = { href: "/awards", label: (t) => t.navAwards };
export const contactNavigation: NavItem = { href: "/contact", label: (t) => t.navContact };
const projectsNavigation: NavItem = { href: "/projects", label: (t) => t.navProjects };
const architectsNavigation: NavItem = { href: "/architects", label: (t) => t.navArchitects };
const eventsNavigation: NavItem = { href: "/events", label: (t) => t.navEvents };
const journalNavigation: NavItem = { href: "/journal", label: (t) => t.navJournal };

// The corporate pages under About, in the order of the official site's
// "درباره ما" menu (bamgroup.ir). Awards keeps its own page at /awards.
// The slugs are the ones app/about/[section] builds (data/corporatePages.ts).
export const aboutSectionNavigation: NavItem[] = [
  { href: "/about/company", label: (t) => t.navAboutCompany },
  { href: "/about/values", label: (t) => t.navAboutValues },
  { href: "/about/companies", label: (t) => t.navAboutCompanies },
  { href: "/about/vision-mission", label: (t) => t.navAboutVisionMission },
  { href: "/about/engineering", label: (t) => t.navAboutEngineering },
  { href: "/about/qhse", label: (t) => t.navAboutQhse },
  { href: "/about/quality-principles", label: (t) => t.navAboutQualityPrinciples },
  awardsNavigation,
];

// About and its pages: the overview first, then the eight corporate pages.
export const aboutGroup: NavGroup = { ...aboutNavigation, children: [aboutNavigation, ...aboutSectionNavigation] };

// The desktop header: short top-level links and one group for the company
// pages, so the bar stays uncrowded. Home is the logo; Contact is the header's
// own button.
export const primaryNavigation: Array<NavItem | NavGroup> = [
  projectsNavigation,
  architectsNavigation,
  teamNavigation,
  eventsNavigation,
  journalNavigation,
  aboutGroup,
];

// The mobile menu: every page, About as a collapsible group.
export const mobileNavigation: Array<NavItem | NavGroup> = [
  homeNavigation,
  projectsNavigation,
  architectsNavigation,
  teamNavigation,
  eventsNavigation,
  journalNavigation,
  aboutGroup,
  contactNavigation,
];

// Every top-level page, in the approved order: the footer.
export const siteNavigation: NavItem[] = [
  homeNavigation,
  projectsNavigation,
  architectsNavigation,
  teamNavigation,
  awardsNavigation,
  eventsNavigation,
  journalNavigation,
  aboutNavigation,
  contactNavigation,
];

export function isNavGroup(item: NavItem | NavGroup): item is NavGroup {
  return "children" in item;
}

export function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  // The About overview is active on its own page only: each corporate page
  // has its own entry in the same menu.
  if (href === "/about") return pathname === "/about";
  return pathname === href || pathname.startsWith(`${href}/`);
}
