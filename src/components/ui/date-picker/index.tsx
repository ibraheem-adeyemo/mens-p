import { Popover } from "@mui/material";
import clsx from "clsx";
import dayjs, { Dayjs } from "dayjs";
import React, { useEffect, useMemo, useState } from "react";
import { CustomSelect } from "../select/custom-select";
import TextField from "@/components/forms/text-field";
import {
  ArrowLeft,
  ArrowRight,
  DateIcon,
  ToggleDropdown,
} from "@/assets/icons/dashboardIcons";

function YearGridPicker({
  selectedYear,
  onChange,
}: {
  selectedYear: number;
  onChange: (year: number) => void;
}) {
  const currentYear = new Date().getFullYear();
  const startYear = currentYear - 100;
  const endYear = currentYear + 100;
  const years = Array.from(
    { length: endYear - startYear + 1 },
    (_, i) => startYear + i
  );

  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 16; // 4x4 grid

  const paginatedYears = years.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  const totalPages = Math.ceil(years.length / itemsPerPage);

  return (
    <div className="bg-surface-primary cursor-pointer rounded-lg p-4 shadow-md">
      <div className="mb-4 grid max-h-64 grid-cols-4 gap-2 overflow-y-auto">
        {paginatedYears.map((year) => (
          <button
            key={year}
            onClick={() => onChange(year)}
            className={clsx(
              "cursor-pointer rounded-lg px-3 py-2 text-sm transition-all duration-200 ease-in-out",
              "dark:hover:bg-surface-primary hover:bg-blue-50 hover:text-zinc-800",
              "focus:ring-2 focus:ring-blue-500 focus:outline-none",
              year === selectedYear
                ? "bg-blue-100 font-semibold text-blue-800 dark:bg-zinc-700 dark:text-blue-300"
                : "text-text-primary dark:text-zinc-300"
            )}
          >
            {year}
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-zinc-200 pt-2 dark:border-zinc-700">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(0, prev - 1))}
          disabled={currentPage === 0}
          className={clsx(
            "cursor-pointer rounded-md px-3 py-1 text-sm transition-all duration-200",
            currentPage === 0
              ? "cursor-not-allowed text-zinc-300 dark:text-zinc-600"
              : "text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-zinc-800"
          )}
        >
          ← Previous
        </button>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">
          {`Page ${currentPage + 1} of ${totalPages}`}
        </span>
        <button
          onClick={() =>
            setCurrentPage((prev) => Math.min(totalPages - 1, prev + 1))
          }
          disabled={currentPage === totalPages - 1}
          className={clsx(
            "cursor-pointer rounded-md px-3 py-1 text-sm transition-all duration-200",
            currentPage === totalPages - 1
              ? "cursor-not-allowed text-zinc-300 dark:text-zinc-600"
              : "text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-zinc-800"
          )}
        >
          Next →
        </button>
      </div>
    </div>
  );
}

export const formatHour = (hour: number): number => {
  if (hour === 0) return 12;
  if (hour > 12) return hour - 12;
  return hour;
};

const hours = Array.from({ length: 24 }, (_, hour) => {
  const displayHour = formatHour(hour);
  const period = hour < 12 ? "AM" : "PM";
  return [`${displayHour}:00 ${period}`, `${displayHour}:30 ${period}`];
}).flat();

export type DatePickerProps = {
  label: string;
  name: string;
  value?: string;
  onChange?: (val: string) => void;
  className?: string;
  isRequired?: boolean;
  placeholder?: string;
};

const DatePicker = ({
  label,
  name,
  value,
  onChange,
  className,
  isRequired,
  placeholder,
}: DatePickerProps) => {
  const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null);
  const [internalDate, setInternalDate] = useState<Dayjs | null>(
    value ? dayjs(value) : null
  );
  const [displayDate, setDisplayDate] = useState<Dayjs>(
    internalDate || dayjs()
  );
  const [showYearPicker, setShowYearPicker] = useState(false);

  const time = useMemo(() => {
    return internalDate?.format("h:00 A") || "";
  }, [internalDate]);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchor(event.currentTarget as HTMLButtonElement);
    // Sync displayDate with internalDate when opening
    if (internalDate) {
      setDisplayDate(internalDate);
    }
  };

  const handleClose = () => {
    setAnchor(null);
    setShowYearPicker(false);
  };

  useEffect(() => {
    if (value) {
      const parsed = dayjs(value);
      setInternalDate(parsed);
      setDisplayDate(parsed);
    } else {
      setInternalDate(null);
      setDisplayDate(dayjs());
    }
  }, [value]);

  const emitChange = (date: Dayjs, timeStr: string) => {
    const [time, period] = timeStr.split(" ");
    let [hour] = time.split(":").map(Number);

    if (period === "PM" && hour !== 12) hour += 12;
    if (period === "AM" && hour === 12) hour = 0;

    const updated = date.hour(Number(hour)).minute(0).second(0);
    setInternalDate(updated);
    onChange?.(updated.toISOString());
  };

  const handleDateSelect = (day: number) => {
    const updatedDate = displayDate.date(day);
    setDisplayDate(updatedDate);
    emitChange(updatedDate, time || "12:00 AM");
  };

  const handleTimeChange = (timeStr: string) => {
    if (!internalDate) {
      // If no date selected, use displayDate as base
      emitChange(displayDate, timeStr);
    } else {
      // Update time for existing date
      emitChange(internalDate, timeStr);
    }
    handleClose();
  };

  const adjustDayForNewMonth = (newDate: Dayjs) => {
    const daysInMonth = newDate.daysInMonth();
    const currentDay = Math.min(displayDate.date(), daysInMonth);
    return newDate.date(currentDay);
  };

  const goToPrevMonth = () => {
    const newDate = displayDate.subtract(1, "month");
    setDisplayDate(adjustDayForNewMonth(newDate));
  };

  const goToNextMonth = () => {
    const newDate = displayDate.add(1, "month");
    setDisplayDate(adjustDayForNewMonth(newDate));
  };

  const handleYearSelect = (year: number) => {
    const newDate = displayDate.year(year);
    setDisplayDate(adjustDayForNewMonth(newDate));
    setShowYearPicker(false);
  };

  return (
    <>
      <TextField
        label={label}
        name={name}
        required={isRequired}
        readOnly
        id={label}
        className={clsx(
          "cursor-pointer rounded border-2 border-transparent px-5 py-[1.2rem] transition-all duration-300 hover:border-blue-500",
          className
        )}
        placeholder={placeholder}
        value={
          internalDate ? `${internalDate.format("YYYY-MM-DD")} ${time}` : ""
        }
        onClick={handleClick}
        postAppend={
          <DateIcon
            className="transition-transform hover:scale-110"
            onClick={(e: React.MouseEvent<SVGSVGElement>) =>
              handleClick(e as unknown as React.MouseEvent<HTMLElement>)
            }
          />
        }
      />
      <Popover
        open={Boolean(anchor)}
        aria-labelledby={label}
        className="mt-2"
        anchorEl={anchor}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
        slotProps={{
          paper: {
            sx: {
              backgroundColor: "transparent",
            },
          },
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        style={{
          marginTop: "1.5rem",
          border: "none !important",
          backgroundColor: "none !important",
        }}
      >
        {showYearPicker ? (
          <YearGridPicker
            selectedYear={displayDate.year()}
            onChange={handleYearSelect}
          />
        ) : (
          <div className="bg-surface-modal !font-averta min-w-[320px] p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-text-primary text-xl font-bold">Calendar</h2>
              <button
                onClick={() => setShowYearPicker(true)}
                className={clsx(
                  "flex items-center gap-2 rounded-md px-3 py-1 font-medium",
                  "bg-surface-modal text-text-secondary",
                  "hover:bg-surface-primary",
                  "transition-all duration-300 ease-in-out",
                  "border-button-outline-stroke-active border"
                )}
              >
                {displayDate.year()}
                <span className="text-text-primary text-lg">
                  <ToggleDropdown />
                </span>
              </button>
            </div>

            <div className="mb-4 flex items-center justify-between">
              <button
                type="button"
                onClick={goToPrevMonth}
                className={clsx(
                  "hover:text-surface-primary text-text-primary flex h-8 w-8 cursor-pointer items-center justify-center rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800",
                  "transition-colors",
                  "border border-zinc-200 dark:border-zinc-700",
                  "hover:border-zinc-300 dark:hover:border-zinc-600"
                )}
              >
                <span className="sr-only">Prev</span>
                <ArrowLeft />
              </button>

              <div className="text-text-primary text-lg font-semibold">
                {displayDate.format("MMMM YYYY")}
              </div>
              <button
                type="button"
                onClick={goToNextMonth}
                className={clsx(
                  "hover:text-surface-primary text-text-primary flex h-8 w-8 cursor-pointer items-center justify-center rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800",
                  "transition-colors",
                  "border border-zinc-200 dark:border-zinc-700",
                  "hover:border-zinc-300 dark:hover:border-zinc-600"
                )}
              >
                <span className="sr-only">Next</span>
                <ArrowRight />
              </button>
            </div>

            <div className="text-text-primary mb-2 grid grid-cols-7 gap-1 text-center text-xs">
              {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((d) => (
                <div key={d} className="font-medium">
                  {d}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 text-center text-sm">
              {Array.from({ length: displayDate.startOf("month").day() }).map(
                (_, i) => (
                  <div key={`empty-${i}`} />
                )
              )}
              {Array.from({ length: displayDate.daysInMonth() }, (_, i) => (
                <button
                  key={i + 1}
                  onClick={() => handleDateSelect(i + 1)}
                  className={clsx(
                    "h-10 w-10 cursor-pointer rounded-md font-medium transition-all duration-300",
                    internalDate?.date() === i + 1 &&
                      internalDate?.month() === displayDate.month() &&
                      internalDate?.year() === displayDate.year()
                      ? "bg-blue-100 text-blue-800 dark:bg-zinc-700 dark:text-blue-300"
                      : "text-text-primary hover:bg-blue-50 hover:text-zinc-800"
                  )}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <hr className="my-4 border-zinc-200 dark:border-zinc-700" />

            <span className="text-text-primary mb-2 block text-sm font-medium">
              Start Time
            </span>

            <CustomSelect
              value={time}
              onChange={handleTimeChange}
              options={hours.map((hr) => ({
                label: hr,
                value: hr,
              }))}
              placeholder="Select time"
              testIdPrefix="hour"
              triggerClassName="!w-[45%] text-text-primary !border !border-neutral-300"
              contentClassName="max-h-[200px] overflow-y-auto !z-[10000] text-text-primary"
            />
          </div>
        )}
      </Popover>
    </>
  );
};

export default DatePicker;
