import { projects } from "@/data/projects";
import Heading from "@/components/ui/Heading";

export default function ProjectsPage() {
  // Featured projects first, otherwise keep the original order.
  const allProjects = Object.values(projects).sort(
    (a, b) => Number(!!b.featured) - Number(!!a.featured),
  );

  return (
    <main className="mx-auto py-16">
      <div className="mb-10">
        <Heading heading="Projects" />
        <p className="text-foreground/70 mt-4 max-w-xl leading-relaxed">
          A collection of things I’ve built, experimented with, and contributed
          to across web development, AI, and open source.
        </p>
      </div>

      <ul className="grid grid-cols-1 gap-4">
        {allProjects.map((project) => (
          <li key={project.slug ?? project.name}>
            <article
              className={`group relative flex h-full flex-col overflow-hidden rounded-lg border p-5 transition-colors ${
                project.featured
                  ? "border-sky-900 border-double border-4 bg-foreground/1"
                  : "border-foreground/10 bg-foreground/1"
              }`}
            >
              <header className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                <div className="flex items-center gap-2">
                  <h2 className="text-foreground text-base font-medium">
                    {project.name}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} on GitHub`}
                      className="border-foreground/15 text-foreground/70 hover:border-foreground/30 hover:text-foreground focus-visible:ring-foreground/30 rounded-md border px-2.5 py-1 text-xs transition-colors focus-visible:ring-2 focus-visible:outline-none"
                    >
                      GitHub
                    </a>
                  )}

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.name}`}
                      className="border-foreground/15 text-foreground/70 hover:border-foreground/30 hover:text-foreground focus-visible:ring-foreground/30 rounded-md border px-2.5 py-1 text-xs transition-colors focus-visible:ring-2 focus-visible:outline-none"
                    >
                      Live site
                    </a>
                  )}
                </div>
              </header>

              <p className="text-foreground/70 mt-3 line-clamp-4 max-w-prose text-sm leading-relaxed">
                {project.description}
              </p>

              <TechStack techStack={project.techStack} />
            </article>
          </li>
        ))}
      </ul>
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
