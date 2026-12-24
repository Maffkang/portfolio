"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CaseNavigationItem } from "@/data/cases";
import type { Lang } from "@/lib/i18n";

export function CaseSectionNavigation({ items, lang }: { items: CaseNavigationItem[]; lang: Lang }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(items[0]?.id ?? "");
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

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
      onClick={() => {
        setActive(item.id);
        setOpen(false);
      }}
      className={`block py-2 text-xs leading-4 tracking-[-0.03em] text-body transition-opacity hover:opacity-100 lg:py-0 lg:text-base lg:leading-[normal] ${active === item.id ? "lg:underline lg:decoration-1 lg:underline-offset-[20%]" : "opacity-70 lg:opacity-60"}`}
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
      <div className="sticky top-[73px] z-[15] lg:hidden">
        <nav
          ref={menuRef}
          aria-label={lang === "ru" ? "Навигация по кейсу" : "Case navigation"}
          className="relative w-fit"
          onKeyDown={(event) => {
            if (open && event.key === "Escape") {
              setOpen(false);
              menuRef.current?.querySelector("button")?.focus();
            }
          }}
        >
          <button
            type="button"
            aria-expanded={open}
            aria-controls="case-mobile-navigation"
            onClick={() => setOpen((value) => !value)}
            className="flex items-start gap-1.5 bg-white p-2 text-base leading-[21px] tracking-[-0.03em] text-body"
          >
            {lang === "ru" ? "Навигация" : "Navigation"}
            <Image
              src="/images/cycle-nav-chevron.svg"
              width={24}
              height={24}
              alt=""
              className={`transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-0" : "-rotate-90"}`}
            />
          </button>
          <div id="case-mobile-navigation" hidden={!open} className="absolute left-0 top-full mt-1 max-h-[calc(100dvh-133px)] w-[205px] max-w-[calc(100vw-32px)] overflow-y-auto overscroll-contain bg-white p-4 shadow-[0_0_8px_#0000000f,0_16px_16px_#0000000a]">
            <div className="flex flex-col gap-1">{links}</div>
          </div>
        </nav>
      </div>
    </>
  );
}
