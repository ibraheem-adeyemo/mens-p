import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import CustomInput from "@/components/forms/custom-input";

// Mock Spinner
jest.mock("@/components/forms/custom-spinner", () => ({
  __esModule: true,
  default: ({ size }: { size: string }) => (
    <div data-testid="mock-spinner">spinner-{size}</div>
  ),
}));

describe("CustomInput Component", () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const baseProps = {
    id: "amount",
    name: "amount",
    value: "",
    onChange: mockOnChange,
  };

  // ----------------------------
  // RENDERING TESTS
  // ----------------------------

  it("renders input with correct testid and wrapper", () => {
    render(<CustomInput {...baseProps} />);
    expect(screen.getByTestId("custom-input")).toBeInTheDocument();
    expect(screen.getByTestId("amount")).toBeInTheDocument();
  });

  it("renders preAppend content", () => {
    render(<CustomInput {...baseProps} preAppend={<span>Pre</span>} />);
    expect(screen.getByText("Pre")).toBeInTheDocument();
  });

  it("renders postAppend content", () => {
    render(<CustomInput {...baseProps} postAppend={<span>Post</span>} />);
    expect(screen.getByText("Post")).toBeInTheDocument();
  });

  it("shows spinner when isLoading=true", () => {
    render(<CustomInput {...baseProps} isLoading={true} />);
    expect(screen.getByTestId("mock-spinner")).toBeInTheDocument();
  });

  // ----------------------------
  // TYPE HANDLING (getType)
  // ----------------------------

  it("forces type=tel when inputType='number'", () => {
    render(<CustomInput {...baseProps} inputType="number" />);
    expect(screen.getByTestId("amount")).toHaveAttribute("type", "tel");
  });

  it("forces type=tel when inputType='currency'", () => {
    render(<CustomInput {...baseProps} inputType="currency" />);
    expect(screen.getByTestId("amount")).toHaveAttribute("type", "tel");
  });

  // ----------------------------
  // getValue Behavior
  // ----------------------------

  it("formats currency values with commas", () => {
    render(<CustomInput {...baseProps} inputType="currency" value="2000" />);
    expect(screen.getByTestId("amount")).toHaveValue("2,000");
  });

  it("returns plain value for normal input", () => {
    render(<CustomInput {...baseProps} inputType="string" value="hello" />);
    expect(screen.getByTestId("amount")).toHaveValue("hello");
  });

  // ----------------------------
  // onChange Logic
  // ----------------------------

  it("blocks invalid numbers when inputType='number'", () => {
    render(<CustomInput {...baseProps} inputType="number" />);

    const input = screen.getByTestId("amount");

    fireEvent.change(input, { target: { value: "abc" } });

    // Should NOT call onChange
    expect(mockOnChange).not.toHaveBeenCalled();
  });

  it("allows valid numeric input when inputType='number'", () => {
    render(<CustomInput {...baseProps} inputType="number" />);

    const input = screen.getByTestId("amount");

    fireEvent.change(input, { target: { value: "123" } });

    expect(mockOnChange).toHaveBeenCalledTimes(1);
  });

  it("blocks invalid currency values (letters)", () => {
    render(<CustomInput {...baseProps} inputType="currency" />);

    const input = screen.getByTestId("amount");

    fireEvent.change(input, { target: { value: "abc" } });

    expect(mockOnChange).not.toHaveBeenCalled();
  });

  it("converts currency input into numeric string and calls onChange", () => {
    render(<CustomInput {...baseProps} inputType="currency" />);

    const input = screen.getByTestId("amount");

    fireEvent.change(input, { target: { value: "2,500" } });

    expect(mockOnChange).toHaveBeenCalledTimes(1);
    const syntheticEvent = mockOnChange.mock.calls[0][0];

    expect(syntheticEvent.target.value).toBe("2500");
  });

  it("passes event directly when inputType='string'", () => {
    render(<CustomInput {...baseProps} inputType="string" />);

    const input = screen.getByTestId("amount");
    fireEvent.change(input, { target: { value: "hello" } });

    expect(mockOnChange).toHaveBeenCalledTimes(1);
    expect(mockOnChange.mock.calls[0][0].target.value).toBe("hello");
  });

  // ----------------------------
  // Disabled State
  // ----------------------------

  it("disables input when disabled=true", () => {
    render(<CustomInput {...baseProps} disabled />);
    expect(screen.getByTestId("amount")).toBeDisabled();
  });

  // ----------------------------
  // Error State Styling
  // ----------------------------

  it("applies error styling when error=true", () => {
    render(<CustomInput {...baseProps} error={true} />);
    const wrapper = screen.getByTestId("custom-input");
    expect(wrapper.className).toMatch(/border-primary-red-400/);
  });

  // ----------------------------
  // Border Handling
  // ----------------------------

  it("applies border styling when fieldHasBorder=true", () => {
    render(
      <CustomInput
        {...baseProps}
        fieldHasBorder={true}
        borderStyling="border-blue-500"
      />,
    );

    const wrapper = screen.getByTestId("custom-input");

    expect(wrapper.className).toMatch(/border-blue-500/);
  });
});
