"use client";

import { useEffect, useId, useRef, useState } from "react";
import { homepageProjects } from "@/data/home";
import { matchesCategory, type ProjectStatus } from "@/data/projects";
import { useLanguage } from "@/lib/usePreferences";
import { CategoryFilter, type CategorySelection } from "../CategoryFilter";
import { DragCarousel } from "../DragCarousel";
import { ProjectCard } from "../ProjectCard";
import { ProjectStatusTabs } from "../ProjectStatusFilter";
import { SectionHeading, TextLink } from "../ui";

/**
 * The homepage Projects section: three status tabs over the two-row drag
 * carousel. Every tab uses the same card, and every project with the status is
 * shown, with or without photographs. Under "Completed" a second row offers the
 * archive's own category filter (components/CategoryFilter.tsx), and "View all
 * projects" opens the archive with the same status and category selected.
 */
export function FeaturedProjects() {
  const { language, t } = useLanguage();
  const panelId = useId();
  const [status, setStatus] = useState<ProjectStatus>("ongoing");
  const [category, setCategory] = useState<CategorySelection>("all");
  const completed = status === "completed";
  const activeCategory: CategorySelection = completed ? category : "all";
  const list = homepageProjects(status, language).filter((project) => matchesCategory(project, activeCategory));

  const query = new URLSearchParams({ status });
  if (activeCategory !== "all") query.set("category", activeCategory);
  const archiveHref = `/projects?${query}`;

  // Every status change starts the category again from "All".
  const selectStatus = (next: ProjectStatus) => {
    setStatus(next);
    setCategory("all");
  };

  // A category with only a few projects fills one row or none. Keep the height
  // of the full completed carousel meanwhile, so the page below never jumps.
  const panel = useRef<HTMLDivElement>(null);
  const [fullHeight, setFullHeight] = useState<number>();
  useEffect(() => {
    const element = panel.current;
    if (!element || !completed || category !== "all") return;
    const observer = new ResizeObserver(() => setFullHeight(element.offsetHeight));
    observer.observe(element);
    return () => observer.disconnect();
  }, [completed, category]);
  const holdHeight = completed && category !== "all" ? fullHeight : undefined;

  return (
    <section className="section home-projects" aria-labelledby="selected-projects-title">
      <div className="container">
        <SectionHeading
          id="selected-projects-title"
          title={t.projectsSectionTitle}
          action={<TextLink href={archiveHref} className="hide-narrow">{t.viewAllProjects}</TextLink>}
        />
        <div className={completed ? "home-filter has-subfilter" : "home-filter"}>
          <ProjectStatusTabs selected={status} onSelect={selectStatus} panelId={panelId} />
        </div>
        <div
          ref={panel}
          id={panelId}
          role="tabpanel"
          aria-labelledby={`${panelId}-tab-${status}`}
          className="project-panel"
          style={holdHeight ? { minHeight: holdHeight } : undefined}
        >
          {completed && (
            <div className="home-subfilter">
              <CategoryFilter selected={category} onSelect={setCategory} />
            </div>
          )}
          {list.length === 0 ? (
            <p className="empty-state">{completed && category !== "all" ? t.categoryEmpty : t.projectsEmpty}</p>
          ) : (
            // Keyed by status and category, so every new selection starts again from the first column.
            <div className="carousel-fade" key={`${status}:${activeCategory}`}>
              <DragCarousel label={t.projectsSectionTitle}>
                {list.map((project) => (
                  <ProjectCard key={project.code} project={project} variant="home" />
                ))}
              </DragCarousel>
            </div>
          )}
        </div>
        <div className="section-end show-narrow">
          <TextLink href={archiveHref}>{t.viewAllProjects}</TextLink>
        </div>
      </div>
    </section>
  );
}
