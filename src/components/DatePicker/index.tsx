import { useState, useRef } from "react";

import dayjs, { Dayjs } from "dayjs";
import { useClickOutside } from "@/hooks";
import styles from "./styles.module.scss";

interface DatePickerProps {
  value: [Dayjs | null, Dayjs | null];
  onChange: (value: [Dayjs | null, Dayjs | null]) => void;
  label: string;
  name?: string;
  disabled?: boolean;
  error?: string;
  touched?: boolean;
}

const monthNames = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

export const DatePicker = ({
  value,
  onChange,
  label,
  name,
  disabled = false,
  error,
  touched,
}: DatePickerProps) => {
  const [open, setOpen] = useState(false);
  const [hoverDate, setHoverDate] = useState<Dayjs | null>(null);
  const [viewDate, setViewDate] = useState(dayjs());

  const wrapperRef = useRef<HTMLDivElement>(null);

  useClickOutside(wrapperRef, () => setOpen(false));

  const [startDate, endDate] = value;

  const handleClear = () => {
    onChange([null, null]);
  };

  const handleSelectDate = (day: number, month: number, year: number) => {
    const selected = dayjs(`${year}-${month + 1}-${day}`, "YYYY-M-D");

    if (!startDate || (startDate && endDate)) {
      onChange([selected, null]);
    } else if (startDate && !endDate) {
      if (selected.isBefore(startDate)) {
        onChange([selected, startDate]);
      } else {
        onChange([startDate, selected]);
      }

      setOpen(false);
    }
  };

  const isInRange = (day: number, month: number, year: number) => {
    if (!startDate) return false;
    const d = dayjs(`${year}-${month + 1}-${day}`, "YYYY-M-D");
    const tempEnd = hoverDate && !endDate ? hoverDate : endDate;
    return tempEnd
      ? d.isAfter(startDate.subtract(1, "day")) &&
          d.isBefore(tempEnd.add(1, "day"))
      : d.isSame(startDate, "day");
  };

  const selectQuickRange = (
    range: "today" | "yesterday" | "last7" | "last30"
  ) => {
    const today = dayjs().startOf("day");

    switch (range) {
      case "today": {
        onChange([today, null]);
        setViewDate(today);
        break;
      }
      case "yesterday": {
        const yesterday = today.subtract(1, "day");
        onChange([yesterday, null]);
        setViewDate(yesterday);
        break;
      }
      case "last7": {
        const start7 = today.subtract(6, "day");
        onChange([start7, today]);
        setViewDate(start7);
        break;
      }
      case "last30": {
        const start30 = today.subtract(29, "day");
        onChange([start30, today]);
        setViewDate(start30);
        break;
      }
    }
  };

  const prevMonth = () => setViewDate(viewDate.subtract(1, "month"));
  const nextMonth = () => setViewDate(viewDate.add(1, "month"));

  const monthsToRender = viewDate ? [viewDate, viewDate.add(1, "month")] : [];

  return (
    <div className={styles.datepicker} ref={wrapperRef}>
      {name && <p className={styles.inputName}>{name}</p>}

      <div
        className={`${styles.inputContainer} ${
          touched && error ? styles.error : ""
        }`}
      >
        <label
          className={`${styles.label} ${
            touched && error ? styles.errorLabel : ""
          }`}
        >
          {label}
        </label>

        <input
          type="text"
          readOnly
          disabled={disabled}
          className={styles.inputField}
          value={
            startDate
              ? endDate
                ? `${startDate.format("DD/MM/YYYY")} - ${endDate.format(
                    "DD/MM/YYYY"
                  )}`
                : `${startDate.format("DD/MM/YYYY")}`
              : ""
          }
          onClick={() => setOpen(!open)}
        />

        {(startDate || endDate) && (
          <span className={styles.clearIcon} onClick={handleClear}>
            ×
          </span>
        )}

        <button
          type="button"
          className={styles.calendarButton}
          onClick={() => setOpen(!open)}
        >
          <img
            src="../../../assets/icons/calendar.svg"
            alt="calendar"
            className={styles.endIcon}
          />
        </button>
      </div>

      {open && (
        <div className={styles.calendarPopup}>
          <div className={styles.monthsRow}>
            {monthsToRender.map((monthDate) => {
              const year = monthDate.year();
              const month = monthDate.month();
              const daysInMonth = monthDate.daysInMonth();

              return (
                <div key={`${month}-${year}`} className={styles.monthWrapper}>
                  <div className={styles.monthHeader}>
                    <button className={styles.arrow} onClick={prevMonth}>
                      &lt;
                    </button>
                    <div className={styles.monthTitle}>
                      {`${monthNames[month]} ${year}`}
                    </div>
                    <button className={styles.arrow} onClick={nextMonth}>
                      &gt;
                    </button>
                  </div>
                  <div className={styles.daysGrid}>
                    {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(
                      (day) => (
                        <div
                          key={day}
                          className={`${styles.day} ${
                            isInRange(day, month, year) ? styles.inRange : ""
                          } ${
                            (startDate &&
                              startDate.isSame(
                                dayjs(
                                  `${year}-${month + 1}-${day}`,
                                  "YYYY-M-D"
                                ),
                                "day"
                              )) ||
                            (endDate &&
                              endDate.isSame(
                                dayjs(
                                  `${year}-${month + 1}-${day}`,
                                  "YYYY-M-D"
                                ),
                                "day"
                              ))
                              ? styles.selectedDay
                              : ""
                          }`}
                          onMouseEnter={() =>
                            setHoverDate(
                              dayjs(`${year}-${month + 1}-${day}`, "YYYY-M-D")
                            )
                          }
                          onMouseLeave={() => setHoverDate(null)}
                          onClick={() => handleSelectDate(day, month, year)}
                        >
                          {day}
                        </div>
                      )
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className={styles.divider} />

          <div className={styles.quickRanges}>
            <div className={styles.buttonsContainer}>
              <button onClick={() => selectQuickRange("today")}>Hoy</button>
              <button onClick={() => selectQuickRange("yesterday")}>
                Ayer
              </button>
              <button onClick={() => selectQuickRange("last7")}>
                Últimos 7 días
              </button>
              <button onClick={() => selectQuickRange("last30")}>
                Últimos 30 días
              </button>
            </div>

            <div className={styles.actions}>
              <button onClick={handleClear}>Resetear</button>
              <button onClick={() => setOpen(false)}>Confirmar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
