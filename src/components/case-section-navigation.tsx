"use client";

import { useEffect, useState } from "react";
import type { CaseNavigationItem } from "@/data/cases";
import type { Lang } from "@/lib/i18n";

export function CaseSectionNavigation({ items, lang }: { items: CaseNavigationItem[]; lang: Lang }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  const links = items.map((item) => (
    <a
      key={item.id}
      href={`#${item.id}`}
      aria-current={active === item.id ? "location" : undefined}
      onClick={() => setOpen(false)}
      className={`block text-sm leading-6 tracking-[-0.42px] transition-opacity hover:opacity-100 lg:text-base lg:leading-[normal] lg:tracking-[-0.48px] ${active === item.id ? "text-body opacity-100 lg:underline lg:decoration-1 lg:underline-offset-[20%]" : "text-body opacity-60 no-underline"}`}
    >
      {item.label}
    </a>
  ));

  return (
    <>
      <nav aria-label={lang === "ru" ? "Навигация по кейсу" : "Case navigation"} className="hidden self-stretch lg:block">
        <div className="sticky top-[132px] max-h-[calc(100vh-156px)] overflow-y-auto">
          <div className="flex flex-col gap-4">{links}</div>
        </div>
      </nav>
      <div className="sticky top-[72px] z-[15] lg:hidden">
        <nav aria-label={lang === "ru" ? "Навигация по кейсу" : "Case navigation"} className="relative bg-white">
          <button
            type="button"
            aria-expanded={open}
            aria-controls="case-mobile-navigation"
            onClick={() => setOpen((value) => !value)}
            className="flex w-full items-center justify-between px-4 py-3 text-sm text-body"
          >
            {lang === "ru" ? "Навигация" : "Navigation"}
            <svg className={`size-4 transition-transform duration-200 ${open ? "rotate-90" : "rotate-0"}`} viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div id="case-mobile-navigation" hidden={!open} className="absolute left-0 top-full z-20 mt-1 max-h-[55vh] w-[205px] max-w-full overflow-y-auto bg-white p-4 shadow-sm">
            {links}
          </div>
        </nav>
      </div>
    </>
  );
}
