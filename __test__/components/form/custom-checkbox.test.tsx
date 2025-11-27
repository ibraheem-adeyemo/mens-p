import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import CheckBox from "@/components/forms/custom-checkbox"; // adjust path if needed

describe("CheckBox Component", () => {
  const labelText = "Accept Terms";
  const id = "terms-checkbox";

  describe("Initial Render", () => {
    it("renders the checkbox container", () => {
      render(
        <CheckBox checked={false} onChange={() => {}} label={labelText} />,
      );
      const container = screen.getByTestId("custom-checkbox");
      expect(container).toBeInTheDocument();
      expect(container).toHaveClass("flex", "items-center", "gap-2");
    });

    it("renders label correctly", () => {
      render(
        <CheckBox checked={false} onChange={() => {}} label={labelText} />,
      );
      const label = screen.getByText(labelText);
      expect(label).toBeInTheDocument();
      expect(label.tagName).toBe("LABEL");
      expect(label).toHaveClass("text-text-secondary", "text-left", "text-sm");
    });

    it("applies custom className to the checkbox root", () => {
      render(
        <CheckBox
          checked={false}
          onChange={() => {}}
          label={labelText}
          className="custom-class"
        />,
      );
      const checkboxRoot = screen.getByRole("checkbox");
      expect(checkboxRoot).toHaveClass("custom-class");
    });

    it("renders unchecked by default", () => {
      render(
        <CheckBox checked={false} onChange={() => {}} label={labelText} />,
      );
      const checkboxRoot = screen.getByRole("checkbox");
      expect(checkboxRoot).not.toHaveAttribute("data-state", "checked");
    });

    it("renders checked state when checked prop is true", () => {
      render(<CheckBox checked={true} onChange={() => {}} label={labelText} />);
      const checkboxRoot = screen.getByRole("checkbox");
      expect(checkboxRoot).toHaveAttribute("data-state", "checked");
    });
  });

  describe("Interaction", () => {
    it("calls onChange handler when clicked", () => {
      const handleChange = jest.fn();
      render(
        <CheckBox checked={false} onChange={handleChange} label={labelText} />,
      );
      const checkboxRoot = screen.getByRole("checkbox");
      fireEvent.click(checkboxRoot);
      expect(handleChange).toHaveBeenCalledTimes(1);
    });

    it("toggles checked state visually when clicked", () => {
      let checked = false;
      const handleChange = jest.fn(() => (checked = !checked));
      render(
        <CheckBox
          checked={checked}
          onChange={handleChange}
          label={labelText}
        />,
      );
      const checkboxRoot = screen.getByRole("checkbox");
      fireEvent.click(checkboxRoot);
      expect(handleChange).toHaveBeenCalled();
      // Re-render with updated checked state
      render(
        <CheckBox
          checked={checked}
          onChange={handleChange}
          label={labelText}
        />,
      );
      const updatedCheckbox = screen.getByRole("checkbox");
      expect(updatedCheckbox).toHaveAttribute("data-state", "checked");
    });
  });

  describe("Label & Accessibility", () => {
    it("renders label text correctly", () => {
      render(
        <CheckBox checked={false} onChange={() => {}} label={labelText} />,
      );
      expect(screen.getByText(labelText)).toBeVisible();
    });

    it("checkbox is focusable", () => {
      render(
        <CheckBox checked={false} onChange={() => {}} label={labelText} />,
      );
      const checkboxRoot = screen.getByRole("checkbox");
      checkboxRoot.focus();
      expect(checkboxRoot).toHaveFocus();
    });

    it("allows clicking label to trigger onChange", () => {
      const handleChange = jest.fn();
      render(
        <CheckBox checked={false} onChange={handleChange} label={labelText} />,
      );
      const label = screen.getByText(labelText);
      fireEvent.click(label);
      expect(handleChange).toHaveBeenCalledTimes(1);
    });
  });

  describe("Edge Cases", () => {
    it("renders without optional id prop", () => {
      expect(() =>
        render(
          <CheckBox checked={false} onChange={() => {}} label={labelText} />,
        ),
      ).not.toThrow();
    });

    it("renders correctly with empty label", () => {
      render(<CheckBox checked={false} onChange={() => {}} label="" />);

      // Find the checkbox container
      const container = screen.getByTestId("custom-checkbox");
      expect(container).toBeInTheDocument();

      // Check that the label element exists
      const label = container.querySelector("label");
      expect(label).toBeInTheDocument();

      // The label text should be empty
      expect(label?.textContent).toBe("");
    });

    it("renders multiple instances independently", () => {
      const handleChange1 = jest.fn();
      const handleChange2 = jest.fn();
      render(
        <>
          <CheckBox checked={false} onChange={handleChange1} label="One" />
          <CheckBox checked={true} onChange={handleChange2} label="Two" />
        </>,
      );

      const checkboxes = screen.getAllByRole("checkbox");
      expect(checkboxes.length).toBe(2);
      fireEvent.click(checkboxes[0]);
      expect(handleChange1).toHaveBeenCalledTimes(1);
      expect(handleChange2).not.toHaveBeenCalled();
    });

    it("remounts correctly without state leakage", () => {
      const { unmount } = render(
        <CheckBox checked={false} onChange={() => {}} label={labelText} />,
      );
      unmount();
      render(<CheckBox checked={true} onChange={() => {}} label={labelText} />);
      const checkbox = screen.getByRole("checkbox");
      expect(checkbox).toHaveAttribute("data-state", "checked");
    });

    it("renders SVG indicator inside checkbox", () => {
      render(<CheckBox checked={true} onChange={() => {}} label={labelText} />);
      const svg = screen.getByTestId("custom-checkbox").querySelector("svg");
      expect(svg).toBeInTheDocument();
    });
  });

  describe("CSS & Styling", () => {
    it("applies default Tailwind classes to checkbox", () => {
      render(
        <CheckBox checked={false} onChange={() => {}} label={labelText} />,
      );
      const checkboxRoot = screen.getByRole("checkbox");
      expect(checkboxRoot).toHaveClass(
        "flex",
        "h-5",
        "w-5",
        "items-center",
        "justify-center",
        "rounded-sm",
        "border",
        "border-gray-400",
        "data-[state=checked]:border-button-primary-fill-active",
        "data-[state=checked]:bg-button-primary-fill-active",
      );
    });
  });
});
