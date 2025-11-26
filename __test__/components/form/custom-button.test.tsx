import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Button from "@/components/forms/custom-button";
import { CustomButtonProps } from "@/types/components";

// Mock the Spinner component
jest.mock("@/components/forms/custom-spinner", () => ({
  __esModule: true,
  default: () => <div data-testid="spinner">Loading...</div>,
}));

describe("Custom Button Component", () => {
  const defaultProps: CustomButtonProps = {
    text: "Click Me",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Basic Rendering", () => {
    it("renders button with text", () => {
      render(<Button {...defaultProps} />);

      const button = screen.getByTestId("custom-button");
      expect(button).toBeInTheDocument();
      expect(button).toHaveTextContent("Click Me");
    });

    it("renders as a button element", () => {
      render(<Button {...defaultProps} />);

      const button = screen.getByTestId("custom-button");
      expect(button.tagName).toBe("BUTTON");
    });

    it("applies default CSS classes", () => {
      render(<Button {...defaultProps} />);

      const button = screen.getByTestId("custom-button");
      expect(button).toHaveClass(
        "bg-button-primary-fill-enabled",
        "text-button-primary-label-all",
        "w-full",
        "rounded",
        "px-8",
        "py-4",
      );
    });

    it("has cursor-pointer by default", () => {
      render(<Button {...defaultProps} />);

      const button = screen.getByTestId("custom-button");
      expect(button).toHaveClass("cursor-pointer");
    });
  });

  describe("Loading State", () => {
    it("shows spinner when isLoading is true", () => {
      render(<Button {...defaultProps} isLoading={true} />);

      expect(screen.getByTestId("spinner")).toBeInTheDocument();
      expect(screen.queryByText("Click Me")).not.toBeInTheDocument();
    });

    it("disables button when isLoading is true", () => {
      render(<Button {...defaultProps} isLoading={true} />);

      const button = screen.getByTestId("custom-button");
      expect(button).toBeDisabled();
    });

    it("does not show spinner when isLoading is false", () => {
      render(<Button {...defaultProps} isLoading={false} />);

      expect(screen.queryByTestId("spinner")).not.toBeInTheDocument();
      expect(screen.getByText("Click Me")).toBeInTheDocument();
    });

    it("prioritizes spinner over text and icons when loading", () => {
      render(
        <Button
          {...defaultProps}
          isLoading={true}
          leftIcon={<span data-testid="left-icon">Icon</span>}
        />,
      );

      expect(screen.getByTestId("spinner")).toBeInTheDocument();
      expect(screen.queryByTestId("left-icon")).not.toBeInTheDocument();
      expect(screen.queryByText("Click Me")).not.toBeInTheDocument();
    });
  });

  describe("Disabled State", () => {
    it("disables button when disabled prop is true", () => {
      render(<Button {...defaultProps} disabled={true} />);

      const button = screen.getByTestId("custom-button");
      expect(button).toBeDisabled();
    });

    it("applies opacity-50 class when disabled", () => {
      render(<Button {...defaultProps} disabled={true} />);

      const button = screen.getByTestId("custom-button");
      expect(button).toHaveClass("opacity-50");
    });

    it("changes cursor to default when disabled", () => {
      render(<Button {...defaultProps} disabled={true} />);

      const button = screen.getByTestId("custom-button");
      expect(button).toHaveClass("cursor-default");
      expect(button).not.toHaveClass("cursor-pointer");
    });

    it("does not apply opacity when not disabled", () => {
      render(<Button {...defaultProps} disabled={false} />);

      const button = screen.getByTestId("custom-button");
      expect(button).not.toHaveClass("opacity-50");
    });

    it("is not disabled by default", () => {
      render(<Button {...defaultProps} />);

      const button = screen.getByTestId("custom-button");
      expect(button).not.toBeDisabled();
    });
  });

  describe("Icons", () => {
    it("renders left icon with text", () => {
      const leftIcon = <span data-testid="left-icon">📧</span>;
      render(<Button {...defaultProps} leftIcon={leftIcon} />);

      expect(screen.getByTestId("left-icon")).toBeInTheDocument();
      expect(screen.getByText("Click Me")).toBeInTheDocument();
    });

    it("renders right icon with text", () => {
      const rightIcon = <span data-testid="right-icon">→</span>;
      render(<Button {...defaultProps} rightIcon={rightIcon} />);

      expect(screen.getByTestId("right-icon")).toBeInTheDocument();
      expect(screen.getByText("Click Me")).toBeInTheDocument();
    });

    it("renders both left and right icons", () => {
      const leftIcon = <span data-testid="left-icon">📧</span>;
      const rightIcon = <span data-testid="right-icon">→</span>;

      render(
        <Button {...defaultProps} leftIcon={leftIcon} rightIcon={rightIcon} />,
      );

      expect(screen.getByTestId("left-icon")).toBeInTheDocument();
      expect(screen.getByTestId("right-icon")).toBeInTheDocument();
      expect(screen.getByText("Click Me")).toBeInTheDocument();
    });

    it("applies flex layout for left icon", () => {
      const leftIcon = <span data-testid="left-icon">📧</span>;
      render(<Button {...defaultProps} leftIcon={leftIcon} />);

      const iconContainer = screen.getByTestId("left-icon").parentElement;
      expect(iconContainer).toHaveClass(
        "flex",
        "flex-row",
        "items-center",
        "justify-center",
        "space-x-2",
      );
    });

    it("renders text only when no icons provided", () => {
      render(<Button {...defaultProps} />);

      const button = screen.getByTestId("custom-button");
      expect(button).toHaveTextContent("Click Me");
      expect(button.querySelector("span")).not.toBeInTheDocument();
    });
  });

  describe("Custom Classes", () => {
    it("applies custom className", () => {
      render(<Button {...defaultProps} className="custom-class" />);

      const button = screen.getByTestId("custom-button");
      expect(button).toHaveClass("custom-class");
    });

    it("merges custom className with default classes", () => {
      render(
        <Button {...defaultProps} className="custom-class another-class" />,
      );

      const button = screen.getByTestId("custom-button");
      expect(button).toHaveClass("custom-class", "another-class");
      expect(button).toHaveClass("bg-button-primary-fill-enabled");
    });

    it("works without custom className", () => {
      render(<Button {...defaultProps} />);

      const button = screen.getByTestId("custom-button");
      expect(button).toHaveClass("bg-button-primary-fill-enabled");
    });
  });

  describe("Button Props", () => {
    it("passes through onClick handler", () => {
      const handleClick = jest.fn();
      render(<Button {...defaultProps} onClick={handleClick} />);

      const button = screen.getByTestId("custom-button");
      fireEvent.click(button);

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("does not trigger onClick when disabled", () => {
      const handleClick = jest.fn();
      render(
        <Button {...defaultProps} disabled={true} onClick={handleClick} />,
      );

      const button = screen.getByTestId("custom-button");
      fireEvent.click(button);

      expect(handleClick).not.toHaveBeenCalled();
    });

    it("does not trigger onClick when loading", () => {
      const handleClick = jest.fn();
      render(
        <Button {...defaultProps} isLoading={true} onClick={handleClick} />,
      );

      const button = screen.getByTestId("custom-button");
      fireEvent.click(button);

      expect(handleClick).not.toHaveBeenCalled();
    });

    it("passes through type attribute", () => {
      render(<Button {...defaultProps} type="submit" />);

      const button = screen.getByTestId("custom-button");
      expect(button).toHaveAttribute("type", "submit");
    });

    it("passes through aria-label", () => {
      render(<Button {...defaultProps} aria-label="Custom Label" />);

      const button = screen.getByTestId("custom-button");
      expect(button).toHaveAttribute("aria-label", "Custom Label");
    });

    it("passes through data attributes", () => {
      render(<Button {...defaultProps} data-custom="value" />);

      const button = screen.getByTestId("custom-button");
      expect(button).toHaveAttribute("data-custom", "value");
    });
  });

  describe("Complex Scenarios", () => {
    it("handles disabled and loading together (disabled takes precedence for styling)", () => {
      render(<Button {...defaultProps} disabled={true} isLoading={true} />);

      const button = screen.getByTestId("custom-button");
      expect(button).toBeDisabled();
      expect(button).toHaveClass("opacity-50", "cursor-default");
      expect(screen.getByTestId("spinner")).toBeInTheDocument();
    });

    it("renders complex content with all props", () => {
      const handleClick = jest.fn();
      const leftIcon = <span data-testid="left-icon">📧</span>;
      const rightIcon = <span data-testid="right-icon">→</span>;

      render(
        <Button
          text="Submit Form"
          leftIcon={leftIcon}
          rightIcon={rightIcon}
          onClick={handleClick}
          className="custom-submit"
          type="submit"
        />,
      );

      const button = screen.getByTestId("custom-button");
      expect(button).toHaveClass("custom-submit");
      expect(button).toHaveAttribute("type", "submit");
      expect(screen.getByTestId("left-icon")).toBeInTheDocument();
      expect(screen.getByTestId("right-icon")).toBeInTheDocument();
      expect(screen.getByText("Submit Form")).toBeInTheDocument();

      fireEvent.click(button);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("transitions from loading to normal state", () => {
      const { rerender } = render(
        <Button {...defaultProps} isLoading={true} />,
      );

      expect(screen.getByTestId("spinner")).toBeInTheDocument();
      expect(screen.queryByText("Click Me")).not.toBeInTheDocument();

      rerender(<Button {...defaultProps} isLoading={false} />);

      expect(screen.queryByTestId("spinner")).not.toBeInTheDocument();
      expect(screen.getByText("Click Me")).toBeInTheDocument();
    });

    it("handles empty text gracefully", () => {
      render(<Button text="" />);

      const button = screen.getByTestId("custom-button");
      expect(button).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("is keyboard accessible when not disabled", () => {
      const handleClick = jest.fn();
      render(<Button {...defaultProps} onClick={handleClick} />);

      const button = screen.getByTestId("custom-button");
      button.focus();

      expect(document.activeElement).toBe(button);

      fireEvent.keyDown(button, { key: "Enter" });
      // Note: fireEvent.keyDown doesn't trigger onClick for buttons
      // but we verify it's focusable
    });

    it("prevents interaction when disabled", () => {
      render(<Button {...defaultProps} disabled={true} />);

      const button = screen.getByTestId("custom-button");
      expect(button).toHaveAttribute("disabled");
    });

    it("can have custom aria attributes", () => {
      render(
        <Button
          {...defaultProps}
          aria-label="Submit button"
          aria-describedby="button-description"
        />,
      );

      const button = screen.getByTestId("custom-button");
      expect(button).toHaveAttribute("aria-label", "Submit button");
      expect(button).toHaveAttribute("aria-describedby", "button-description");
    });
  });

  describe("Edge Cases", () => {
    it("handles undefined props gracefully", () => {
      expect(() =>
        render(
          <Button text="Test" leftIcon={undefined} rightIcon={undefined} />,
        ),
      ).not.toThrow();
    });

    it("handles null values", () => {
      expect(() =>
        render(
          <Button text="Test" className={undefined} disabled={undefined} />,
        ),
      ).not.toThrow();
    });

    it("remounts without errors", () => {
      const { unmount } = render(<Button {...defaultProps} />);
      unmount();

      expect(() => render(<Button {...defaultProps} />)).not.toThrow();
    });
  });
});
