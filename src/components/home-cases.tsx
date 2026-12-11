"use client";

import { useState } from "react";
import { CaseCard } from "@/components/case-card";
import type { CaseItem } from "@/data/cases";
import type { Lang } from "@/lib/i18n";

type Category = "product" | "communication";

export function HomeCases({ cases, lang }: { cases: CaseItem[]; lang: Lang }) {
  const [category, setCategory] = useState<Category>("product");
  const visibleCases = cases.filter((item) =>
    category === "communication" ? item.slug === "croc-k2" : item.slug !== "croc-k2",
  );

  return (
    <section className="max-w-[705px]">
      <div role="tablist" aria-label={lang === "ru" ? "Направление кейсов" : "Case category"} className="flex items-start gap-4 sm:gap-8">
        {(["product", "communication"] as const).map((value) => {
          const selected = category === value;
          const label = value === "product"
            ? lang === "ru" ? "Продукт" : "Product"
            : lang === "ru" ? "Коммуникация" : "Communication";

          return (
            <button
              key={value}
              id={`home-cases-tab-${value}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="home-cases-panel"
              onClick={() => setCategory(value)}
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
