import { useState, useRef, useEffect } from "react";

import { useClickOutside } from "@/hooks";
import { Input } from "./Input";
import { ModalOptions } from "./ModalOptions";
import { filterOptions } from "./filterOptions";
import styles from "./styles.module.scss";

interface AutocompleteProps<T> {
  value: T | null;
  onChange: (value: T | null) => void;
  label: string;
  options: T[];
  name?: string;
  disabled?: boolean;
  error?: string;
  touched?: boolean;
  getOptionLabel: (option: T) => string;
  getOptionValue?: (option: T) => string | number;
}

export const Autocomplete = <T,>({
  value,
  onChange,
  label,
  name,
  options,
  disabled = false,
  error,
  touched,
  getOptionLabel,
  getOptionValue,
}: AutocompleteProps<T>) => {
  const initialInputValue = value ? getOptionLabel(value) : "";

  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState(initialInputValue);
  const [filteredOptions, setFilteredOptions] = useState(() =>
    filterOptions(options, initialInputValue, getOptionLabel)
  );
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);

  const wrapperRef = useRef<HTMLDivElement>(null);

  useClickOutside(wrapperRef, () => setOpen(false));

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (!open) setOpen(true);
  };

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!wrapperRef.current?.contains(e.relatedTarget as Node)) {
      setOpen(false);
    }
  };

  const handleOptionSelect = (option: T) => {
    onChange(option);
    setInputValue(getOptionLabel(option));
    setOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setOpen(true);
        setHighlightedIndex(0);
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        Math.min(prev + 1, filteredOptions.length - 1)
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter" && highlightedIndex >= 0) {
      e.preventDefault();
      handleOptionSelect(filteredOptions[highlightedIndex]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const handleClear = () => {
    onChange(null);
    setInputValue("");
    setOpen(false);
  };

  useEffect(() => {
    setFilteredOptions(filterOptions(options, inputValue, getOptionLabel));
    setHighlightedIndex(-1);
  }, [inputValue, options, getOptionLabel]);

  useEffect(() => {
    setInputValue(value ? getOptionLabel(value) : "");
  }, [value, getOptionLabel]);

  return (
    <div
      className={styles.autocomplete}
      ref={wrapperRef}
      tabIndex={-1}
      onBlur={handleBlur}
    >
      <Input
        label={label}
        name={name}
        value={inputValue}
        placeholder={value ? "" : label}
        disabled={disabled}
        error={error}
        touched={touched}
        hasValue={!!value}
        open={open}
        onChange={handleInputChange}
        onClear={handleClear}
        onFocus={() => {
          if (!disabled) setOpen(true);
        }}
        onToggle={() => {
          if (!disabled) setOpen(!open);
        }}
        onKeyDown={handleKeyDown}
      />

      {open && (
        <ModalOptions
          options={filteredOptions}
          value={value}
          getOptionLabel={getOptionLabel}
          getOptionValue={getOptionValue}
          onSelect={handleOptionSelect}
          highlightedIndex={highlightedIndex}
        />
      )}
    </div>
  );
};
