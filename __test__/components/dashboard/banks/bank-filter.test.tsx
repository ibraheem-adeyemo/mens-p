/* eslint-disable @typescript-eslint/no-require-imports */
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import BankFilter from "@/components/dashboard/isw/banks/bank-filter";

// Mock dependencies
jest.mock("@/components/hooks/useBank", () => ({
  useBank: jest.fn(() => ({
    setStatusFilter: jest.fn(),
  })),
  BankStatus: {
    All: "All",
    Active: "Active",
    Inactive: "Inactive",
  },
}));

jest.mock("@/constants/mocks/mocks", () => ({
  bankStatusData: [
    { value: "All", label: "All" },
    { value: "Active", label: "Active" },
    { value: "Inactive", label: "Inactive" },
  ],
}));

jest.mock("@/components/ui/search-input", () => ({
  SearchInput: ({ value, onChange, placeholder }: any) => (
    <input
      data-testid="search-input"
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
    />
  ),
}));

jest.mock("@/components/ui/select/select-field", () => {
  return function MockSelectField({
    id,
    placeholder,
    value,
    onChange,
    options,
    label,
    className,
  }: any) {
    return (
      <div data-testid="select-field">
        <label>{label}</label>
        <select
          data-testid={id}
          value={value?.value || ""}
          onChange={(e) => {
            const selectedOption = options.find(
              (opt: any) => opt.value === e.target.value,
            );
            if (selectedOption) {
              onChange(selectedOption);
            }
          }}
          className={className}
        >
          <option value="">{placeholder}</option>
          {options.map((option: any) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    );
  };
});

describe("BankFilter Component", () => {
  const mockSetStatusFilter = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    const useBank = require("@/components/hooks/useBank").useBank;
    useBank.mockReturnValue({
      setStatusFilter: mockSetStatusFilter,
    });
  });

  describe("Component Rendering", () => {
    it("should render without crashing", () => {
      render(<BankFilter />);
      expect(screen.getByTestId("select-field")).toBeInTheDocument();
      expect(screen.getByTestId("search-input")).toBeInTheDocument();
    });

    it("should render status select field with label", () => {
      render(<BankFilter />);
      expect(screen.getByText("Status")).toBeInTheDocument();
    });

    it("should render search input with placeholder", () => {
      render(<BankFilter />);
      const searchInput = screen.getByPlaceholderText("Search by name or code");
      expect(searchInput).toBeInTheDocument();
    });

    it("should render select field with All placeholder", () => {
      render(<BankFilter />);
      const selectField = screen.getByTestId("selected field id");
      expect(selectField).toBeInTheDocument();
    });

    it("should apply correct container styling classes", () => {
      const { container } = render(<BankFilter />);
      const filterContainer = container.querySelector(
        ".border.border-input-fill-disabled",
      );
      expect(filterContainer).toBeInTheDocument();
      expect(filterContainer).toHaveClass("bg-surface-primary");
    });
  });

  describe("Select Field Functionality", () => {
    it("should have default placeholder value", () => {
      render(<BankFilter />);
      const selectField = screen.getByTestId(
        "selected field id",
      ) as HTMLSelectElement;
      expect(selectField.value).toBe("");
    });

    it("should update select value when option is selected", () => {
      render(<BankFilter />);
      const selectField = screen.getByTestId(
        "selected field id",
      ) as HTMLSelectElement;

      fireEvent.change(selectField, { target: { value: "Active" } });

      expect(selectField.value).toBe("Active");
    });

    it("should call setStatusFilter with correct value when Active is selected", () => {
      render(<BankFilter />);
      const selectField = screen.getByTestId("selected field id");

      fireEvent.change(selectField, { target: { value: "Active" } });

      expect(mockSetStatusFilter).toHaveBeenCalledWith("Active");
    });

    it("should call setStatusFilter with correct value when Inactive is selected", () => {
      render(<BankFilter />);
      const selectField = screen.getByTestId("selected field id");

      fireEvent.change(selectField, { target: { value: "Inactive" } });

      expect(mockSetStatusFilter).toHaveBeenCalledWith("Inactive");
    });

    it("should call setStatusFilter with All when All is selected", () => {
      render(<BankFilter />);
      const selectField = screen.getByTestId("selected field id");

      fireEvent.change(selectField, { target: { value: "All" } });

      expect(mockSetStatusFilter).toHaveBeenCalledWith("All");
    });

    it("should render all status options", () => {
      render(<BankFilter />);
      expect(screen.getByText("All")).toBeInTheDocument();
      expect(screen.getByText("Active")).toBeInTheDocument();
      expect(screen.getByText("Inactive")).toBeInTheDocument();
    });

    it("should maintain selected value after selection", () => {
      render(<BankFilter />);
      const selectField = screen.getByTestId(
        "selected field id",
      ) as HTMLSelectElement;

      fireEvent.change(selectField, { target: { value: "Active" } });
      expect(selectField.value).toBe("Active");

      fireEvent.change(selectField, { target: { value: "Inactive" } });
      expect(selectField.value).toBe("Inactive");
    });
  });

  describe("Search Input Functionality", () => {
    it("should have empty initial search value", () => {
      render(<BankFilter />);
      const searchInput = screen.getByTestId(
        "search-input",
      ) as HTMLInputElement;
      expect(searchInput.value).toBe("");
    });

    it("should update search value when user types", () => {
      render(<BankFilter />);
      const searchInput = screen.getByTestId(
        "search-input",
      ) as HTMLInputElement;

      fireEvent.change(searchInput, { target: { value: "First Bank" } });

      expect(searchInput.value).toBe("First Bank");
    });

    it("should handle single character input", () => {
      render(<BankFilter />);
      const searchInput = screen.getByTestId(
        "search-input",
      ) as HTMLInputElement;

      fireEvent.change(searchInput, { target: { value: "A" } });

      expect(searchInput.value).toBe("A");
    });

    it("should handle multiple character input", () => {
      render(<BankFilter />);
      const searchInput = screen.getByTestId(
        "search-input",
      ) as HTMLInputElement;

      fireEvent.change(searchInput, { target: { value: "ABC Bank" } });

      expect(searchInput.value).toBe("ABC Bank");
    });

    it("should handle clearing search input", () => {
      render(<BankFilter />);
      const searchInput = screen.getByTestId(
        "search-input",
      ) as HTMLInputElement;

      fireEvent.change(searchInput, { target: { value: "Test" } });
      expect(searchInput.value).toBe("Test");

      fireEvent.change(searchInput, { target: { value: "" } });
      expect(searchInput.value).toBe("");
    });

    it("should handle special characters in search", () => {
      render(<BankFilter />);
      const searchInput = screen.getByTestId(
        "search-input",
      ) as HTMLInputElement;

      fireEvent.change(searchInput, { target: { value: "Bank-123" } });

      expect(searchInput.value).toBe("Bank-123");
    });

    it("should handle numeric input in search", () => {
      render(<BankFilter />);
      const searchInput = screen.getByTestId(
        "search-input",
      ) as HTMLInputElement;

      fireEvent.change(searchInput, { target: { value: "001" } });

      expect(searchInput.value).toBe("001");
    });

    it("should log search value on change", () => {
      const consoleSpy = jest.spyOn(console, "log").mockImplementation();
      render(<BankFilter />);
      const searchInput = screen.getByTestId("search-input");

      fireEvent.change(searchInput, { target: { value: "Test Search" } });

      expect(consoleSpy).toHaveBeenCalledWith("Live searching:", "Test Search");
      consoleSpy.mockRestore();
    });
  });

  describe("Integration Tests", () => {
    it("should handle both search and filter working together", () => {
      render(<BankFilter />);
      const searchInput = screen.getByTestId(
        "search-input",
      ) as HTMLInputElement;
      const selectField = screen.getByTestId("selected field id");

      // Update search
      fireEvent.change(searchInput, { target: { value: "First Bank" } });
      expect(searchInput.value).toBe("First Bank");

      // Update filter
      fireEvent.change(selectField, { target: { value: "Active" } });
      expect(mockSetStatusFilter).toHaveBeenCalledWith("Active");

      // Both should maintain their values
      expect(searchInput.value).toBe("First Bank");
    });

    it("should allow multiple filter changes", () => {
      render(<BankFilter />);
      const selectField = screen.getByTestId("selected field id");

      fireEvent.change(selectField, { target: { value: "Active" } });
      expect(mockSetStatusFilter).toHaveBeenCalledWith("Active");

      fireEvent.change(selectField, { target: { value: "Inactive" } });
      expect(mockSetStatusFilter).toHaveBeenCalledWith("Inactive");

      fireEvent.change(selectField, { target: { value: "All" } });
      expect(mockSetStatusFilter).toHaveBeenCalledWith("All");

      expect(mockSetStatusFilter).toHaveBeenCalledTimes(3);
    });

    it("should allow continuous typing in search input", () => {
      const consoleSpy = jest.spyOn(console, "log").mockImplementation();
      render(<BankFilter />);
      const searchInput = screen.getByTestId("search-input");

      fireEvent.change(searchInput, { target: { value: "F" } });
      fireEvent.change(searchInput, { target: { value: "Fi" } });
      fireEvent.change(searchInput, { target: { value: "Fir" } });
      fireEvent.change(searchInput, { target: { value: "First" } });

      expect(consoleSpy).toHaveBeenCalledTimes(4);
      expect(consoleSpy).toHaveBeenLastCalledWith("Live searching:", "First");
      consoleSpy.mockRestore();
    });
  });

  describe("Layout and Styling", () => {
    it("should render select field with correct width class", () => {
      const { container } = render(<BankFilter />);
      const selectContainer = container.querySelector(".w-1\\/4");
      expect(selectContainer).toBeInTheDocument();
    });

    it("should render search input with flex-1 class", () => {
      const { container } = render(<BankFilter />);
      const searchContainer = container.querySelector(".flex-1");
      expect(searchContainer).toBeInTheDocument();
    });

    it("should have gap between select and search", () => {
      const { container } = render(<BankFilter />);
      const filterContainer = container.querySelector(".gap-4");
      expect(filterContainer).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("should handle rapid filter changes", () => {
      render(<BankFilter />);
      const selectField = screen.getByTestId("selected field id");

      for (let i = 0; i < 10; i++) {
        fireEvent.change(selectField, {
          target: { value: i % 2 === 0 ? "Active" : "Inactive" },
        });
      }

      expect(mockSetStatusFilter).toHaveBeenCalledTimes(10);
    });

    it("should handle rapid search input changes", () => {
      const consoleSpy = jest.spyOn(console, "log").mockImplementation();
      render(<BankFilter />);
      const searchInput = screen.getByTestId("search-input");

      const searchTerms = ["a", "ab", "abc", "abcd", "abcde"];
      searchTerms.forEach((term) => {
        fireEvent.change(searchInput, { target: { value: term } });
      });

      expect(consoleSpy).toHaveBeenCalledTimes(searchTerms.length);
      consoleSpy.mockRestore();
    });

    it("should handle empty string search", () => {
      const consoleSpy = jest.spyOn(console, "log").mockImplementation();
      render(<BankFilter />);
      const searchInput = screen.getByTestId("search-input");

      fireEvent.change(searchInput, { target: { value: "" } });

      expect(consoleSpy).toHaveBeenCalledWith("Live searching:", "");
      consoleSpy.mockRestore();
    });

    it("should handle whitespace in search", () => {
      render(<BankFilter />);
      const searchInput = screen.getByTestId(
        "search-input",
      ) as HTMLInputElement;

      fireEvent.change(searchInput, { target: { value: "   " } });

      expect(searchInput.value).toBe("   ");
    });
  });

  describe("Component State", () => {
    it("should maintain independent state for search and filter", () => {
      render(<BankFilter />);
      const searchInput = screen.getByTestId(
        "search-input",
      ) as HTMLInputElement;
      const selectField = screen.getByTestId(
        "selected field id",
      ) as HTMLSelectElement;

      // Set search value
      fireEvent.change(searchInput, { target: { value: "Test Bank" } });
      expect(searchInput.value).toBe("Test Bank");

      // Set filter value
      fireEvent.change(selectField, { target: { value: "Active" } });
      expect(selectField.value).toBe("Active");

      // Both should maintain their values
      expect(searchInput.value).toBe("Test Bank");
      expect(selectField.value).toBe("Active");
    });

    it("should reset search but maintain filter", () => {
      render(<BankFilter />);
      const searchInput = screen.getByTestId(
        "search-input",
      ) as HTMLInputElement;
      const selectField = screen.getByTestId(
        "selected field id",
      ) as HTMLSelectElement;

      fireEvent.change(searchInput, { target: { value: "Test" } });
      fireEvent.change(selectField, { target: { value: "Active" } });

      fireEvent.change(searchInput, { target: { value: "" } });

      expect(searchInput.value).toBe("");
      expect(selectField.value).toBe("Active");
    });
  });
});
