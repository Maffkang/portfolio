"use client";

import { useState, type KeyboardEvent } from "react";
import { CaseCard } from "@/components/case-card";
import type { CaseItem } from "@/data/cases";
import type { Lang } from "@/lib/i18n";

type Category = "featured" | "all";

const categories: Category[] = ["featured", "all"];
const featuredSlugs = new Set(["cycle", "zippy", "travel-card"]);

export function HomeCases({ cases, lang }: { cases: CaseItem[]; lang: Lang }) {
  const [category, setCategory] = useState<Category>("featured");
  const visibleCases = category === "featured"
    ? cases.filter((item) => featuredSlugs.has(item.slug))
    : cases;

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    let next: Category;
    if (event.key === "Home") next = "featured";
    else if (event.key === "End") next = "all";
    else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      next = category === "featured" ? "all" : "featured";
    } else return;
    event.preventDefault();
    setCategory(next);
    document.getElementById(`home-cases-tab-${next}`)?.focus();
  }

  return (
    <section className="max-w-[705px]">
      <div role="tablist" aria-label={lang === "ru" ? "Список кейсов" : "Case list"} className="flex items-start gap-4 sm:gap-8">
        {categories.map((value) => {
          const selected = category === value;
          const label = value === "featured"
            ? lang === "ru" ? "Избранное" : "Featured"
            : lang === "ru" ? "Все кейсы" : "All cases";

          return (
            <button
              key={value}
              id={`home-cases-tab-${value}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="home-cases-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setCategory(value)}
              onKeyDown={handleTabKeyDown}
              className={`border-b pb-1 text-[28px] font-medium leading-normal tracking-[-0.84px] transition-opacity sm:text-4xl sm:tracking-[-1.08px] ${selected ? "border-body text-body opacity-100" : "border-transparent text-body opacity-30"}`}
            >
              {label}
            </button>
          );
        })}
      </div>
      <div id="home-cases-panel" role="tabpanel" aria-labelledby={`home-cases-tab-${category}`} className="mt-8 flex flex-col gap-8">
        {visibleCases.map((item) => (
          <CaseCard key={item.slug} item={item} lang={lang} />
        ))}
      </div>
    </section>
  );
}
