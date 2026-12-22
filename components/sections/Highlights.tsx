import { highlights } from "@/data/highlights";
import Heading from "../ui/Heading";

function Highlights() {
  const grouped = highlights.reduce<Record<string, typeof highlights>>(
    (acc, item) => {
      (acc[item.date] ??= []).push(item);
      return acc;
    },
    {},
  );

  // Newest year first
  const years = Object.keys(grouped).sort((a, b) => Number(b) - Number(a));
  const currentYear = String(new Date().getFullYear());

  return (
    <section id="highlights" className="py-8">
      <Heading heading="Highlights" />

      <div className="relative mt-6">
        <ol className="space-y-10">
          {years.map((year) => {
            const isCurrent = year === currentYear;

            return (
              <li key={year} className="relative">


                <h3
                  className={`text-sm font-semibold tabular-nums ${isCurrent ? "text-foreground" : "text-foreground/60"
                    }`}
                >
                  {year}
                </h3>

                <ul className="mt-3 space-y-3">
                  {grouped[year].map((highlight, index) => (
                    <li
                      key={`${year}-${index}`}
                      className="text-foreground/70 max-w-prose text-md leading-relaxed"
                      >
                      {" "}
                      {highlight.link ? (
                        <a
                          href={highlight.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="decoration-foreground/30 hover:text-foreground hover:decoration-foreground/70 focus-visible:ring-foreground/30 rounded-sm underline underline-offset-4 transition-colors focus-visible:ring-2 focus-visible:outline-none"
                        >
                          {highlight.description}
                        </a>
                      ) : (
                        highlight.description
                      )}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export default Highlights;