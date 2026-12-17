import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import {
  Calendar,
  DatePicker,
  type DateRange,
} from "@/components/ui/date-picker";
import { Field } from "@/components/ui/field";

function SingleAndRangeDemo() {
  const [singleDate, setSingleDate] = React.useState<Date | undefined>(
    () => new Date(),
  );
  const [range, setRange] = React.useState<DateRange | undefined>(() => {
    const today = new Date();
    const from = new Date(
      today.getFullYear(),
      today.getMonth(),
      Math.max(1, today.getDate() - 5),
    );
    return { from, to: today };
  });

  return (
    <div className="flex flex-wrap items-start justify-center gap-5">
      <Field label="Publish date">
        <DatePicker
          mode="single"
          selected={singleDate}
          onChange={setSingleDate}
          captionLayout="dropdown"
          showClear
        />
      </Field>
      <Field label="Reporting window">
        <DatePicker
          mode="range"
          selected={range}
          onChange={setRange}
          showClear
        />
      </Field>
    </div>
  );
}

function InlineCalendarDemo() {
  const [date, setDate] = React.useState<Date | undefined>(() => new Date());
  const todayStart = React.useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  return (
    <Calendar
      mode="single"
      selected={date}
      onChange={setDate}
      disabled={{ before: todayStart }}
      footer="Past dates are disabled. Use arrow keys to move across days."
    />
  );
}

function WeekendDisabledRangeDemo() {
  const [range, setRange] = React.useState<DateRange | undefined>(undefined);

  return (
    <div className="flex flex-col items-center gap-3">
      <DatePicker
        mode="range"
        selected={range}
        onChange={setRange}
        placeholder="Pick weekday range…"
        weekStartsOn={1}
        showClear
        disabledDates={(d) => d.getDay() === 0 || d.getDay() === 6}
        footer="Weekends are unavailable."
      />
      <p className="text-xs text-muted-foreground">
        {range?.from && range?.to
          ? `Selected ${range.from.toLocaleDateString()} – ${range.to.toLocaleDateString()}`
          : "Choose a start and end weekday."}
      </p>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "date-picker",
  usage: `import * as React from "react";
import { DatePicker } from "@/components/ui/date-picker";

export function Example() {
  const [date, setDate] = React.useState<Date | undefined>(() => new Date());

  return <DatePicker mode="single" selected={date} onChange={setDate} showClear />;
}`,
  hero: {
    description:
      "Single-date and multi-month range pickers composing Button, Popover, and a dependency-free Calendar grid.",
    code: `function SingleAndRangeDemo() {
  const [singleDate, setSingleDate] = React.useState<Date | undefined>(() => new Date());
  const [range, setRange] = React.useState<DateRange | undefined>(() => {
    const today = new Date();
    const from = new Date(today.getFullYear(), today.getMonth(), Math.max(1, today.getDate() - 5));
    return { from, to: today };
  });

  return (
    <div className="flex flex-wrap items-start gap-5">
      <Field label="Publish date">
        <DatePicker
          mode="single"
          selected={singleDate}
          onChange={setSingleDate}
          captionLayout="dropdown"
          showClear
        />
      </Field>
      <Field label="Reporting window">
        <DatePicker mode="range" selected={range} onChange={setRange} showClear />
      </Field>
    </div>
  );
}`,
    render: () => <SingleAndRangeDemo />,
  },
  examples: [
    {
      id: "inline-calendar",
      title: "Inline Calendar with Disabled Dates",
      description:
        "Use Calendar standalone when the date grid should remain visible in the page layout.",
      code: `function InlineCalendarDemo() {
  const [date, setDate] = React.useState<Date | undefined>(() => new Date());
  const todayStart = React.useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  return (
    <Calendar
      mode="single"
      selected={date}
      onChange={setDate}
      disabled={{ before: todayStart }}
      footer="Past dates are disabled. Use arrow keys to move across days."
    />
  );
}`,
      render: () => <InlineCalendarDemo />,
    },
    {
      id: "custom-matchers",
      title: "Monday Start & Custom Disabled Matcher",
      description:
        "Pass weekStartsOn={1} and a predicate function in disabledDates to block weekends or holidays.",
      code: `function WeekendDisabledRangeDemo() {
  const [range, setRange] = React.useState<DateRange | undefined>(undefined);

  return (
    <DatePicker
      mode="range"
      selected={range}
      onChange={setRange}
      placeholder="Pick weekday range…"
      weekStartsOn={1}
      showClear
      disabledDates={(d) => d.getDay() === 0 || d.getDay() === 6}
      footer="Weekends are unavailable."
    />
  );
}`,
      render: () => <WeekendDisabledRangeDemo />,
    },
    {
      id: "disabled-picker",
      title: "Disabled Picker",
      description:
        "Pass disabled to lock the trigger button and hide the inline clear action.",
      code: `<DatePicker
  mode="single"
  selected={new Date(2026, 0, 15)}
  disabled
  showClear
/>`,
      render: () => (
        <DatePicker
          mode="single"
          selected={new Date(2026, 0, 15)}
          disabled
          showClear
        />
      ),
    },
  ],
  exports: ["Calendar", "DatePicker"],
  api: [
    {
      name: "DatePicker",
      description:
        "Popover date selector supporting single-date (mode=\"single\") and range (mode=\"range\") modes.",
      props: [
        {
          name: "mode",
          type: '"single" | "range"',
          default: '"single"',
          description: "Selects a single Date or a { from, to } DateRange.",
        },
        {
          name: "selected",
          type: "Date | DateRange | undefined",
          description: "Currently selected date or range matching the active mode.",
        },
        {
          name: "onChange",
          type: "(value: Date | DateRange | undefined) => void",
          description: "Callback invoked when the user picks or clears a date.",
        },
        {
          name: "placeholder",
          type: "string",
          default: '"Pick a date" / "Pick a date range"',
          description: "Trigger label displayed when no value is selected.",
        },
        {
          name: "showClear",
          type: "boolean",
          default: "false",
          description: "Shows a square clear button beside the trigger when a date is set.",
        },
        {
          name: "closeOnSelect",
          type: "boolean",
          default: "true",
          description: "Automatically closes the popover once a single date or complete range is chosen.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables the trigger button.",
        },
        {
          name: "disabledDates",
          type: "DateMatcher | DateMatcher[]",
          description: "Dates, predicate functions, or { before, after } bounds that cannot be picked.",
        },
        {
          name: "numberOfMonths",
          type: "number",
          default: "1 (single) / 2 (range)",
          description: "Number of side-by-side months shown in the popover calendar.",
        },
        {
          name: "captionLayout",
          type: '"label" | "dropdown"',
          default: '"label"',
          description: "Displays either a static month/year title or month and year select dropdowns.",
        },
        {
          name: "locale",
          type: "string",
          default: '"en-US"',
          description: "BCP 47 locale tag used with Intl.DateTimeFormat for labels and weekdays.",
        },
        {
          name: "weekStartsOn",
          type: "0 | 1",
          default: "0",
          description: "First column of the calendar grid: 0 for Sunday, 1 for Monday.",
        },
        {
          name: "align",
          type: '"start" | "center" | "end"',
          default: '"start"',
          description: "Popover alignment relative to the trigger button.",
        },
      ],
    },
    {
      name: "Calendar",
      description: "Standalone inline calendar grid used inside DatePicker.",
      props: [
        {
          name: "mode",
          type: '"single" | "range"',
          default: '"single"',
          description: "Switches between single-day and date-range selection.",
        },
        {
          name: "month / defaultMonth",
          type: "Date",
          description: "Controlled or initial visible month.",
        },
        {
          name: "onMonthChange",
          type: "(month: Date) => void",
          description: "Called whenever the visible month changes via navigation buttons, dropdowns, or keyboard.",
        },
        {
          name: "disabled",
          type: "DateMatcher | DateMatcher[]",
          description: "Date matchers that disable specific calendar days.",
        },
        {
          name: "showOutsideDays",
          type: "boolean",
          default: "true (1 month) / false (multi)",
          description: "Shows muted days from the previous and next months.",
        },
        {
          name: "fixedWeeks",
          type: "boolean",
          default: "false",
          description: "Always renders 6 week rows to prevent vertical layout shifts while paging.",
        },
        {
          name: "startYear / endYear",
          type: "number",
          default: "±10 years from today",
          description: "Year bounds shown when captionLayout=\"dropdown\".",
        },
        {
          name: "footer",
          type: "React.ReactNode",
          description: "Optional footer note rendered below the calendar grid.",
        },
      ],
    },
  ],
  notes: [
    "Full keyboard navigation is built into Calendar: Arrow keys move by day or week, Home/End jump to the start or end of the week, and Page Up/Down step by month.",
    "Calendar and DatePicker use the browser's built-in Intl.DateTimeFormat API and require zero third-party date libraries.",
    "In range mode, hovering over days after picking a start date previews the highlighted span before confirming the end date.",
    "Clicking an already-selected single date clears the selection.",
  ],
};

export default doc;
