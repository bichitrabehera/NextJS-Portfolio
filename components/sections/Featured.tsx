"use client";
import { projects } from "@/data/projects";
import Heading from "@/components/ui/Heading";
import { skillMap } from "@/data/skills";

export default function ProjectsPage() {
  const allProjects = Object.values(projects);

  return (
    <main className="mx-auto py-16">
      <div className="mb-12">
        <Heading heading="Projects" />
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <p className="text-foreground/70 max-w-xl leading-relaxed">
            A collection of things I've built, experimented with, and
            contributed to across web development, AI, and open source.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-1">
        {allProjects.map((project, index) => (
          <article
            key={project.slug ?? project.name}
            className="group border-foreground/20 rounded border border-dashed p-4 transition-colors"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <h2 className="text-base font-medium">{project.name}</h2>
              </div>

              <div className="flex items-center gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} GitHub`}
                    className="text-foreground/70 hover:text-foreground text-xs underline underline-offset-4 transition-colors"
                  >
                    Github
                  </a>
                )}

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.name}`}
                    className="text-foreground/70 hover:text-foreground text-xs underline underline-offset-4 transition-colors"
                  >
                    Live
                  </a>
                )}
              </div>
            </div>

            <p className="text-foreground/70 text-sm mt-2 line-clamp-4 leading-relaxed">
              {project.description}
            </p>
            <div className="mt-4">
              <TechStack techStack={project.techStack} />
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

function TechStack({ techStack }: { techStack: string[] }) {
  return (
    <div className="text-foreground inline-flex flex-wrap items-center gap-2">
      {techStack.map((tech) => {
        const IconComponent = skillMap[tech];

        return (
          <div
            key={tech}
            title={tech}
            className="text-foreground/50 flex items-center justify-center text-xs"
          >
            {IconComponent && (
              <IconComponent className="text-foreground/50 mr-1 h-3 w-3" />
            )}
          </div>
        );
      })}
    </div>
  );
}
