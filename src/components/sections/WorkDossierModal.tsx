"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Lock, X } from "lucide-react";
import type { WorkItem } from "@/data/portfolio";
import { SystemFlowStrip } from "@/components/sections/SystemFlowStrip";
import { cn } from "@/lib/utils";

interface WorkDossierModalProps {
  work: WorkItem | null;
  onClose: () => void;
}

export function WorkDossierModal({ work, onClose }: WorkDossierModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!work) return;
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    const raf = window.requestAnimationFrame(() => closeBtnRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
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

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      lastFocusedRef.current?.focus();
    };
  }, [onClose, work]);

  if (!work) return null;

  const topAccentClass =
    work.status === "LIVE"
      ? "bg-pine"
      : work.status === "ARCHIVED"
      ? "bg-ink"
      : "bg-amber";

  return (
    <div
      className="backdrop-fade fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/55 px-4 py-8 sm:py-14"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`dossier-modal-title-${work.id}`}
        className="modal-enter relative w-full max-w-3xl rounded-[2px] border border-ink bg-surface"
      >
        {/* Heavy 4px top monograph accent rule */}
        <div aria-hidden="true" className={cn("h-1 w-full", topAccentClass)} />

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-rule px-5 py-4 sm:px-7 sm:py-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              <span className="font-semibold text-pine">{work.index}</span>
              <span>—</span>
              <span>{work.domainTag}</span>
              <span>·</span>
              <span>{work.status}</span>
              {work.isRedacted && (
                <span className="inline-flex items-center gap-1 rounded-[2px] border border-ink/25 bg-paper px-1.5 py-0.5 text-[9px] text-ink-muted">
                  <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                  Redacted
                </span>
              )}
            </div>
            <h2
              id={`dossier-modal-title-${work.id}`}
              className="mt-2 font-display text-[32px] font-normal leading-[1.06] text-ink sm:text-[40px]"
            >
              {work.title}
            </h2>
            <p className="mt-2 max-w-2xl text-[14px] leading-[1.6] text-ink-muted">
              {work.thesis}
            </p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close dossier modal"
            className="inline-flex shrink-0 items-center gap-1 rounded-[2px] border border-rule bg-paper px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted hover:border-ink hover:text-ink"
          >
            <span>ESC</span>
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Body chapters */}
        <div className="space-y-6 px-5 py-6 sm:px-7">
          {/* Embedded System Flow */}
          <div>
            <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-pine">
              System Topology
            </p>
            <SystemFlowStrip
              nodes={work.systemFlow}
              caption={work.flowCaption}
              theme="light"
            />
          </div>

          {/* Numbered editorial chapters */}
          <div className="divide-y divide-rule border-y border-rule">
            {work.dossierChapters.map((chapter) => (
              <div
                key={chapter.index}
                className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-5"
              >
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-pine sm:col-span-3 sm:pt-1">
                  {chapter.index} / NOTE
                </p>
                <div className="sm:col-span-9">
                  <h3 className="font-sans text-[15px] font-semibold text-ink">
                    {chapter.heading}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.68] text-ink-muted">
                    {chapter.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Stack */}
          <div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
              Stack &amp; Components
            </p>
            <ul className="flex flex-wrap gap-1.5">
              {work.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-[2px] border border-rule bg-paper px-2 py-0.5 font-mono text-[10px] text-ink"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {/* Honesty / Scope footnote */}
          {work.honestyNote && (
            <div className="border-l-2 border-amber bg-paper px-3.5 py-2.5 font-mono text-[10.5px] leading-[1.55] text-ink-muted">
              SCOPE NOTE // {work.honestyNote}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule bg-paper px-5 py-3.5 sm:px-7">
          <div className="flex flex-wrap items-center gap-2">
            {work.links.map((link) =>
              link.href ? (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-1.5 rounded-[2px] border border-pine bg-pine px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-white hover:opacity-90"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span
                  key={link.label}
                  className="rounded-[2px] border border-dashed border-ink/25 bg-surface px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-ink-muted"
                >
                  {link.label}
                </span>
              )
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted hover:text-ink"
          >
            Close Dossier
          </button>
        </div>
      </div>
    </div>
  );
}
