"use client";

import { useEffect } from "react";

/**
 * Progressive-enhancement layer that runs entirely against the DOM so the page
 * itself can stay server-rendered:
 *  - reveals `.reveal` elements as they scroll into view
 *  - keeps the section nav in sync with the section currently in view (scrollspy)
 *
 * Everything degrades gracefully: without JS the content is already visible
 * (see the `.reveal` base styles), and reduced-motion users skip the animation.
 */
export default function ScrollEnhancements() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const revealTargets = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal")
    );

    if (prefersReducedMotion) {
      revealTargets.forEach((el) => el.classList.add("is-visible"));
    } else if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
      );

      revealTargets.forEach((el) => revealObserver.observe(el));
    } else {
      revealTargets.forEach((el) => el.classList.add("is-visible"));
    }

    // --- Scrollspy -----------------------------------------------------------
    const navLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>("[data-spy-nav] a")
    );

    const linkById = new Map<string, HTMLAnchorElement[]>();
    navLinks.forEach((link) => {
      const id = link.getAttribute("href")?.replace("#", "") ?? "";
      if (!id) return;
      const existing = linkById.get(id) ?? [];
      existing.push(link);
      linkById.set(id, existing);
    });

    const sections = Array.from(linkById.keys())
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    let spyObserver: IntersectionObserver | null = null;

    if ("IntersectionObserver" in window && sections.length > 0) {
      const visible = new Set<string>();

      const setActive = (id: string) => {
        linkById.forEach((links, key) => {
          links.forEach((link) =>
            link.classList.toggle("is-active", key === id)
          );
        });
      };

      spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              visible.add(entry.target.id);
            } else {
              visible.delete(entry.target.id);
            }
          });

          // Pick the first section (in document order) that is currently visible.
          const current = sections.find((section) => visible.has(section.id));
          if (current) {
            setActive(current.id);
          }
        },
        { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
      );

      sections.forEach((section) => spyObserver?.observe(section));
    }

    return () => {
      spyObserver?.disconnect();
    };
  }, []);

  return null;
}
