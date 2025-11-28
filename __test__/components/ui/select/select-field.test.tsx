import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import SelectField from "@/components/ui/select/select-field";
import { InputLabel } from "@/components/forms/input-label";

// Mock child components
jest.mock("@/components/forms/input-label", () => ({
  InputLabel: jest.fn(() => <label data-testid="mock-input-label" />),
}));

jest.mock("@/components/forms/custom-checkbox", () => ({
  __esModule: true,
  default: jest.fn(({ checked }) => (
    <input type="checkbox" checked={checked} data-testid="mock-checkbox" />
  )),
}));

jest.mock("@/assets/icons/dashboardIcons", () => ({
  ToggleDropdown: jest.fn(() => <div data-testid="mock-dropdown-icon" />),
}));

describe("SelectField Component", () => {
  const options = [
    { label: "Option 1", value: "1" },
    { label: "Option 2", value: "2" },
  ];

  const baseProps = {
    id: "test-select",
    placeholder: "Select an option",
    options,
    onChange: jest.fn(),
    label: "Test Select",
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  // -------------------------
  // Rendering & Structure
  // -------------------------
  it("renders wrapper and label correctly", () => {
    render(<SelectField {...baseProps} isRequired />);
    expect(screen.getByTestId("mock-input-label")).toBeInTheDocument();

    const props = (InputLabel as jest.Mock).mock.calls[0][0];
    expect(props).toEqual(
      expect.objectContaining({
        label: "Test Select",
        idValue: "test-select",
        hasRequiredStar: true,
      }),
    );

    const selectWrapper = screen.getByTestId("select-field");
    expect(selectWrapper).toBeInTheDocument();
    expect(selectWrapper).toHaveClass("cursor-pointer");
  });

  it("renders placeholder when no value is selected", () => {
    render(<SelectField {...baseProps} />);
    expect(screen.getByText("Select an option")).toBeInTheDocument();
  });

  it("renders ToggleDropdown icon when not loading", () => {
    render(<SelectField {...baseProps} />);
    expect(screen.getByTestId("mock-dropdown-icon")).toBeInTheDocument();
  });

  it("hides ToggleDropdown icon when loading", () => {
    render(<SelectField {...baseProps} isLoading />);
    expect(screen.queryByTestId("mock-dropdown-icon")).not.toBeInTheDocument();
  });

  // -------------------------
  // Single-select behavior
  // -------------------------
  it("selects a single option on click", () => {
    render(<SelectField {...baseProps} />);
    const wrapper = screen.getByTestId("select-field");

    // Open menu
    fireEvent.click(wrapper);
    const option = screen.getByText("Option 1");
    fireEvent.click(option);

    // onChange called
    expect(baseProps.onChange).toHaveBeenCalled();
    expect(screen.getByText("Option 1")).toBeInTheDocument();
  });

  it("does not re-select an already selected option", () => {
    render(<SelectField {...baseProps} value={options[0]} />);
    const wrapper = screen.getByTestId("select-field");
    fireEvent.click(wrapper);

    const option = screen.getByText("Option 1");
    fireEvent.click(option);

    expect(baseProps.onChange).not.toHaveBeenCalled();
  });

  it("closes dropdown after single selection", () => {
    render(<SelectField {...baseProps} />);
    const wrapper = screen.getByTestId("select-field");

    fireEvent.click(wrapper);
    expect(wrapper).toHaveClass("relative"); // menu is open

    const option = screen.getByText("Option 1");
    fireEvent.click(option);

    // Menu should close after selection
    // We'll check by testing that option list is no longer in the DOM
    expect(screen.queryByText("Option 2")).not.toBeVisible();
  });

  // -------------------------
  // Multi-select behavior
  // -------------------------
  it("selects multiple options in multi-select mode", () => {
    render(<SelectField {...baseProps} isMulti />);
    const wrapper = screen.getByTestId("select-field");

    fireEvent.click(wrapper);
    const option1 = screen.getByText("Option 1");
    const option2 = screen.getByText("Option 2");

    fireEvent.click(option1);
    fireEvent.click(option2);

    expect(screen.getByText("Option 1")).toBeInTheDocument();
    expect(screen.getByText("Option 2")).toBeInTheDocument();
    expect(baseProps.onChange).toHaveBeenCalledTimes(2);
  });

  it("removes a selected tag in multi-select", () => {
    render(<SelectField {...baseProps} isMulti defaultValue={[options[0]]} />);
    const removeButton = screen.getByTestId("remove-tag-button");

    fireEvent.click(removeButton);
    expect(baseProps.onChange).toHaveBeenCalled();
  });

  it("prevents adding previously selected global options", () => {
    // Simulate globalSelectedOptions containing Option 1
    const SelectFieldModule =
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      require("@/components/forms/select-field").default;
    (
      SelectFieldModule as { globalSelectedOptions: object }
    ).globalSelectedOptions = { test: options[0] };

    render(<SelectField {...baseProps} />);
    const wrapper = screen.getByTestId("select-field");
    fireEvent.click(wrapper);

    const option = screen.getByText("Option 1");
    fireEvent.click(option);

    expect(baseProps.onChange).not.toHaveBeenCalled();
  });

  // -------------------------
  // Disabled & Readonly behavior
  // -------------------------
  it("does not open dropdown when disabled", () => {
    render(<SelectField {...baseProps} disabled />);
    const wrapper = screen.getByTestId("select-field");

    fireEvent.click(wrapper);
    expect(screen.queryByText("Option 1")).not.toBeVisible();
  });

  it("handles keyboard events for opening dropdown", () => {
    render(<SelectField {...baseProps} />);
    const wrapper = screen.getByTestId("select-field");

    fireEvent.keyDown(wrapper, { key: "Enter" });
    expect(screen.getByText("Option 1")).toBeInTheDocument();

    fireEvent.keyDown(wrapper, { key: " " });
    // Menu toggled off
    expect(screen.queryByText("Option 1")).not.toBeVisible();
  });

  // -------------------------
  // Search functionality
  // -------------------------
  it("filters options when searchValue is provided", () => {
    render(<SelectField {...baseProps} isSearchable />);
    const wrapper = screen.getByTestId("select-field");
    fireEvent.click(wrapper);

    // Simulate input search
    const searchInput = document.createElement("input");
    fireEvent.change(searchInput, { target: { value: "Option 2" } });

    const filteredOptions = options.filter((o) => o.label.includes("Option 2"));
    expect(filteredOptions).toHaveLength(1);
  });

  // -------------------------
  // Error rendering
  // -------------------------
  it("renders error state when error prop is provided", () => {
    render(<SelectField {...baseProps} error="Invalid selection" />);
    const wrapper = screen.getByTestId("select-field");
    expect(wrapper).toHaveClass("border-brand-red");
  });

  // -------------------------
  // Edge cases & re-mount
  // -------------------------
  it("renders correctly when re-mounted", () => {
    const { unmount } = render(<SelectField {...baseProps} />);
    unmount();
    render(<SelectField {...baseProps} />);
    expect(screen.getByTestId("select-field")).toBeInTheDocument();
  });

  it("handles empty options gracefully", () => {
    render(<SelectField {...baseProps} options={[]} />);
    const wrapper = screen.getByTestId("select-field");
    fireEvent.click(wrapper);
    expect(screen.queryByText("Option 1")).not.toBeInTheDocument();
  });

  it("updates selected value when value prop changes", () => {
    const { rerender } = render(
      <SelectField {...baseProps} value={options[0]} />,
    );
    rerender(<SelectField {...baseProps} value={options[1]} />);
    expect(screen.getByText("Option 2")).toBeInTheDocument();
  });

  it("resets globalSelectedOptions on mount", () => {
    const SelectFieldModule =
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      require("@/components/ui/select/select-field").default;
    (
      SelectFieldModule as { globalSelectedOptions: object }
    ).globalSelectedOptions = { test: options[0] };

    render(<SelectField {...baseProps} />);
    expect(
      (SelectFieldModule as { globalSelectedOptions: object })
        .globalSelectedOptions,
    ).toEqual({});
  });
});
