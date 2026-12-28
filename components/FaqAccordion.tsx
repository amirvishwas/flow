"use client";

import { useState } from "react";

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Interactive accessible FAQ accordion with smooth CSS grid height transitions.
 */
export default function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        const buttonId = `faq-btn-${i}`;
        const panelId = `faq-panel-${i}`;

        return (
          <div
            key={item.question}
            className={`rounded-2xl border backdrop-blur-md transition duration-300 ${
              isOpen
                ? "border-lavender/40 bg-white/[0.06] shadow-[0_12px_40px_rgba(139,124,240,.12)]"
                : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]"
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className="flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender sm:gap-4 sm:px-6 sm:py-5"
              >
                <span className={`text-sm font-semibold transition sm:text-base ${isOpen ? "text-white" : "text-zinc-200"}`}>
                  {item.question}
                </span>
                <span
                  aria-hidden
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border transition duration-300 ${
                    isOpen
                      ? "border-lavender/50 bg-lavender/20 text-lavender-light"
                      : "border-white/10 bg-white/5 text-zinc-400"
                  }`}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-4 pb-4 text-sm leading-relaxed text-zinc-400 sm:px-6 sm:pb-6">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
