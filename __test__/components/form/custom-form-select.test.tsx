import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import CustomFormSelect from "@/components/forms/custom-form-select";

interface OptionVal {
  value: string;
  label: string;
}
interface CustomSelectProps {
  value: string;
  onChange: (e: string) => void;
  options: OptionVal[];
  disabled: boolean;
}
interface InputLabelProps {
  label: string;
  htmlFor: string;
  hasRequiredStar: boolean;
}
// ---- Mock Dependencies ----
jest.mock("../../../src/components/ui/select/custom-select", () => ({
  CustomSelect: ({ value, onChange, options, disabled }: CustomSelectProps) => (
    <select
      data-testid="mock-select"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
    >
      {options?.map((op: OptionVal) => (
        <option key={op.value} value={op.value}>
          {op.label}
        </option>
      ))}
    </select>
  ),
}));

jest.mock("../../../src/components/forms/input-label", () => ({
  InputLabel: ({ label, htmlFor, hasRequiredStar }: InputLabelProps) => (
    <label data-testid="mock-label" htmlFor={htmlFor}>
      {label} {hasRequiredStar ? "*" : ""}
    </label>
  ),
}));

jest.mock("../../../src/components/forms/field-error", () => ({
  __esModule: true,
  default: ({ error, message }: { error: string; message: string }) => (
    <span data-testid="mock-error">{error || message}</span>
  ),
}));

// ---- Test Data ----
const mockOptions = [
  { label: "Option A", value: "A" },
  { label: "Option B", value: "B" },
];

describe("CustomFormSelect Component", () => {
  const baseProps = {
    id: "test-select",
    label: "Select Item",
    value: { label: "Option A", value: "A" },
    onChange: jest.fn(),
    options: mockOptions,
    messageType: { type: "error", message: "" } as const,
  };

  beforeEach(() => jest.clearAllMocks());

  // -------------------------
  // Rendering & Basic Behavior
  // -------------------------

  it("renders the component with label and select", () => {
    render(<CustomFormSelect placeholder={""} {...baseProps} />);

    expect(screen.getByTestId("mock-label")).toBeInTheDocument();
    expect(screen.getByTestId("mock-select")).toBeInTheDocument();
  });

  it("renders correct options", () => {
    render(<CustomFormSelect placeholder={""} {...baseProps} />);

    expect(screen.getByText("Option A")).toBeInTheDocument();
    expect(screen.getByText("Option B")).toBeInTheDocument();
  });

  it("passes the correct value to select", () => {
    render(<CustomFormSelect placeholder={""} {...baseProps} />);

    expect(screen.getByTestId("mock-select")).toHaveValue("A");
  });

  // -------------------------
  // onChange behavior
  // -------------------------

  it("calls onChange when select value changes", () => {
    render(<CustomFormSelect placeholder={""} {...baseProps} />);

    fireEvent.change(screen.getByTestId("mock-select"), {
      target: { value: "B" },
    });

    expect(baseProps.onChange).toHaveBeenCalledWith("B");
  });

  it("does NOT call onChange when disabled", () => {
    render(<CustomFormSelect placeholder={""} {...baseProps} disabled />);

    fireEvent.change(screen.getByTestId("mock-select"), {
      target: { value: "B" },
    });

    expect(baseProps.onChange).not.toHaveBeenCalled();
  });

  // -------------------------
  // Required & Label behavior
  // -------------------------

  it("shows required star when isRequired = true", () => {
    render(<CustomFormSelect placeholder={""} {...baseProps} isRequired />);

    expect(screen.getByTestId("mock-label").textContent).toContain("*");
  });

  it("links label htmlFor to select id", () => {
    render(<CustomFormSelect placeholder={""} {...baseProps} />);

    expect(screen.getByTestId("mock-label")).toHaveAttribute(
      "for",
      "test-select",
    );
  });

  // -------------------------
  // Error & messageType behavior
  // -------------------------

  it("shows error when error prop is provided", () => {
    render(
      <CustomFormSelect
        placeholder={""}
        {...baseProps}
        error="Field required"
      />,
    );

    expect(screen.getByTestId("mock-error")).toHaveTextContent(
      "Field required",
    );
  });

  it("shows messageType message when not an error", () => {
    render(
      <CustomFormSelect
        placeholder={""}
        {...baseProps}
        messageType={{ type: "info", message: "Looks good" }}
      />,
    );

    expect(screen.getByText("Looks good")).toBeInTheDocument();
  });

  it("shows FieldError when messageType.type = error", () => {
    render(
      <CustomFormSelect
        placeholder={""}
        {...baseProps}
        messageType={{ type: "error", message: "Invalid value" }}
      />,
    );

    expect(screen.getByTestId("mock-error")).toHaveTextContent("Invalid value");
  });

  it("does NOT show message or error when loading", () => {
    render(
      <CustomFormSelect
        placeholder={""}
        {...baseProps}
        isLoading
        messageType={{ type: "info", message: "Loading..." }}
        error="Some error"
      />,
    );

    expect(screen.queryByTestId("mock-error")).not.toBeInTheDocument();
    expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
  });

  // -------------------------
  // Edge Cases
  // -------------------------

  it("handles empty or missing options gracefully", () => {
    render(<CustomFormSelect placeholder={""} {...baseProps} options={[]} />);

    expect(screen.getByTestId("mock-select").children.length).toBe(0);
  });

  it("handles missing label without crashing", () => {
    render(
      <CustomFormSelect
        placeholder={""}
        {...baseProps}
        label={undefined as unknown as string}
      />,
    );

    expect(screen.getByTestId("mock-label")).toBeInTheDocument();
  });

  it("applies borderStyling when fieldHasBorder = true", () => {
    render(
      <CustomFormSelect
        placeholder={""}
        {...baseProps}
        fieldHasBorder
        borderStyling="border-red-500"
      />,
    );

    const container = screen.getByTestId("custom-textarea");
    expect(container.className).toContain("border-red-500");
  });

  it("removes border when fieldHasBorder = false", () => {
    render(
      <CustomFormSelect
        placeholder={""}
        {...baseProps}
        fieldHasBorder={false}
        borderStyling="border-red-500"
      />,
    );

    const container = screen.getByTestId("custom-textarea");
    expect(container.className).not.toContain("border-red-500");
  });

  it("shows error styling when error is present", () => {
    render(
      <CustomFormSelect placeholder={""} {...baseProps} error="Invalid" />,
    );

    const container = screen.getByTestId("custom-textarea");
    expect(container.className).toMatch(/border-primary-red-400/);
  });
});
