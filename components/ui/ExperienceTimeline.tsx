"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

/* -------------------------------------------------------------------------- */
/* Data                                                                       */
/* -------------------------------------------------------------------------- */

export type Experience = {
  role: string;
  company?: string;
  duration: string; // e.g. "Jun 2026 – Oct 2026" or "Jan 2025 – Present"
};

export const experiences: Experience[] = [
  {
    role: "Web Lead",
    company: "Compassion Crew",
    duration: "Jun 2026 – Sep 2026",
  },
  {
    role: "Full Stack Dev",
    company: "SheBuilds Bangalore",
    duration: "Feb 2026 – Sep 2026",
  },
  {
    role: "App Developer",
    company: "Vayu Aarambh",
    duration: "Jan 2026 – May 2026",
  },
  {
    role: "Full Stack Dev",
    company: "Nuericorn Syndicate",
    duration: "Sept 2025 – Jan 2026",
  },
];

/* -------------------------------------------------------------------------- */
/* Date helpers (everything is a "month index" = year * 12 + month)           */
/* -------------------------------------------------------------------------- */

const MONTHS: Record<string, number> = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
};

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function parseMonthYear(raw: string, fallbackYear: number) {
  const match = raw.trim().match(/([A-Za-z]+)\.?\s+(\d{4})/);

  if (!match) {
    const yearOnly = raw.match(/\d{4}/);
    return (yearOnly ? Number(yearOnly[0]) : fallbackYear) * 12;
  }

  const month = MONTHS[match[1].toLowerCase().slice(0, 3)] ?? 0;
  return Number(match[2]) * 12 + month;
}

function parseDuration(duration: string, nowIndex: number) {
  const [startRaw, endRaw = "Present"] = duration
    .split(/[–—-]/)
    .map((part) => part.trim());

  const isPresent = /present|now/i.test(endRaw);
  const fallbackYear = Math.floor(nowIndex / 12);

  const start = parseMonthYear(startRaw, fallbackYear);
  const end = isPresent ? nowIndex : parseMonthYear(endRaw, fallbackYear);

  // `end` is inclusive, so the bar runs to the *end* of that month.
  return {
    isPresent,
    startIndex: Math.min(start, end),
    endIndex: Math.max(start, end) + 1,
  };
}

function formatMonths(count: number) {
  const years = Math.floor(count / 12);
  const months = count % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (months) parts.push(`${months} mo`);
  return parts.join(" ") || "1 mo";
}

/* -------------------------------------------------------------------------- */
/* Layout constants                                                           */
/* -------------------------------------------------------------------------- */

const YEAR_ROW = 26; // height of the row holding the year numbers
const MONTH_ROW = 24; // height of the row holding month names
const HEADER_HEIGHT = YEAR_ROW + MONTH_ROW;

const TOP_PADDING = 16;
const BOTTOM_PADDING = 36;

const ROW_HEIGHT = 64;
const BAR_HEIGHT = 52;

const NORMAL_YEAR_WIDTH = 120; // years with no experience
const FOCUS_YEAR_WIDTH = 440; // years that contain experience

const BAR_INSET = 16; // text padding inside a bar
const ACCENT_WIDTH = 3;
const LABEL_GAP = 12; // gap between a bar and its outside label
const END_GUTTER = 32; // breathing room after the last label

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */

export function ExperienceTimeline({
  experiences,
  startYear,
  endYear,
}: {
  experiences: Experience[];
  startYear?: number;
  endYear?: number; // exclusive, like a normal range
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const measureRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const drag = useRef({ active: false, startX: 0, startScrollLeft: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [hover, setHover] = useState<number | null>(null); // month index

  const [textWidths, setTextWidths] = useState<Record<string, number>>({});

  /*
   * Server render uses a fixed date; the real date is resolved after hydration
   * so "Present" can't cause a server/client HTML mismatch.
   */
  const [nowIndex, setNowIndex] = useState(
    () => (endYear ?? startYear ?? 2000) * 12,
  );

  useEffect(() => {
    const now = new Date();
    setNowIndex(now.getFullYear() * 12 + now.getMonth());
  }, []);

  /* ----------------------------- Parse + sort ----------------------------- */

  const parsed = useMemo(
    () =>
      experiences
        .map((experience, i) => ({
          ...experience,
          id: `${experience.role}-${experience.company ?? ""}-${i}`,
          ...parseDuration(experience.duration, nowIndex),
        }))
        .sort((a, b) => b.startIndex - a.startIndex),
    [experiences, nowIndex],
  );

  /* ------------------------------ Year range ------------------------------ */

  const hasCustomRange =
    Number.isFinite(startYear) &&
    Number.isFinite(endYear) &&
    (endYear as number) > (startYear as number);

  const { minYear, maxYear, focusStart, focusEnd } = useMemo(() => {
    if (hasCustomRange) {
      return {
        minYear: startYear as number,
        maxYear: endYear as number,
        focusStart: startYear as number,
        focusEnd: endYear as number,
      };
    }

    if (!parsed.length) {
      const y = Math.floor(nowIndex / 12);
      return { minYear: y - 1, maxYear: y + 2, focusStart: y, focusEnd: y + 1 };
    }

    const first = Math.floor(Math.min(...parsed.map((p) => p.startIndex)) / 12);
    const last = Math.floor(
      (Math.max(...parsed.map((p) => p.endIndex)) - 1) / 12,
    );

    return {
      minYear: first - 1,
      maxYear: last + 2,
      focusStart: first,
      focusEnd: last + 1,
    };
  }, [endYear, hasCustomRange, nowIndex, parsed, startYear]);

  const years = useMemo(
    () => Array.from({ length: maxYear - minYear }, (_, i) => minYear + i),
    [minYear, maxYear],
  );

  const widthForYear = useCallback(
    (year: number) =>
      year >= focusStart && year < focusEnd
        ? FOCUS_YEAR_WIDTH
        : NORMAL_YEAR_WIDTH,
    [focusStart, focusEnd],
  );

  const yearStarts = useMemo(() => {
    const map = new Map<number, number>();
    let x = 0;
    for (const year of years) {
      map.set(year, x);
      x += widthForYear(year);
    }
    return { map, total: x };
  }, [years, widthForYear]);

  /** x position (px) of the start of a month index */
  const xForMonth = useCallback(
    (index: number) => {
      const year = Math.floor(index / 12);
      const month = index - year * 12;
      const base =
        yearStarts.map.get(year) ??
        (year < minYear ? 0 : yearStarts.total);
      return base + (month / 12) * widthForYear(year);
    },
    [minYear, widthForYear, yearStarts],
  );

  /* ------------------------ Measure label text widths ---------------------- */

  const measure = useCallback(() => {
    const next: Record<string, number> = {};
    for (const [id, el] of Object.entries(measureRefs.current)) {
      if (el) next[id] = Math.ceil(el.getBoundingClientRect().width);
    }

    setTextWidths((prev) => {
      const keys = Object.keys(next);
      const same =
        keys.length === Object.keys(prev).length &&
        keys.every((k) => prev[k] === next[k]);
      return same ? prev : next;
    });
  }, []);

  useIsoLayoutEffect(() => {
    measure();
  }, [measure, parsed]);

  useEffect(() => {
    // Fonts can load after first paint and change text widths.
    document.fonts?.ready.then(measure);
  }, [measure]);

  /* --------------------------- Rows: inside / outside ---------------------- */

  const rows = useMemo(() => {
    return parsed.map((experience, index) => {
      const left = xForMonth(experience.startIndex);
      const barWidth = Math.max(xForMonth(experience.endIndex) - left, 8);

      const textWidth = textWidths[experience.id] ?? 0;
      const fitsInside =
        textWidth > 0 &&
        barWidth >= textWidth + BAR_INSET * 2 + ACCENT_WIDTH;

      const right = fitsInside
        ? left + barWidth
        : left + barWidth + LABEL_GAP + textWidth;

      return {
        experience,
        left,
        barWidth,
        fitsInside,
        right,
        top: HEADER_HEIGHT + TOP_PADDING + index * ROW_HEIGHT,
        months: experience.endIndex - experience.startIndex,
      };
    });
  }, [parsed, textWidths, xForMonth]);

  const totalWidth = Math.max(
    yearStarts.total,
    ...rows.map((row) => row.right + END_GUTTER),
  );

  const totalHeight =
    HEADER_HEIGHT + TOP_PADDING + parsed.length * ROW_HEIGHT + BOTTOM_PADDING;

  /* ----------------------------- Initial scroll ---------------------------- */

  useIsoLayoutEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const center =
      (xForMonth(focusStart * 12) + xForMonth(focusEnd * 12)) / 2;

    container.scrollLeft = Math.max(0, center - container.clientWidth / 2);
    // Only re-center when the layout itself changes, not on every hover.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusStart, focusEnd, minYear, maxYear]);

  /* ------------------------------ Pointer logic ---------------------------- */

  const monthFromPointer = (clientX: number) => {
    const container = scrollRef.current;
    if (!container) return null;

    const x = clientX - container.getBoundingClientRect().left + container.scrollLeft;

    for (const year of years) {
      const start = yearStarts.map.get(year) ?? 0;
      const width = widthForYear(year);

      if (x >= start && x < start + width) {
        const month = Math.min(11, Math.floor(((x - start) / width) * 12));
        return year * 12 + month;
      }
    }
    return null;
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    // Touch and pen already scroll natively; only mouse needs drag-to-pan.
    if (e.pointerType !== "mouse" || e.button !== 0 || !scrollRef.current) {
      return;
    }

    drag.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: scrollRef.current.scrollLeft,
    };

    setIsDragging(true);
    setHover(null);
    scrollRef.current.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (drag.current.active && scrollRef.current) {
      scrollRef.current.scrollLeft =
        drag.current.startScrollLeft - (e.clientX - drag.current.startX);
      return;
    }

    if (e.pointerType === "mouse") setHover(monthFromPointer(e.clientX));
  };

  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current.active || !scrollRef.current) return;

    drag.current.active = false;
    setIsDragging(false);

    if (scrollRef.current.hasPointerCapture(e.pointerId)) {
      scrollRef.current.releasePointerCapture(e.pointerId);
    }
  };

  /* --------------------------------- Render -------------------------------- */

  const nowVisible = nowIndex >= minYear * 12 && nowIndex < maxYear * 12;

  const hoverYear = hover !== null ? Math.floor(hover / 12) : null;
  const hoverMonth = hover !== null ? hover - (hoverYear as number) * 12 : null;

  return (
    <div className="relative">
      <div
        ref={scrollRef}
        role="region"
        aria-label="Experience timeline"
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={() => !drag.current.active && setHover(null)}
        className={`focus-visible:ring-foreground/30 w-full overflow-x-auto overflow-y-hidden rounded-xl select-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:outline-none [&::-webkit-scrollbar]:hidden ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <div
          className="relative"
          style={{ width: totalWidth, height: totalHeight }}
        >
          {/* ------------------------------ Grid ------------------------------ */}
          {years.map((year) => {
            const x = yearStarts.map.get(year) ?? 0;
            const width = widthForYear(year);
            const isFocus = width === FOCUS_YEAR_WIDTH;
            const isNowYear = Math.floor(nowIndex / 12) === year;

            return (
              <div
                key={year}
                className="absolute inset-y-0"
                style={{ left: x, width }}
              >
                {/* Year divider, runs the full height */}
                <div className="bg-foreground/15 absolute inset-y-0 left-0 w-px" />

                {/* Year number */}
                <div
                  className={`absolute left-3 flex items-center text-sm font-semibold tabular-nums ${
                    isNowYear ? "text-foreground" : "text-foreground/60"
                  }`}
                  style={{ top: 0, height: YEAR_ROW }}
                >
                  {year}
                </div>

                {/* Month ticks + names */}
                <div
                  className="absolute inset-x-0 flex"
                  style={{ top: YEAR_ROW, height: MONTH_ROW }}
                >
                  {MONTH_NAMES.map((name, month) => {
                    const isHovered =
                      hoverYear === year && hoverMonth === month;

                    return (
                      <div
                        key={name}
                        className={`flex flex-1 items-center justify-center text-[11px] leading-none ${
                          isHovered
                            ? "text-foreground font-medium"
                            : "text-foreground/40"
                        }`}
                      >
                        {isFocus ? name : ""}
                      </div>
                    );
                  })}
                </div>

                {/* Faint month lines, only where there's room for them */}
                {isFocus &&
                  Array.from({ length: 11 }).map((_, i) => (
                    <div
                      key={i}
                      className="bg-foreground/[0.06] absolute w-px"
                      style={{
                        left: ((i + 1) / 12) * width,
                        top: YEAR_ROW,
                        bottom: 0,
                      }}
                    />
                  ))}
              </div>
            );
          })}

          {/* Header baseline */}
          <div
            className="bg-foreground/15 absolute inset-x-0 h-px"
            style={{ top: HEADER_HEIGHT }}
          />

          {/* ------------------------- Hovered month ------------------------- */}
          {hover !== null && (
            <div
              className="bg-foreground/[0.05] pointer-events-none absolute"
              style={{
                left: xForMonth(hover),
                width: xForMonth(hover + 1) - xForMonth(hover),
                top: YEAR_ROW,
                bottom: 0,
              }}
            >
              {/* Make the month readable even in compressed years */}
              <div className="bg-foreground text-background absolute -top-0.5 left-1/2 z-30 -translate-x-1/2 rounded-md px-2 py-1 text-[11px] font-medium whitespace-nowrap shadow-sm">
                {MONTH_NAMES[hoverMonth as number]} {hoverYear}
              </div>
            </div>
          )}

          {/* ------------------------------ Now ------------------------------ */}
          {nowVisible && (
            <div
              className="pointer-events-none absolute z-20 w-px bg-sky-500"
              style={{
                left: xForMonth(nowIndex) + (widthForYear(Math.floor(nowIndex / 12)) / 24),
                top: HEADER_HEIGHT,
                bottom: 0,
              }}
            >
              <span className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-sky-500 px-2 py-0.5 text-[11px] leading-4 font-medium text-white">
                Now
              </span>
            </div>
          )}

          {/* ---------------------- Hidden text measurers --------------------- */}
          <div
            aria-hidden
            className="pointer-events-none invisible absolute top-0 left-0"
          >
            {parsed.map((experience) => (
              <div
                key={experience.id}
                ref={(el) => {
                  measureRefs.current[experience.id] = el;
                }}
                className="absolute flex w-max flex-col whitespace-nowrap"
              >
                <span className="text-sm leading-5 font-medium">
                  {experience.role}
                </span>
                {experience.company && (
                  <span className="text-xs leading-5">{experience.company}</span>
                )}
              </div>
            ))}
          </div>

          {/* ------------------------------ Bars ------------------------------ */}
          {rows.map(
            ({ experience, left, barWidth, fitsInside, top, months }) => {
              const label = (
                <>
                  <span className="text-foreground block truncate text-sm leading-5 font-medium">
                    {experience.role}
                  </span>
                  {experience.company && (
                    <span className="text-foreground/50 block truncate text-xs leading-5">
                      {experience.company}
                    </span>
                  )}
                </>
              );

              return (
                <div key={experience.id}>
                  <div
                    title={`${experience.role}${
                      experience.company ? `, ${experience.company}` : ""
                    } (${experience.duration}, ${formatMonths(months)})`}
                    className={`absolute z-10 overflow-hidden rounded-lg border transition-colors ${
                      experience.isPresent
                        ? "border-sky-500/30 bg-sky-500/10 hover:bg-sky-500/15"
                        : "border-foreground/10 bg-foreground/[0.04] hover:bg-foreground/[0.07]"
                    }`}
                    style={{
                      left,
                      width: barWidth,
                      top: top + (ROW_HEIGHT - BAR_HEIGHT) / 2,
                      height: BAR_HEIGHT,
                    }}
                  >
                    {/* Accent edge */}
                    <div
                      className={`absolute inset-y-0 left-0 ${
                        experience.isPresent ? "bg-sky-500" : "bg-foreground/30"
                      }`}
                      style={{ width: ACCENT_WIDTH }}
                    />

                    {fitsInside && (
                      <div
                        className="flex h-full flex-col justify-center"
                        style={{ paddingInline: BAR_INSET + ACCENT_WIDTH }}
                      >
                        {label}
                      </div>
                    )}
                  </div>

                  {!fitsInside && (
                    <div
                      className="pointer-events-none absolute z-10 flex flex-col justify-center"
                      style={{
                        left: left + barWidth + LABEL_GAP,
                        top: top + (ROW_HEIGHT - BAR_HEIGHT) / 2,
                        height: BAR_HEIGHT,
                      }}
                    >
                      <span className="text-foreground text-sm leading-5 font-medium whitespace-nowrap">
                        {experience.role}
                      </span>
                      {experience.company && (
                        <span className="text-foreground/50 text-xs leading-5 whitespace-nowrap">
                          {experience.company}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            },
          )}
        </div>
      </div>

      {/* Edge fades hint that the timeline scrolls */}
      <div className="from-background pointer-events-none absolute inset-y-0 left-0 z-30 w-10 rounded-l-xl bg-linear-to-r to-transparent" />
      <div className="from-background pointer-events-none absolute inset-y-0 right-0 z-30 w-10 rounded-r-xl bg-linear-to-l to-transparent" />
    </div>
  );
}