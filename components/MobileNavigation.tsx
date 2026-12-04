"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { isActivePath, isNavGroup, mobileNavigation, type NavGroup } from "@/lib/navigation";
import { useLanguage } from "@/lib/usePreferences";
import { ChevronIcon, CloseIcon } from "./Icons";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

// The navigation drawer for narrow screens: a modal dialog that traps focus,
// closes with Escape or a click on the backdrop, and locks page scrolling.
export function MobileNavigation({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLanguage();
  const pathname = usePathname();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panel.current) return;
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      root.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <div className={open ? "mobile-nav open" : "mobile-nav"} hidden={!open}>
      <div className="mobile-nav-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        ref={panel}
        id="mobile-navigation"
        className="mobile-nav-panel"
        role="dialog"
        aria-modal="true"
        aria-label={t.menuTitle}
      >
        <div className="mobile-nav-head">
          <span className="mobile-nav-title">{t.menuTitle}</span>
          <button type="button" className="menu-close" aria-label={t.menuClose} onClick={onClose}>
            <CloseIcon />
          </button>
        </div>
        <nav aria-label={t.primaryNavigation}>
          <ul className="mobile-nav-list">
            {mobileNavigation.map((item) => {
              if (isNavGroup(item)) return <MobileNavGroup key={item.href} group={item} pathname={pathname} onNavigate={onClose} />;
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={active ? "mobile-nav-link active" : "mobile-nav-link"}
                    aria-current={active ? "page" : undefined}
                    onClick={onClose}
                  >
                    {item.label(t)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="mobile-nav-tools">
          <div className="mobile-nav-tool">
            <span className="mobile-nav-tool-label">{t.languageLabel}</span>
            <LanguageSwitcher variant="full" />
          </div>
          <div className="mobile-nav-tool">
            <span className="mobile-nav-tool-label">{t.themeLabel}</span>
            <ThemeSwitcher showLabel />
          </div>
        </div>
      </div>
    </div>
  );
}

// A collapsible group (About and its pages): a button opens the nested list,
// so every page stays reachable by touch and keyboard without hover. It starts
// open on any page of the group.
function MobileNavGroup({ group, pathname, onNavigate }: { group: NavGroup; pathname: string; onNavigate: () => void }) {
  const { t } = useLanguage();
  const listId = useId();
  const inGroup = group.children.some((child) => isActivePath(pathname, child.href));
  const [open, setOpen] = useState(inGroup);
  useEffect(() => {
    if (inGroup) setOpen(true);
  }, [inGroup]);

  return (
    <li className={open ? "mobile-nav-group open" : "mobile-nav-group"}>
      <button
        type="button"
        className={inGroup ? "mobile-nav-link mobile-nav-toggle active" : "mobile-nav-link mobile-nav-toggle"}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((current) => !current)}
      >
        <span>{group.label(t)}</span>
        <ChevronIcon className="icon mobile-nav-chevron" />
      </button>
      <ul id={listId} className="mobile-nav-sublist" hidden={!open}>
        {group.children.map((child) => {
          const active = isActivePath(pathname, child.href);
          return (
            <li key={child.href}>
              <Link
                href={child.href}
                className={active ? "mobile-nav-sublink active" : "mobile-nav-sublink"}
                aria-current={active ? "page" : undefined}
                onClick={onNavigate}
              >
                {child.label(t)}
              </Link>
            </li>
          );
        })}
      </ul>
    </li>
  );
}
