
import { skillStacks } from "@/data/skills";
import type { ElementType } from "react";
import Heading from "../ui/Heading";

function Skills() {
  return (
    <section id="skills" className="pt-12">
      <Heading heading="Skills" />

      <div className="flex flex-col">
        {skillStacks.map((stack) => (
          <div
            key={stack.category}
            className="grid gap-3 py-4 sm:gap-8"
          >
            <h3 className="text-sm font-medium text-foreground">
              {stack.category}
            </h3>

            <ul className="flex flex-wrap gap-x-5 gap-y-3">
              {stack.skills.map((skill) => {
                const Icon = skill.icon as ElementType<{
                  size?: number;
                }> | null;

                return (
                  <li
                    key={skill.name}
                    className="flex items-center gap-2 p-1 text-sm text-foreground/60 transition-colors hover:text-foreground"
                  >
                    {Icon && <Icon size={15} />}
                    {skill.name}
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
