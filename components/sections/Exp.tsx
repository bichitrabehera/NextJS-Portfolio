
"use client";

import { useState } from "react";
import { experiences } from "@/data/exp"
import Heading from "../ui/Heading";

function Exp() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="experience" className="pt-12">
      <Heading heading="Experience" />

      <ul className="flex flex-col lowercase">
        {experiences.map((experience) => {
          const key = `${experience.company}-${experience.role}`;
          const isExpanded = expanded === key;

          return (
            <li key={key} className="group rounded-lg py-3">
              <div className="flex items-center gap-4">
                {/* Icon */}
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-foreground/[0.07] text-foreground/60">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-5"
                  >
                    <rect x="3" y="7" width="18" height="13" rx="2" />
                    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
                  </svg>
                </div>

                {/* Details */}
                <button
                  type="button"
                  onClick={() => setExpanded(isExpanded ? null : key)}
                  aria-expanded={isExpanded}
                  className="flex min-w-0 flex-1 items-center gap-2 text-left"
                >
                  <div className="min-w-0 flex-1">
                    <h2 className="text-sm font-medium text-foreground">
                      {experience.role}
                    </h2>
                    <p className="truncate text-sm text-foreground/50">
                      {experience.company}
                    </p>
                  </div>

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className={`size-4 shrink-0 text-foreground/40 opacity-0 transition-all group-hover:opacity-100 ${isExpanded ? "rotate-180 opacity-100" : ""
                      }`}
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {/* Duration */}
                <span className="shrink-0 text-xs text-foreground/40">
                  {experience.duration}
                </span>
              </div>

              {/* Expanded description */}
              <div
                className={`grid transition-[grid-template-rows] duration-200 ${isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
              >
                <div className="overflow-hidden">
                  <p className="ml-[52px] pt-3 text-sm leading-relaxed text-foreground/60">
                    {experience.description}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default Exp;
