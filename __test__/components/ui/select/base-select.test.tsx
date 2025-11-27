import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectScrollUpButton,
  SelectScrollDownButton,
  SelectSeparator,
} from "@/components/ui/select/base-select";

jest.mock("@/assets/icons/dashboardIcons", () => ({
  ChevronDown: () => <div data-testid="chevron-down" />,
  ChevronUp: () => <div data-testid="chevron-up" />,
}));

describe("Custom Select Components", () => {
  it("renders SelectTrigger with children and default class", () => {
    render(
      <Select>
        <SelectTrigger>Trigger Text</SelectTrigger>
      </Select>,
    );
    const trigger = screen.getByTestId("custom-select");
    expect(trigger).toBeInTheDocument();
    expect(trigger).toHaveTextContent("Trigger Text");
  });

  it("applies custom className to SelectTrigger", () => {
    render(
      <Select>
        <SelectTrigger className="my-custom-class">Trigger</SelectTrigger>
      </Select>,
    );
    const trigger = screen.getByTestId("custom-select");
    expect(trigger).toHaveClass("my-custom-class");
  });

  it("renders SelectContent with children and popper position", () => {
    render(
      <Select>
        <SelectTrigger>Trigger</SelectTrigger>
        <SelectContent position="popper">Content Text</SelectContent>
      </Select>,
    );
    expect(screen.getByText("Content Text")).toBeInTheDocument();
    expect(screen.getByText("Content Text").parentElement).toHaveClass(
      "relative z-[999]",
    );
  });

  it("renders SelectItem with children and applies className", () => {
    render(
      <Select>
        <SelectTrigger>Trigger</SelectTrigger>
        <SelectContent>
          <SelectItem className="custom-item" value="">
            Option 1
          </SelectItem>
        </SelectContent>
      </Select>,
    );
    const item = screen.getByText("Option 1");
    expect(item).toBeInTheDocument();
    expect(item.parentElement).toHaveClass("custom-item");
  });

  it("renders SelectLabel with correct text", () => {
    render(
      <Select>
        <SelectLabel>Label Text</SelectLabel>
      </Select>,
    );
    expect(screen.getByText("Label Text")).toBeInTheDocument();
  });

  it("renders scroll buttons with icons", () => {
    render(
      <>
        <SelectScrollUpButton />
        <SelectScrollDownButton />
      </>,
    );
    expect(screen.getAllByTestId("chevron-up")[0]).toBeInTheDocument();
    expect(screen.getAllByTestId("chevron-down")[0]).toBeInTheDocument();
  });

  it("renders SelectSeparator with test id and className", () => {
    render(<SelectSeparator className="my-separator" />);
    const separator = screen.getByTestId("select-separator");
    expect(separator).toBeInTheDocument();
    expect(separator).toHaveClass("my-separator");
  });

  it("supports empty children without crashing", () => {
    render(
      <Select>
        <SelectTrigger />
        <SelectContent />
      </Select>,
    );
    const trigger = screen.getByTestId("custom-select");
    expect(trigger).toBeInTheDocument();
  });

  it("forwards ref to SelectTrigger", () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(
      <Select>
        <SelectTrigger ref={ref}>Trigger</SelectTrigger>
      </Select>,
    );
    expect(ref.current).not.toBeNull();
    expect(ref.current?.tagName).toBe("BUTTON");
  });

  it("handles click interactions and opens SelectContent", () => {
    render(
      <Select>
        <SelectTrigger>Trigger</SelectTrigger>
        <SelectContent>
          <SelectItem value="">Option 1</SelectItem>
        </SelectContent>
      </Select>,
    );
    const trigger = screen.getByTestId("custom-select");
    fireEvent.click(trigger);
    expect(screen.getByText("Option 1")).toBeInTheDocument();
  });

  it("handles click on SelectItem", () => {
    const handleValueChange = jest.fn();
    render(
      <Select onValueChange={handleValueChange}>
        <SelectTrigger>Trigger</SelectTrigger>
        <SelectContent>
          <SelectItem value="1">Option 1</SelectItem>
        </SelectContent>
      </Select>,
    );
    const trigger = screen.getByTestId("custom-select");
    fireEvent.click(trigger);
    fireEvent.click(screen.getByText("Option 1"));
    expect(handleValueChange).toHaveBeenCalled();
  });

  it("applies disabled styles correctly", () => {
    render(
      <Select>
        <SelectTrigger disabled>Trigger</SelectTrigger>
      </Select>,
    );
    const trigger = screen.getByTestId("custom-select");
    expect(trigger).toHaveAttribute("disabled");
  });

  it("renders multiple SelectItem components and supports grouping", () => {
    render(
      <Select>
        <SelectContent>
          <SelectItem value="1">Option 1</SelectItem>
          <SelectItem value="2">Option 2</SelectItem>
        </SelectContent>
      </Select>,
    );
    expect(screen.getByText("Option 1")).toBeInTheDocument();
    expect(screen.getByText("Option 2")).toBeInTheDocument();
  });

  it("renders SelectContent portal children properly", () => {
    render(
      <Select>
        <SelectTrigger>Trigger</SelectTrigger>
        <SelectContent>Portal Content</SelectContent>
      </Select>,
    );
    expect(screen.getByText("Portal Content")).toBeInTheDocument();
  });

  it("supports custom position prop in SelectContent", () => {
    render(
      <Select>
        <SelectContent position="popper">Content</SelectContent>
      </Select>,
    );
    expect(screen.getByText("Content")).toBeInTheDocument();
  });
});
