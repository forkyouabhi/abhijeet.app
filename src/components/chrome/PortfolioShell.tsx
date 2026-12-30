"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { NAV_SECTIONS, type NavSection, type WorkCategory } from "@/data/portfolio";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";
import { IndexRail } from "@/components/chrome/IndexRail";
import { MobileTopBar } from "@/components/chrome/MobileTopBar";
import { CommandFilterModal } from "@/components/chrome/CommandFilterModal";
import { HeroSection } from "@/components/sections/HeroSection";
import { SelectedWorksSection } from "@/components/sections/SelectedWorksSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";

export function PortfolioShell() {
  const { reduceMotion } = useMotionPreference();
  const [activeSection, setActiveSection] = useState<NavSection["id"]>("home");
  const [activeCategory, setActiveCategory] = useState<WorkCategory>("All");
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const rafRef = useRef<number | null>(null);

  // Continuous RAF scroll-progress engine (disabled under reduceMotion)
  useEffect(() => {
    if (reduceMotion) {
      setScrollProgress(0);
      document.documentElement.style.setProperty("--scroll-progress", "0");
      return;
    }

    const updateProgress = () => {
      rafRef.current = null;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const next = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(next);
      document.documentElement.style.setProperty(
        "--scroll-progress",
        next.toFixed(4)
      );
    };

    const handleScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [reduceMotion]);

  // Scroll-spy using IntersectionObserver across the 5 indexed sections.
  useEffect(() => {
    const sections = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.intersectionRatio);
        }

        const nearBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 40;
        if (nearBottom) {
          setActiveSection("contact");
          return;
        }

        let bestId: NavSection["id"] = "home";
        let bestRatio = -1;
        for (const sec of NAV_SECTIONS) {
          const r = ratios.get(sec.id) ?? 0;
          if (r > bestRatio) {
            bestRatio = r;
            bestId = sec.id;
          }
        }
        if (bestRatio > 0) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: "-15% 0px -35% 0px",
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      }
    );

    sections.forEach((el) => observer.observe(el));

    const handleScrollBottom = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        setActiveSection("contact");
      } else if (window.scrollY < 48) {
        setActiveSection("home");
      }
    };

    window.addEventListener("scroll", handleScrollBottom, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollBottom);
    };
  }, []);

  // Global Ctrl/Cmd + K shortcut
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const scrollToElement = useCallback(
    (elementId: string) => {
      const target = document.getElementById(elementId);
      if (!target) return;
      target.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    },
    [reduceMotion]
  );

  const handleNavigate = useCallback(
    (sectionId: NavSection["id"]) => {
      setActiveSection(sectionId);
      scrollToElement(sectionId);
    },
    [scrollToElement]
  );

  const handleJumpToWork = useCallback(
    (workId: string, category?: WorkCategory) => {
      if (category) {
        setActiveCategory(category);
      } else {
        setActiveCategory("All");
      }
      setActiveSection("work");
      window.requestAnimationFrame(() => {
        scrollToElement(`work-${workId}`);
      });
    },
    [scrollToElement]
  );

  const activeNav =
    NAV_SECTIONS.find((s) => s.id === activeSection) ?? NAV_SECTIONS[0];

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[2px] focus:border focus:border-ink focus:bg-pine focus:px-4 focus:py-2 focus:font-mono focus:text-[11px] focus:uppercase focus:tracking-[0.1em] focus:text-white"
      >
        Skip to 01 Work
      </a>

      <MobileTopBar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
      />
      <div aria-hidden="true" className="h-[88px] lg:hidden" />

      <div className="flex w-full">
        <IndexRail
          activeSection={activeSection}
          scrollProgress={scrollProgress}
          onNavigate={handleNavigate}
          onOpenSearch={() => setSearchOpen(true)}
        />

        <main className="min-w-0 flex-1 lg:pl-[238px] xl:pl-[258px]">
          {/* Desktop sticky telemetry header bar */}
          <div
            aria-hidden="true"
            className="sticky top-0 z-20 hidden items-center justify-between border-b border-ink/20 bg-paper/95 px-8 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted lg:flex lg:px-12"
          >
            <span className="flex items-center gap-3">
              <span className="text-pine font-semibold tabular-nums">
                SEC {activeNav.index} / 04
              </span>
              <span className="text-rule">|</span>
              <span>{activeNav.label}</span>
            </span>
            <span className="flex items-center gap-3 tabular-nums">
              <span>
                SCROLL {String(Math.round(scrollProgress * 100)).padStart(3, "0")}%
              </span>
              <span className="text-rule">|</span>
              <span className={reduceMotion ? "text-amber" : "text-pine"}>
                {reduceMotion ? "STATIC" : "KINETIC"}
              </span>
            </span>
          </div>

          <HeroSection
            onExploreWork={() => handleNavigate("work")}
            onOpenSearch={() => setSearchOpen(true)}
            onJumpToWork={(workId) => handleJumpToWork(workId)}
            scrollProgress={scrollProgress}
          />
          <SelectedWorksSection
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            onOpenSearch={() => setSearchOpen(true)}
          />
          <ExperienceSection />
          <AboutSection />
          <ContactSection onBackToTop={() => handleNavigate("home")} />
        </main>
      </div>

      <CommandFilterModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onJumpToWork={handleJumpToWork}
        onNavigateSection={handleNavigate}
      />
    </div>
  );
}
