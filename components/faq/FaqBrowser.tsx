"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import type { FaqEntry } from "@/services/faqs";

export function FaqBrowser({ items }: { items: FaqEntry[] }) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | "all">("all");
  const faqCategories = useMemo(
    () => Array.from(new Set(items.map((item) => item.category))),
    [items],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory = activeCategory === "all" || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [items, query, activeCategory]);

  return (
    <div>
      <div className="relative">
        <Search
          size={18}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary"
        />
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search frequently asked questions"
          className="w-full rounded-input border border-border bg-white py-3 pl-11 pr-4 text-sm text-text-primary outline-none transition-colors focus:border-secondary"
        />
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveCategory("all")}
          className={`rounded-button px-4 py-2 text-sm font-medium transition-colors ${
            activeCategory === "all"
              ? "bg-primary text-white"
              : "bg-background-secondary text-text-secondary hover:bg-border"
          }`}
        >
          All
        </button>
        {faqCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`rounded-button px-4 py-2 text-sm font-medium transition-colors ${
              activeCategory === category
                ? "bg-primary text-white"
                : "bg-background-secondary text-text-secondary hover:bg-border"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {filtered.length === 0 ? (
          <div className="rounded-card border border-dashed border-border py-16 text-center">
            <p className="text-base font-medium text-text-primary">No matching questions</p>
            <p className="mt-1 text-sm text-text-secondary">
              Try a different search term, or contact us directly for help.
            </p>
          </div>
        ) : (
          <Accordion items={filtered} />
        )}
      </div>
    </div>
  );
}
