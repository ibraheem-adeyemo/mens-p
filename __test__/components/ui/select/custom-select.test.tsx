import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CustomSelect } from "@/components/ui/select/custom-select";
import React from "react";

interface SelectProps {
  children: React.ReactElement;
  onValueChange?: () => void;
  onSelect?: (e: unknown) => void;
  value?: string;
  placeholder?: string;
  className?: string;
}

jest.mock("@/components/ui/select/base-select", () => ({
  Select: ({ children, onValueChange, ...props }: SelectProps) => (
    <div {...props}>
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(
              child as React.ReactElement<{ onSelect: () => void }>,
              {
                onSelect: onValueChange,
              },
            )
          : child,
      )}
    </div>
  ),
  SelectTrigger: ({ children, className, ...props }: SelectProps) => (
    <button {...props} className={className}>
      {children}
    </button>
  ),
  SelectValue: ({ placeholder, children, ...props }: SelectProps) => (
    <div {...props}>{children || placeholder}</div>
  ),
  SelectContent: ({ children, className, ...props }: SelectProps) => (
    <div {...props} className={className}>
      {children}
    </div>
  ),
  SelectItem: ({ children, value, onSelect, ...props }: SelectProps) => (
    <div {...props} onClick={() => onSelect?.(value)}>
      {children}
    </div>
  ),
}));

describe("CustomSelect Component", () => {
  const options = [
    { label: "Option One", value: "1" },
    { label: "Option Two", value: "2" },
  ];

  test("renders with placeholder and trigger", () => {
    render(
      <CustomSelect
        value=""
        onChange={() => {}}
        options={options}
        placeholder="Select an option"
        testIdPrefix="test"
      />,
    );

    const trigger = screen.getByTestId("test-trigger");
    const value = screen.getByTestId("test-value");

    expect(trigger).toBeInTheDocument();
    expect(value).toHaveTextContent("Select an option");
  });

  test("renders options in content", async () => {
    const user = userEvent.setup();
    render(
      <CustomSelect
        value=""
        onChange={() => {}}
        options={options}
        testIdPrefix="test"
      />,
    );

    const trigger = screen.getByTestId("test-trigger");
    await user.click(trigger); // open dropdown

    const optionOne = await screen.findByTestId("test-option-1");
    const optionTwo = await screen.findByTestId("test-option-2");

    expect(optionOne).toBeInTheDocument();
    expect(optionOne).toHaveTextContent("Option One");
    expect(optionTwo).toBeInTheDocument();
    expect(optionTwo).toHaveTextContent("Option Two");
  });

  test("calls onChange when an option is selected", async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();

    render(
      <CustomSelect
        value=""
        onChange={handleChange}
        options={options}
        testIdPrefix="test"
        contentClassName="custom-content"
      />,
    );

    const trigger = screen.getByTestId("test-trigger");
    await user.click(trigger);

    const content = screen.getByTestId("test-content");
    expect(content).toHaveClass("custom-content");

    const optionTwo = screen.getByTestId("test-option-2");
    await user.click(optionTwo);
    expect(handleChange).toHaveBeenCalledWith("2");
  });

  test("applies custom trigger and content classNames", async () => {
    const user = userEvent.setup();
    render(
      <CustomSelect
        value=""
        onChange={() => {}}
        options={options}
        triggerClassName="custom-trigger"
        contentClassName="custom-content"
        testIdPrefix="test"
      />,
    );

    const trigger = screen.getByTestId("test-trigger");
    expect(trigger).toHaveClass("custom-trigger");

    // open dropdown to render content in portal
    await user.click(trigger);

    const content = await screen.findByTestId("test-content");
    expect(content).toHaveClass("custom-content");
  });
});
