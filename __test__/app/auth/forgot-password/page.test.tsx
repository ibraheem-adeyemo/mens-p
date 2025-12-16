import "@testing-library/jest-dom";
import React from "react";
import { render, screen } from "@testing-library/react";
import ForgotPasswordPage from "@/app/auth/(super-admin)/forgot-password/page";

// Mock the EmailSent component
jest.mock("@/components/forms/forms/EmailSent", () => ({
  __esModule: true,
  default: () => (
    <div data-testid="email-sent-component">Email Sent Component</div>
  ),
}));

// Mock the ForgotPasswordForm component
jest.mock("@/components/forms/forms/ForgotPasswordForm", () => ({
  ForgotPasswordForm: () => (
    <div data-testid="forgot-password-form">Forgot Password Form</div>
  ),
}));

// Mock constants
jest.mock("@/constants/constants", () => ({
  constants: {
    FORGOT_PASSWORD: "FORGOT_PASSWORD",
    SENT_EMAIL: "SENT_EMAIL",
  },
}));

describe("ForgotPasswordPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Initial Render", () => {
    it("renders the forgot password page", () => {
      render(<ForgotPasswordPage />);

      expect(screen.getByText("Forgot Password?")).toBeInTheDocument();
    });

    it("displays the forgot password heading", () => {
      render(<ForgotPasswordPage />);

      const heading = screen.getByRole("heading", { name: /forgot password/i });
      expect(heading).toBeInTheDocument();
      expect(heading).toHaveClass("font-averta", "font-semibold");
    });

    it("displays the reset link description text", () => {
      render(<ForgotPasswordPage />);

      expect(
        screen.getByText(
          "A reset link will be sent to your registered email address.",
        ),
      ).toBeInTheDocument();
    });

    it("renders the ForgotPasswordForm component by default", () => {
      render(<ForgotPasswordPage />);

      expect(screen.getByTestId("forgot-password-form")).toBeInTheDocument();
    });

    it("does not render EmailSent component initially", () => {
      render(<ForgotPasswordPage />);

      expect(
        screen.queryByTestId("email-sent-component"),
      ).not.toBeInTheDocument();
    });
  });

  describe("Component Structure", () => {
    it("has correct heading structure with proper classes", () => {
      render(<ForgotPasswordPage />);

      const heading = screen.getByRole("heading", { name: /forgot password/i });
      expect(heading.tagName).toBe("H4");
      expect(heading).toHaveClass(
        "font-averta",
        "font-semibold",
        "leading-[100%]",
        "mb-[8px]",
      );
    });

    it("wraps content in correct div structure", () => {
      const { container } = render(<ForgotPasswordPage />);

      const mainDiv = container.firstChild;
      expect(mainDiv).toBeInTheDocument();
      expect(mainDiv?.firstChild).toBeInTheDocument();
    });

    it("has proper spacing between heading and description", () => {
      render(<ForgotPasswordPage />);

      const heading = screen.getByRole("heading", { name: /forgot password/i });
      expect(heading).toHaveClass("mb-[8px]");
    });

    it("has proper margin bottom on header section", () => {
      const { container } = render(<ForgotPasswordPage />);

      const headerSection = container.querySelector(".mb-\\[24px\\]");
      expect(headerSection).toBeInTheDocument();
    });
  });

  describe("State Management", () => {
    it("initializes with FORGOT_PASSWORD state", () => {
      render(<ForgotPasswordPage />);

      // Should show forgot password content
      expect(screen.getByText("Forgot Password?")).toBeInTheDocument();
      expect(screen.getByTestId("forgot-password-form")).toBeInTheDocument();
    });

    it("renders null for invalid state", () => {
      // Mock constants with an invalid default
      jest
        .spyOn(React, "useState")
        .mockImplementationOnce(() => ["INVALID_STATE", jest.fn()]);

      const { container } = render(<ForgotPasswordPage />);

      // Should not render forgot password or email sent
      expect(screen.queryByText("Forgot Password?")).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("forgot-password-form"),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("email-sent-component"),
      ).not.toBeInTheDocument();
    });
  });

  describe("Component Switching Logic", () => {
    it("can render ForgotPswd component", () => {
      render(<ForgotPasswordPage />);

      expect(screen.getByText("Forgot Password?")).toBeInTheDocument();
      expect(screen.getByTestId("forgot-password-form")).toBeInTheDocument();
    });

    it("renders ForgotPasswordForm within ForgotPswd component", () => {
      render(<ForgotPasswordPage />);

      const form = screen.getByTestId("forgot-password-form");
      expect(form).toBeInTheDocument();
      expect(form).toHaveTextContent("Forgot Password Form");
    });
  });

  describe("Text Content", () => {
    it("displays correct heading text", () => {
      render(<ForgotPasswordPage />);

      expect(screen.getByText("Forgot Password?")).toBeInTheDocument();
    });

    it("displays correct description text", () => {
      render(<ForgotPasswordPage />);

      const description = screen.getByText(
        "A reset link will be sent to your registered email address.",
      );
      expect(description).toBeInTheDocument();
    });

    it("renders text in correct order", () => {
      const { container } = render(<ForgotPasswordPage />);

      const text = container.textContent;
      const headingIndex = text?.indexOf("Forgot Password?") ?? -1;
      const descriptionIndex = text?.indexOf("A reset link will be sent") ?? -1;

      expect(headingIndex).toBeLessThan(descriptionIndex);
    });
  });

  describe("Responsive Design Classes", () => {
    it("has responsive font size on heading", () => {
      render(<ForgotPasswordPage />);

      const heading = screen.getByRole("heading", { name: /forgot password/i });
      expect(heading).toHaveClass("text-[clamp(20px,4vw,30px)]");
    });

    it("applies Averta font family", () => {
      render(<ForgotPasswordPage />);

      const heading = screen.getByRole("heading", { name: /forgot password/i });
      expect(heading).toHaveClass("font-averta");
    });
  });

  describe("Constants Integration", () => {
    it("uses constants.FORGOT_PASSWORD for initial state", () => {
      render(<ForgotPasswordPage />);

      // Verify the component using FORGOT_PASSWORD constant is rendered
      expect(screen.getByTestId("forgot-password-form")).toBeInTheDocument();
    });

    it("switch statement handles constants.FORGOT_PASSWORD", () => {
      render(<ForgotPasswordPage />);

      expect(screen.getByText("Forgot Password?")).toBeInTheDocument();
      expect(screen.getByTestId("forgot-password-form")).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("has proper heading hierarchy", () => {
      render(<ForgotPasswordPage />);

      const heading = screen.getByRole("heading", { level: 4 });
      expect(heading).toBeInTheDocument();
      expect(heading).toHaveTextContent("Forgot Password?");
    });

    it("description text is readable", () => {
      render(<ForgotPasswordPage />);

      const description = screen.getByText(
        /a reset link will be sent to your registered email address/i,
      );
      expect(description).toBeVisible();
    });
  });

  describe("Edge Cases", () => {
    it("handles rendering with no errors", () => {
      expect(() => render(<ForgotPasswordPage />)).not.toThrow();
    });

    it("renders correctly when remounted", () => {
      const { unmount } = render(<ForgotPasswordPage />);
      unmount();

      render(<ForgotPasswordPage />);
      expect(screen.getByText("Forgot Password?")).toBeInTheDocument();
    });

    it("maintains state isolation between instances", () => {
      const { unmount: unmount1 } = render(<ForgotPasswordPage />);
      expect(screen.getByTestId("forgot-password-form")).toBeInTheDocument();
      unmount1();

      const { unmount: unmount2 } = render(<ForgotPasswordPage />);
      expect(screen.getByTestId("forgot-password-form")).toBeInTheDocument();
      unmount2();
    });
  });

  describe("Component Composition", () => {
    it("ForgotPswd sub-component includes heading and form", () => {
      render(<ForgotPasswordPage />);

      expect(screen.getByText("Forgot Password?")).toBeInTheDocument();
      expect(screen.getByTestId("forgot-password-form")).toBeInTheDocument();
    });

    it("renders form below the description text", () => {
      const { container } = render(<ForgotPasswordPage />);

      const text = container.textContent;
      const descriptionIndex = text?.indexOf("A reset link will be sent") ?? -1;
      const formIndex = text?.indexOf("Forgot Password Form") ?? -1;

      expect(descriptionIndex).toBeLessThan(formIndex);
    });
  });
});
