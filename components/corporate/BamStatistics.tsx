"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { buildYear, displayedMetrics, statisticsIntro, type Metric } from "@/data/statistics";
import { formatNumber, resolveText, type Language } from "@/lib/i18n";
import { useLanguage } from "@/lib/usePreferences";

const DURATION = 1400;

// The current year: the build year on the server and during hydration, the
// browser's year afterwards, so "years since founding" never goes stale.
const noSubscription = () => () => {};
function useCurrentYear() {
  return useSyncExternalStore(noSubscription, () => new Date().getFullYear(), () => buildYear);
}

function useCountUp(target: number, run: boolean) {
  // Starts at the final value, so the number is right without script and for
  // reduced motion. Counts once, from zero, when the section first appears.
  const [value, setValue] = useState(target);
  useEffect(() => {
    if (!run) {
      setValue(target);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    setValue(0);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run, target]);
  return value;
}

type ItemProps = { metric: Metric; index: number; language: Language; run: boolean; currentYear: number };

function MetricItem({ metric, index, language, run, currentYear }: ItemProps) {
  const placeholder = metric.publication === "placeholder";
  const target = metric.sinceYear !== undefined ? Math.max(0, currentYear - metric.sinceYear) : metric.value ?? 0;
  const value = useCountUp(target, run && !placeholder);
  const prefix = resolveText(metric.prefix, language);
  const unit = resolveText(metric.unit, language);
  const label = resolveText(metric.label, language);
  const note = resolveText(metric.note, language);
  const spoken = placeholder ? undefined : [prefix?.text, formatNumber(target, language), unit?.text, label?.text].filter(Boolean).join(" ");

  return (
    <li className="metric" data-state={placeholder ? "placeholder" : undefined} style={{ "--i": index } as CSSProperties}>
      {metric.icon && (
        <span className="metric-icon">
          <Image src={metric.icon} alt="" width={512} height={512} sizes="(max-width: 580px) 80px, (max-width: 900px) 96px, 112px" />
        </span>
      )}
      {/* Always present, so every number sits on the same line across the row. */}
      <span className="metric-prefix" aria-hidden="true">{prefix?.text}</span>
      <p className="metric-figure">
        {/* The final value for assistive technology; the counting digits are decorative. */}
        {spoken && <span className="visually-hidden">{spoken}</span>}
        <span className="metric-figure-row" aria-hidden="true">
          {placeholder ? (
            <span className="metric-value metric-pending">—</span>
          ) : (
            <span className="metric-value">{formatNumber(value, language)}</span>
          )}
          {unit && <span className="metric-unit">{unit.text}</span>}
        </span>
      </p>
      {label && <p className="metric-label" aria-hidden={spoken ? true : undefined}>{label.text}</p>}
      {note && <p className="metric-note">{note.text}</p>}
    </li>
  );
}

type Reveal = "static" | "waiting" | "shown";

/** BAM in Numbers: the approved metrics only (data/statistics.ts). */
export function BamStatistics() {
  const { language } = useLanguage();
  const list = useRef<HTMLUListElement>(null);
  const currentYear = useCurrentYear();
  const [reveal, setReveal] = useState<Reveal>("static");
  const metrics = displayedMetrics.filter((metric) => resolveText(metric.label, language));
  const title = resolveText(statisticsIntro.title, language);
  const kicker = resolveText(statisticsIntro.kicker, language);

  useEffect(() => {
    const element = list.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Below the fold at load: rise and count when it comes into view. Already visible: leave it.
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    setReveal("waiting");
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setReveal("shown");
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    observer.observe(element);
    return () => observer.disconnect();
    // The list renders once the language resolves after hydration.
  }, [metrics.length]);

  if (metrics.length === 0 || !title) return null;

  return (
    <section className="bam-numbers" id="bam-in-numbers" aria-labelledby="bam-numbers-title">
      <div className="container">
        <div className="bam-numbers-head">
          {kicker && <span className="kicker">{kicker.text}</span>}
          <h2 id="bam-numbers-title" className="section-title">{title.text}</h2>
        </div>
        <ul ref={list} className="metric-grid" data-count={metrics.length} data-reveal={reveal}>
          {metrics.map((metric, index) => (
            <MetricItem key={metric.id} metric={metric} index={index} language={language} run={reveal === "shown"} currentYear={currentYear} />
          ))}
        </ul>
      </div>
    </section>
  );
}
