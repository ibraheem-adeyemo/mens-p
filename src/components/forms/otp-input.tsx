"use client";

import { CustomInputProps } from "@/types/components";
import React, { useRef, useState, KeyboardEvent, ClipboardEvent } from "react";

type OtpInputProps = {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  error?: boolean;
  disabled?: boolean;
} & CustomInputProps;

const OtpInput = ({
  length = 6,
  value,
  onChange,
  error = false,
  disabled = false,
  ...inputProps
}: OtpInputProps) => {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  const handleChange = (index: number, digitValue: string) => {
    if (disabled) return;

    // Only allow numeric input
    if (digitValue && !/^\d$/.test(digitValue)) return;

    const newValue = value.split("");
    newValue[index] = digitValue;
    const updatedValue = newValue.join("").slice(0, length);
    onChange(updatedValue);

    // Move to next input if a digit was entered
    if (digitValue && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;

    if (e.key === "Backspace") {
      e.preventDefault();
      const newValue = value.split("");

      if (newValue[index]) {
        // Clear current field
        newValue[index] = "";
        onChange(newValue.join(""));
      } else if (index > 0) {
        // Move to previous field and clear it
        newValue[index - 1] = "";
        onChange(newValue.join(""));
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    if (disabled) return;

    e.preventDefault();
    const pastedData = e.clipboardData.getData("text/plain");
    const digits = pastedData.replace(/\D/g, "").slice(0, length);
    onChange(digits);

    // Focus the last filled input or the next empty one
    const nextIndex = Math.min(digits.length, length - 1);
    inputRefs.current[nextIndex]?.focus();
  };

  const handleFocus = (index: number) => {
    setFocusedIndex(index);
    // Select the content on focus
    inputRefs.current[index]?.select();
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setFocusedIndex(null);
    // Call the parent's onBlur handler if provided (e.g., Formik's handleBlur)
    if (inputProps.onBlur) {
      inputProps.onBlur(e);
    }
  };

  return (
    <div className="flex gap-2 justify-between" data-testid="otp-input">
      {Array.from({ length }).map((_, index) => {
        const digitValue = value[index] || "";
        const isFilled = !!digitValue;
        const isFocused = focusedIndex === index;

        return (
          <input
            {...inputProps}
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digitValue}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            onFocus={() => handleFocus(index)}
            onBlur={handleBlur}
            disabled={disabled}
            className={`
              w-full aspect-square max-w-[60px] h-[60px]
              rounded border-2 text-center text-xl font-semibold
              bg-input-fill-enabled text-text-primary
              transition-all duration-200
              focus:outline-none focus:ring-0
              disabled:cursor-not-allowed disabled:opacity-50
              ${
                error
                  ? "border-primary-red-400 text-primary-red-400"
                  : isFocused
                    ? "border-button-primary-fill-enabled"
                    : isFilled
                      ? "border-button-primary-fill-enabled"
                      : "border-gray-300 dark:border-gray-700"
              }
            `}
            aria-label={`Digit ${index + 1}`}
          />
        );
      })}
    </div>
  );
};

export default OtpInput;
