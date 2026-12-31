"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import {
  EXPERIENCES,
  NAV_SECTIONS,
  WORK_CATEGORIES,
  WORKS,
  type NavSection,
  type WorkCategory,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface CommandFilterModalProps {
  open: boolean;
  onClose: () => void;
  activeCategory: WorkCategory;
  onSelectCategory: (category: WorkCategory) => void;
  onJumpToWork: (workId: string, category?: WorkCategory) => void;
  onNavigateSection: (sectionId: NavSection["id"]) => void;
}

interface SearchResultItem {
  id: string;
  group: "Selected Works" | "Experience" | "Sections";
  index: string;
  title: string;
  meta: string;
  action: () => void;
}

export function CommandFilterModal({
  open,
  onClose,
  activeCategory,
  onSelectCategory,
  onJumpToWork,
  onNavigateSection,
}: CommandFilterModalProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open) {
      lastFocusedRef.current = document.activeElement as HTMLElement | null;
      setQuery("");
      setActiveIndex(0);
      const timer = window.requestAnimationFrame(() => inputRef.current?.focus());
      return () => window.cancelAnimationFrame(timer);
    }
    if (lastFocusedRef.current) {
      lastFocusedRef.current.focus();
      lastFocusedRef.current = null;
    }
  }, [open]);

  const results = useMemo<SearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();

    const matchedWorks: SearchResultItem[] = WORKS.filter((work) => {
      const categoryMatch =
        activeCategory === "All" || work.categories.includes(activeCategory);
      if (!categoryMatch) return false;
      if (!q) return true;
      return [
        work.index,
        work.title,
        work.domainTag,
        work.status,
        work.thesis,
        work.stack.join(" "),
        work.categories.join(" "),
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    }).map((work) => ({
      id: `work-${work.id}`,
      group: "Selected Works",
      index: work.index,
      title: work.title,
      meta: `${work.domainTag} · ${work.status}`,
      action: () => onJumpToWork(work.id, activeCategory),
    }));

    const matchedExp: SearchResultItem[] = EXPERIENCES.filter((entry) => {
      if (!q) return activeCategory === "All";
      return [
        entry.index,
        entry.organization,
        entry.role,
        entry.period,
        entry.location,
        entry.summary,
        entry.tags.join(" "),
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    }).map((entry) => ({
      id: `exp-${entry.id}`,
      group: "Experience",
      index: entry.index,
      title: entry.organization,
      meta: `${entry.role} · ${entry.period}`,
      action: () => onNavigateSection("experience"),
    }));

    const matchedSections: SearchResultItem[] = NAV_SECTIONS.filter((sec) => {
      if (!q) return false;
      return `${sec.index} ${sec.label}`.toLowerCase().includes(q);
    }).map((sec) => ({
      id: `sec-${sec.id}`,
      group: "Sections",
      index: sec.index,
      title: sec.label,
      meta: `Jump to ${sec.index} / ${sec.label.toUpperCase()}`,
      action: () => onNavigateSection(sec.id),
    }));

    return [...matchedWorks, ...matchedExp, ...matchedSections];
  }, [activeCategory, onJumpToWork, onNavigateSection, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, activeCategory, open]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((prev) =>
          results.length === 0 ? 0 : (prev + 1) % results.length
        );
        return;
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((prev) =>
          results.length === 0
            ? 0
            : (prev - 1 + results.length) % results.length
        );
        return;
      }
      if (event.key === "Enter") {
        const target = event.target as HTMLElement | null;
        if (target?.tagName === "BUTTON" && target !== inputRef.current) return;
        const selected = results[activeIndex];
        if (selected) {
          event.preventDefault();
          selected.action();
          onClose();
        }
        return;
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeIndex, onClose, open, results]);

  if (!open) return null;

  const grouped: Array<{
    label: SearchResultItem["group"];
    items: Array<SearchResultItem & { flatIndex: number }>;
  }> = [];

  results.forEach((item, flatIndex) => {
    const existing = grouped.find((g) => g.label === item.group);
    if (existing) {
      existing.items.push({ ...item, flatIndex });
    } else {
      grouped.push({ label: item.group, items: [{ ...item, flatIndex }] });
    }
  });

  return (
    <div
      className="backdrop-fade fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-16 sm:pt-24"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search and filter dossier"
        className="modal-enter w-full max-w-xl border border-white/20 bg-[#0d0d10]"
      >
        <div aria-hidden="true" className="h-[2px] w-full bg-accent" />

        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search works, stacks, or experience..."
            aria-label="Search portfolio dossier"
            className="w-full bg-transparent font-sans text-[14px] text-ink placeholder:text-ink-dim focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search dialog"
            className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase text-ink-muted hover:text-ink"
          >
            <span>ESC</span>
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Bare underlined category filter tabs */}
        <div className="flex flex-wrap items-center gap-5 border-b border-white/10 px-4">
          {WORK_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectCategory(category)}
                className={cn(
                  "border-b py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors",
                  isSelected
                    ? "border-accent text-ink"
                    : "border-transparent text-ink-muted hover:text-ink"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="max-h-[55vh] overflow-y-auto divide-y divide-white/8">
          {grouped.length === 0 ? (
            <div className="px-5 py-10 text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                No matching entries.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  onSelectCategory("All");
                }}
                className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-accent hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            grouped.map((group) => (
              <div key={group.label}>
                <p className="px-4 py-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-dim">
                  {group.label}
                </p>
                <ul role="listbox" aria-label={group.label}>
                  {group.items.map((item) => {
                    const isHighlighted = item.flatIndex === activeIndex;
                    return (
                      <li key={item.id} role="option" aria-selected={isHighlighted}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(item.flatIndex)}
                          onClick={() => {
                            item.action();
                            onClose();
                          }}
                          className={cn(
                            "flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors",
                            isHighlighted ? "bg-surface" : "hover:bg-surface/60"
                          )}
                        >
                          <div className="flex min-w-0 items-baseline gap-3">
                            <span
                              className={cn(
                                "shrink-0 font-mono text-[10.5px] tabular-nums",
                                isHighlighted ? "text-accent" : "text-ink-dim"
                              )}
                            >
                              {item.index}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate font-display text-[14px] font-medium text-ink">
                                {item.title}
                              </p>
                              <p className="truncate font-mono text-[9.5px] uppercase tracking-[0.06em] text-ink-muted">
                                {item.meta}
                              </p>
                            </div>
                          </div>
                          <ArrowRight
                            className={cn(
                              "h-3.5 w-3.5 shrink-0",
                              isHighlighted ? "text-accent" : "text-ink-dim"
                            )}
                            aria-hidden="true"
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink-dim">
          <span>↑↓ Navigate · ↵ Jump · Esc Close</span>
          <span className="tabular-nums">{results.length}</span>
        </div>
      </div>
    </div>
  );
}
