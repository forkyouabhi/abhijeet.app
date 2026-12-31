"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { WorkItem } from "@/data/portfolio";
import { SystemFlowStrip } from "@/components/sections/SystemFlowStrip";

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

  return (
    <div
      className="backdrop-fade fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 px-4 py-10 sm:py-16"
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
        className="modal-enter relative w-full max-w-3xl border border-white/20 bg-[#0d0d10]"
      >
        <div aria-hidden="true" className="h-[2px] w-full bg-accent" />

        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5 sm:px-8">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              <span className="text-accent">{work.index}</span> — {work.domainTag} · {work.status}
              {work.isRedacted ? " · REDACTED" : ""}
            </p>
            <h2
              id={`dossier-modal-title-${work.id}`}
              className="mt-2 font-display text-[30px] font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[36px]"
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
            className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted hover:text-ink"
          >
            <span>ESC</span>
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-8 px-6 py-7 sm:px-8">
          <div>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
              System Topology
            </p>
            <SystemFlowStrip nodes={work.systemFlow} caption={work.flowCaption} />
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {work.dossierChapters.map((chapter) => (
              <div
                key={chapter.index}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent sm:col-span-3 sm:pt-0.5">
                  {chapter.index} / NOTE
                </p>
                <div className="sm:col-span-9">
                  <h3 className="font-display text-[16px] font-semibold text-ink">
                    {chapter.heading}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.68] text-ink-muted">
                    {chapter.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="font-mono text-[11px] leading-[1.7] text-ink-dim">
            {work.stack.join(" · ")}
          </p>

          {work.honestyNote && (
            <p className="border-l border-accent/70 pl-4 font-mono text-[10.5px] leading-[1.6] text-ink-muted">
              {work.honestyNote}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-6 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-5">
            {work.links.map((link) =>
              link.href ? (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink underline decoration-white/30 underline-offset-4 hover:text-accent hover:decoration-accent"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span
                  key={link.label}
                  className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-dim"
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
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
