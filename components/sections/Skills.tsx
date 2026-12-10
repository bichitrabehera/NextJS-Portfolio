import { skillStacks } from "@/data/skills";
import type { ElementType } from "react";
import Heading from "../ui/Heading";

function Skills() {
  return (
    <section id="skills" className="py-8">
      <Heading heading="Skills" />

      <div className="mt-6">
        {skillStacks.map((stack) => (
          <div
            key={stack.category}
            className="border-foreground/10 grid gap-3 py-5 sm:grid-cols-[10rem_1fr] sm:gap-8"
          >
            {/* Category */}
            <div className="flex items-baseline gap-2 sm:block">
              <h3 className="text-foreground text-sm font-medium">
                {stack.category}
              </h3>
            </div>

            {/* Skills */}
            <ul className="flex flex-wrap gap-2">
              {stack.skills.map((skill) => {
                const Icon = skill.icon as ElementType<{
                  size?: number;
                }> | null;

                return (
                  <li
                    key={skill.name}
                    className="group border-foreground/10 bg-foreground/[0.04] hover:border-foreground/25 hover:bg-foreground/[0.07] flex h-9 items-center gap-2 rounded-lg border px-3 text-sm transition-colors"
                  >
                    {Icon ? (
                      <span className="text-foreground/50 group-hover:text-foreground transition-colors">
                        <Icon size={16} />
                      </span>
                    ) : null}

                    <span className="text-foreground/70 group-hover:text-foreground transition-colors">
                      {skill.name}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
