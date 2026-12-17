"use client";

import * as React from "react";
import {
  CalendarBlankIcon,
  CaretLeftIcon,
  CaretRightIcon,
  XIcon,
} from "@phosphor-icons/react";

import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export interface DateRange {
  from?: Date;
  to?: Date;
}

export type DateMatcher =
  | Date
  | ((date: Date) => boolean)
  | { before?: Date; after?: Date };

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isBeforeDay(a: Date, b: Date): boolean {
  return startOfDay(a).getTime() < startOfDay(b).getTime();
}

function isAfterDay(a: Date, b: Date): boolean {
  return startOfDay(a).getTime() > startOfDay(b).getTime();
}

function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

function addMonths(date: Date, months: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + months, 1);
}

function dateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function matchesDate(date: Date, matcher: DateMatcher): boolean {
  if (matcher instanceof Date) {
    return isSameDay(date, matcher);
  }
  if (typeof matcher === "function") {
    return matcher(date);
  }
  if (matcher.before && isBeforeDay(date, matcher.before)) {
    return true;
  }
  if (matcher.after && isAfterDay(date, matcher.after)) {
    return true;
  }
  return false;
}

function isDateDisabled(
  date: Date,
  disabled?: DateMatcher | DateMatcher[],
): boolean {
  if (!disabled) return false;
  if (Array.isArray(disabled)) {
    return disabled.some((m) => matchesDate(date, m));
  }
  return matchesDate(date, disabled);
}

function getWeekdayLabels(locale: string, weekStartsOn: 0 | 1): string[] {
  const formatter = new Intl.DateTimeFormat(locale, { weekday: "short" });
  // 2024-01-07 is a Sunday
  const baseSunday = new Date(2024, 0, 7);
  return Array.from({ length: 7 }, (_, i) => {
    const day = addDays(baseSunday, (i + weekStartsOn) % 7);
    return formatter.format(day).slice(0, 2);
  });
}

function getMonthNames(locale: string): string[] {
  const formatter = new Intl.DateTimeFormat(locale, { month: "long" });
  return Array.from({ length: 12 }, (_, m) =>
    formatter.format(new Date(2024, m, 1)),
  );
}

interface CalendarDayCell {
  date: Date;
  outside: boolean;
}

function buildMonthGrid(
  year: number,
  month: number,
  weekStartsOn: 0 | 1,
  fixedWeeks: boolean,
): CalendarDayCell[][] {
  const firstOfMonth = new Date(year, month, 1);
  const firstDayOfWeek = firstOfMonth.getDay();
  const offset = (firstDayOfWeek - weekStartsOn + 7) % 7;
  const gridStart = new Date(year, month, 1 - offset);

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const totalCells = fixedWeeks
    ? 42
    : Math.ceil((offset + daysInMonth) / 7) * 7;

  const weeks: CalendarDayCell[][] = [];
  for (let i = 0; i < totalCells; i += 7) {
    const week: CalendarDayCell[] = [];
    for (let j = 0; j < 7; j++) {
      const date = addDays(gridStart, i + j);
      week.push({
        date,
        outside: date.getMonth() !== month,
      });
    }
    weeks.push(week);
  }
  return weeks;
}

interface CalendarBaseProps {
  /** Number of side-by-side months to render (default 1). */
  numberOfMonths?: number;
  /** Controlled visible month (first month when `numberOfMonths > 1`). */
  month?: Date;
  /** Initial visible month when uncontrolled. */
  defaultMonth?: Date;
  onMonthChange?: (month: Date) => void;
  /** Dates that cannot be selected. */
  disabled?: DateMatcher | DateMatcher[];
  /** Show days from adjacent months (defaults to true for 1 month, false for multi-month). */
  showOutsideDays?: boolean;
  /** Keep a consistent 6-week height across months. */
  fixedWeeks?: boolean;
  /** Caption navigation style: static label or month/year dropdowns. */
  captionLayout?: "label" | "dropdown";
  startYear?: number;
  endYear?: number;
  /** BCP 47 locale tag for formatting (default "en-US"). */
  locale?: string;
  /** First day of week: 0 = Sunday, 1 = Monday (default 0). */
  weekStartsOn?: 0 | 1;
  footer?: React.ReactNode;
  className?: string;
}

export interface CalendarSingleProps extends CalendarBaseProps {
  mode?: "single";
  selected?: Date;
  onChange?: (date: Date | undefined) => void;
}

export interface CalendarRangeProps extends CalendarBaseProps {
  mode: "range";
  selected?: DateRange;
  onChange?: (range: DateRange | undefined) => void;
}

export type CalendarProps = CalendarSingleProps | CalendarRangeProps;

/**
 * Pure-TypeScript, dependency-light calendar grid supporting `single` and
 * `range` selection, month/year navigation, disabled matchers, today highlight,
 * and keyboard arrow navigation.
 */
function Calendar(props: CalendarProps) {
  const {
    mode = "single",
    numberOfMonths = 1,
    month: controlledMonth,
    defaultMonth,
    onMonthChange,
    disabled,
    showOutsideDays,
    fixedWeeks = false,
    captionLayout = "label",
    startYear,
    endYear,
    locale = "en-US",
    weekStartsOn = 0,
    footer,
    className,
  } = props;

  const today = React.useMemo(() => startOfDay(new Date()), []);

  const initialMonth = React.useMemo(() => {
    if (controlledMonth) {
      return new Date(
        controlledMonth.getFullYear(),
        controlledMonth.getMonth(),
        1,
      );
    }
    if (defaultMonth) {
      return new Date(defaultMonth.getFullYear(), defaultMonth.getMonth(), 1);
    }
    if (props.mode !== "range" && props.selected) {
      return new Date(
        props.selected.getFullYear(),
        props.selected.getMonth(),
        1,
      );
    }
    if (props.mode === "range" && props.selected?.from) {
      return new Date(
        props.selected.from.getFullYear(),
        props.selected.from.getMonth(),
        1,
      );
    }
    return new Date(today.getFullYear(), today.getMonth(), 1);
  }, [controlledMonth, defaultMonth, props.mode, props.selected, today]);

  const [uncontrolledMonth, setUncontrolledMonth] =
    React.useState<Date>(initialMonth);
  const displayMonth = controlledMonth
    ? new Date(controlledMonth.getFullYear(), controlledMonth.getMonth(), 1)
    : uncontrolledMonth;

  const [hoveredDate, setHoveredDate] = React.useState<Date | null>(null);
  const rootRef = React.useRef<HTMLDivElement>(null);

  const setMonth = React.useCallback(
    (next: Date) => {
      const normalized = new Date(next.getFullYear(), next.getMonth(), 1);
      if (!controlledMonth) {
        setUncontrolledMonth(normalized);
      }
      onMonthChange?.(normalized);
    },
    [controlledMonth, onMonthChange],
  );

  const resolvedShowOutsideDays = showOutsideDays ?? numberOfMonths === 1;
  const weekdays = React.useMemo(
    () => getWeekdayLabels(locale, weekStartsOn),
    [locale, weekStartsOn],
  );
  const monthNames = React.useMemo(() => getMonthNames(locale), [locale]);
  const monthFormatter = React.useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        month: "long",
        year: "numeric",
      }),
    [locale],
  );
  const fullDateFormatter = React.useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
    [locale],
  );

  const minYear = startYear ?? today.getFullYear() - 10;
  const maxYear = endYear ?? today.getFullYear() + 10;
  const years = React.useMemo(
    () =>
      Array.from({ length: Math.max(1, maxYear - minYear + 1) }, (_, i) => minYear + i),
    [minYear, maxYear],
  );

  function handleDayClick(date: Date) {
    if (isDateDisabled(date, disabled)) return;
    if (props.mode === "range") {
      const current = props.selected;
      if (!current?.from || (current.from && current.to)) {
        props.onChange?.({ from: date, to: undefined });
      } else if (isBeforeDay(date, current.from)) {
        props.onChange?.({ from: date, to: current.from });
      } else if (isSameDay(date, current.from)) {
        props.onChange?.({ from: date, to: date });
      } else {
        props.onChange?.({ from: current.from, to: date });
      }
    } else {
      const current = props.selected;
      if (current && isSameDay(current, date)) {
        props.onChange?.(undefined);
      } else {
        props.onChange?.(date);
      }
    }
  }

  function focusDate(target: Date) {
    const key = dateKey(target);
    const btn = rootRef.current?.querySelector<HTMLButtonElement>(
      `button[data-date="${key}"]`,
    );
    if (btn) {
      btn.focus();
      return;
    }
    setMonth(new Date(target.getFullYear(), target.getMonth(), 1));
    requestAnimationFrame(() => {
      rootRef.current
        ?.querySelector<HTMLButtonElement>(`button[data-date="${key}"]`)
        ?.focus();
    });
  }

  function handleDayKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    date: Date,
  ) {
    let target: Date | null = null;
    switch (event.key) {
      case "ArrowLeft":
        target = addDays(date, -1);
        break;
      case "ArrowRight":
        target = addDays(date, 1);
        break;
      case "ArrowUp":
        target = addDays(date, -7);
        break;
      case "ArrowDown":
        target = addDays(date, 7);
        break;
      case "Home":
        target = addDays(date, -((date.getDay() - weekStartsOn + 7) % 7));
        break;
      case "End":
        target = addDays(date, 6 - ((date.getDay() - weekStartsOn + 7) % 7));
        break;
      case "PageUp":
        target = addMonths(date, -1);
        break;
      case "PageDown":
        target = addMonths(date, 1);
        break;
      default:
        return;
    }
    event.preventDefault();
    focusDate(target);
  }

  const months = React.useMemo(
    () =>
      Array.from({ length: Math.max(1, numberOfMonths) }, (_, i) =>
        addMonths(displayMonth, i),
      ),
    [displayMonth, numberOfMonths],
  );

  // Compute effective range preview when picking range end
  const rangeSelected = props.mode === "range" ? props.selected : undefined;
  let rangeStart: Date | undefined = rangeSelected?.from;
  let rangeEnd: Date | undefined = rangeSelected?.to;
  if (
    props.mode === "range" &&
    rangeStart &&
    !rangeEnd &&
    hoveredDate &&
    !isDateDisabled(hoveredDate, disabled)
  ) {
    if (isBeforeDay(hoveredDate, rangeStart)) {
      rangeEnd = rangeStart;
      rangeStart = hoveredDate;
    } else {
      rangeEnd = hoveredDate;
    }
  }

  return (
    <div
      ref={rootRef}
      data-slot="calendar"
      data-mode={mode}
      className={cn(
        "inline-flex flex-col gap-3 rounded-lg bg-card p-3 text-card-foreground ring-1 ring-border select-none",
        className,
      )}
      onMouseLeave={() => setHoveredDate(null)}
    >
      <div
        className={cn(
          "flex flex-col gap-4",
          numberOfMonths > 1 && "sm:flex-row sm:gap-5",
        )}
      >
        {months.map((monthDate, monthIdx) => {
          const year = monthDate.getFullYear();
          const monthNum = monthDate.getMonth();
          const weeks = buildMonthGrid(year, monthNum, weekStartsOn, fixedWeeks);
          const isFirst = monthIdx === 0;
          const isLast = monthIdx === months.length - 1;

          return (
            <div
              key={`${year}-${monthNum}`}
              data-slot="calendar-month"
              className="flex flex-col gap-2"
            >
              {/* Month caption + nav */}
              <div className="flex items-center justify-between gap-1">
                {isFirst ? (
                  <Button
                    variant="ghost"
                    size="xs"
                    shape="square"
                    aria-label="Previous month"
                    onClick={() => setMonth(addMonths(displayMonth, -1))}
                  >
                    <CaretLeftIcon aria-hidden />
                  </Button>
                ) : (
                  <span className="size-6" aria-hidden />
                )}

                {captionLayout === "dropdown" && isFirst ? (
                  <div className="flex items-center gap-1">
                    <select
                      aria-label="Month"
                      value={monthNum}
                      onChange={(e) =>
                        setMonth(new Date(year, Number(e.target.value), 1))
                      }
                      className="h-6 rounded-sm bg-secondary px-1.5 text-xs font-medium text-foreground ring-1 ring-input outline-none focus-visible:ring-[1.5px] focus-visible:ring-ring/50"
                    >
                      {monthNames.map((name, idx) => (
                        <option key={name} value={idx}>
                          {name}
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label="Year"
                      value={year}
                      onChange={(e) =>
                        setMonth(new Date(Number(e.target.value), monthNum, 1))
                      }
                      className="h-6 rounded-sm bg-secondary px-1.5 text-xs font-medium text-foreground ring-1 ring-input outline-none focus-visible:ring-[1.5px] focus-visible:ring-ring/50"
                    >
                      {years.map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div
                    aria-live="polite"
                    className="text-xs font-semibold text-foreground"
                  >
                    {monthFormatter.format(monthDate)}
                  </div>
                )}

                {isLast ? (
                  <Button
                    variant="ghost"
                    size="xs"
                    shape="square"
                    aria-label="Next month"
                    onClick={() => setMonth(addMonths(displayMonth, 1))}
                  >
                    <CaretRightIcon aria-hidden />
                  </Button>
                ) : (
                  <span className="size-6" aria-hidden />
                )}
              </div>

              {/* Calendar grid */}
              <table
                role="grid"
                aria-label={monthFormatter.format(monthDate)}
                className="w-full border-collapse"
              >
                <thead>
                  <tr className="grid grid-cols-7">
                    {weekdays.map((day, idx) => (
                      <th
                        key={`${day}-${idx}`}
                        scope="col"
                        className="flex h-7 w-8 items-center justify-center text-[11px] font-medium text-muted-foreground"
                      >
                        {day}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="grid gap-0.5">
                  {weeks.map((week, wIdx) => (
                    <tr key={wIdx} className="grid grid-cols-7">
                      {week.map(({ date, outside }) => {
                        if (outside && !resolvedShowOutsideDays) {
                          return (
                            <td
                              key={dateKey(date)}
                              className="h-8 w-8 p-0"
                              aria-hidden
                            />
                          );
                        }

                        const isDisabled = isDateDisabled(date, disabled);
                        const isToday = isSameDay(date, today);

                        const isSingleSelected =
                          props.mode !== "range" &&
                          Boolean(props.selected && isSameDay(date, props.selected));

                        const isRangeStart = Boolean(
                          props.mode === "range" &&
                            rangeStart &&
                            isSameDay(date, rangeStart),
                        );
                        const isRangeEnd = Boolean(
                          props.mode === "range" &&
                            rangeEnd &&
                            isSameDay(date, rangeEnd),
                        );
                        const isInRange = Boolean(
                          props.mode === "range" &&
                            rangeStart &&
                            rangeEnd &&
                            isAfterDay(date, rangeStart) &&
                            isBeforeDay(date, rangeEnd),
                        );

                        const isSelected =
                          isSingleSelected || isRangeStart || isRangeEnd;

                        return (
                          <td key={dateKey(date)} className="h-8 w-8 p-0">
                            <button
                              type="button"
                              data-slot="calendar-day"
                              data-date={dateKey(date)}
                              data-selected={isSelected || undefined}
                              data-today={isToday || undefined}
                              data-outside={outside || undefined}
                              data-in-range={isInRange || undefined}
                              disabled={isDisabled}
                              aria-label={fullDateFormatter.format(date)}
                              aria-pressed={isSelected}
                              onClick={() => handleDayClick(date)}
                              onMouseEnter={() => {
                                if (props.mode === "range") {
                                  setHoveredDate(date);
                                }
                              }}
                              onKeyDown={(e) => handleDayKeyDown(e, date)}
                              className={cn(
                                "inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-xs font-normal tabular-nums transition-colors outline-none focus-visible:z-10 focus-visible:ring-[1.5px] focus-visible:ring-ring",
                                !isSelected &&
                                  !isInRange &&
                                  "text-foreground hover:bg-accent hover:text-accent-foreground",
                                outside &&
                                  !isSelected &&
                                  !isInRange &&
                                  "text-muted-foreground/60",
                                isToday &&
                                  !isSelected &&
                                  "font-semibold ring-1 ring-border bg-muted/60",
                                isInRange &&
                                  "rounded-none bg-accent text-accent-foreground",
                                isRangeStart &&
                                  rangeStart &&
                                  rangeEnd &&
                                  !isSameDay(rangeStart, rangeEnd) &&
                                  "rounded-r-none",
                                isRangeEnd &&
                                  rangeStart &&
                                  rangeEnd &&
                                  !isSameDay(rangeStart, rangeEnd) &&
                                  "rounded-l-none",
                                isSelected &&
                                  "bg-primary font-medium text-primary-foreground hover:bg-primary/90",
                                isDisabled &&
                                  "pointer-events-none opacity-40 line-through",
                              )}
                            >
                              {date.getDate()}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
      </div>

      {footer && (
        <div
          data-slot="calendar-footer"
          className="border-t border-border pt-2.5 text-xs text-muted-foreground"
        >
          {footer}
        </div>
      )}
    </div>
  );
}

interface DatePickerBaseProps {
  placeholder?: string;
  /** Allow clearing the selected date/range via an inline clear button. */
  showClear?: boolean;
  /** Close popover automatically once selection completes (default true). */
  closeOnSelect?: boolean;
  /** Disable the trigger button. */
  disabled?: boolean;
  /** Disabled calendar date matchers. */
  disabledDates?: DateMatcher | DateMatcher[];
  numberOfMonths?: number;
  captionLayout?: "label" | "dropdown";
  startYear?: number;
  endYear?: number;
  locale?: string;
  weekStartsOn?: 0 | 1;
  footer?: React.ReactNode;
  align?: React.ComponentProps<typeof PopoverContent>["align"];
  className?: string;
  calendarClassName?: string;
}

export interface DatePickerSingleProps extends DatePickerBaseProps {
  mode?: "single";
  selected?: Date;
  onChange?: (date: Date | undefined) => void;
}

export interface DatePickerRangeProps extends DatePickerBaseProps {
  mode: "range";
  selected?: DateRange;
  onChange?: (range: DateRange | undefined) => void;
}

export type DatePickerProps = DatePickerSingleProps | DatePickerRangeProps;

/**
 * Popover date picker composing Button + Popover + Calendar for single-date
 * and date-range selection.
 */
function DatePicker(props: DatePickerProps) {
  const {
    mode = "single",
    placeholder,
    showClear = false,
    closeOnSelect = true,
    disabled = false,
    disabledDates,
    numberOfMonths = mode === "range" ? 2 : 1,
    captionLayout = "label",
    startYear,
    endYear,
    locale = "en-US",
    weekStartsOn = 0,
    footer,
    align = "start",
    className,
    calendarClassName,
  } = props;

  const [open, setOpen] = React.useState(false);

  const formatter = React.useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    [locale],
  );

  let label: string | null = null;
  if (props.mode === "range") {
    if (props.selected?.from && props.selected?.to) {
      label = `${formatter.format(props.selected.from)} – ${formatter.format(props.selected.to)}`;
    } else if (props.selected?.from) {
      label = `${formatter.format(props.selected.from)} – …`;
    }
  } else if (props.selected) {
    label = formatter.format(props.selected);
  }

  const defaultPlaceholder =
    placeholder ?? (mode === "range" ? "Pick a date range" : "Pick a date");

  const hasValue = Boolean(label);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <div
        data-slot="date-picker"
        className={cn("inline-flex items-center gap-1", className)}
      >
        <PopoverTrigger
          render={
            <Button
              variant="secondary"
              disabled={disabled}
              className={cn(
                "w-full min-w-48 justify-start font-normal",
                !hasValue && "text-muted-foreground",
              )}
              icon={
                <CalendarBlankIcon
                  aria-hidden
                  className="text-muted-foreground"
                />
              }
            >
              <span className="truncate">{label ?? defaultPlaceholder}</span>
            </Button>
          }
        />
        {showClear && hasValue && !disabled && (
          <Button
            variant="ghost"
            size="sm"
            shape="square"
            aria-label="Clear date"
            onClick={() => {
              if (props.mode === "range") {
                props.onChange?.(undefined);
              } else {
                props.onChange?.(undefined);
              }
            }}
          >
            <XIcon aria-hidden />
          </Button>
        )}
      </div>

      <PopoverContent align={align} className="w-auto p-0">
        {props.mode === "range" ? (
          <Calendar
            mode="range"
            selected={props.selected}
            onChange={(next) => {
              props.onChange?.(next);
              if (closeOnSelect && next?.from && next?.to) {
                setOpen(false);
              }
            }}
            numberOfMonths={numberOfMonths}
            captionLayout={captionLayout}
            startYear={startYear}
            endYear={endYear}
            disabled={disabledDates}
            locale={locale}
            weekStartsOn={weekStartsOn}
            footer={footer}
            className={cn("ring-0", calendarClassName)}
          />
        ) : (
          <Calendar
            mode="single"
            selected={props.selected}
            onChange={(next) => {
              props.onChange?.(next);
              if (closeOnSelect && next) {
                setOpen(false);
              }
            }}
            numberOfMonths={numberOfMonths}
            captionLayout={captionLayout}
            startYear={startYear}
            endYear={endYear}
            disabled={disabledDates}
            locale={locale}
            weekStartsOn={weekStartsOn}
            footer={footer}
            className={cn("ring-0", calendarClassName)}
          />
        )}
      </PopoverContent>
    </Popover>
  );
}

export { Calendar, DatePicker };
