"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import Heading from "@/components/ui/Heading";

export default function ProjectsPage() {
  const [showAll, setShowAll] = useState(false);

  // Featured projects first, otherwise keep the original order.
  const allProjects = Object.values(projects).sort(
    (a, b) => Number(!!b.featured) - Number(!!a.featured),
  );
  const visibleProjects = showAll ? allProjects : allProjects.slice(0, 3);

  return (
    <main className="mx-auto pt-12">
      <Heading heading="Projects" />
      <ul className="flex flex-col">
        {visibleProjects.map((project) => (
          <li key={project.slug ?? project.name}>
            <a
              href={project.link || project.github || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center lowercase gap-4 rounded-lg py-3 transition-colors"
            >
              {/* Icon */}
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-foreground/[0.07] text-foreground/60">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="size-5"
                >
                  <path d="M5 7h14M5 12h14M5 17h14" />
                </svg>
              </div>

              {/* Details */}
              <div className="min-w-0 flex-1">
                <p className="text font-medium text-foreground">
                  {project.name}
                </p>
                <p className="truncate text-sm text-foreground/50">
                  {project.description}
                </p>
              </div>

              {/* External link */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4 shrink-0 text-foreground/40 transition-colors group-hover:text-foreground"
              >
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>

            </a>
          </li>
        ))}
      </ul>

      {allProjects.length > 3 && (
        <button
          type="button"
          onClick={() => setShowAll((current) => !current)}
          className="mt-6 text-sm font-medium text-foreground/60 transition-colors hover:text-foreground"
        >
          {showAll ? "show less" : "show more"}
        </button>
      )}
    </main>
  );
}

function TechStack({ techStack }: { techStack: string[] }) {
  if (!techStack?.length) return null;

  return (
    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
      {techStack.map((tech) => (
        <li
          key={tech}
          className="bg-foreground/[0.06] text-foreground/60 rounded-md px-2 py-0.5 text-xs"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}
