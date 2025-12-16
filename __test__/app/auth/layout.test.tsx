/* eslint-disable @next/next/no-img-element */
import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Layout from "@/app/auth/(super-admin)/layout";

// Mock next-themes
const mockUseTheme = jest.fn();
jest.mock("next-themes", () => ({
  useTheme: () => mockUseTheme(),
}));

// Mock next/navigation
const mockPush = jest.fn();
const mockBack = jest.fn();
const mockUsePathname = jest.fn();
const mockUseRouter = jest.fn();

jest.mock("next/navigation", () => ({
  usePathname: () => mockUsePathname(),
  useRouter: () => mockUseRouter(),
}));

// Mock next/image
jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: object) => {
    return <img {...props} />;
  },
}));

// Mock icons
jest.mock("@/assets/icons/authIcons", () => ({
  LoginIcon: () => <div data-testid="login-icon">LoginIcon</div>,
}));

jest.mock("@/assets/icons/dashboardIcons", () => ({
  BackIcon: () => <div data-testid="back-icon">BackIcon</div>,
}));

describe("Auth Layout", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseTheme.mockReturnValue({ theme: "light" });
    mockUsePathname.mockReturnValue("/auth/signup");
    mockUseRouter.mockReturnValue({
      push: mockPush,
      back: mockBack,
    });
  });

  describe("Rendering", () => {
    it("renders the layout with children", () => {
      render(
        <Layout>
          <div data-testid="test-child">Test Content</div>
        </Layout>,
      );

      expect(screen.getByTestId("test-child")).toBeInTheDocument();
      expect(screen.getByTestId("test-child")).toHaveTextContent(
        "Test Content",
      );
    });

    it("renders the login text section", () => {
      render(
        <Layout>
          <div>Child</div>
        </Layout>,
      );

      expect(screen.getByText("Manage bank tenants")).toBeInTheDocument();
      expect(
        screen.getByText("Welcome to PayLens! Manage banks and merchants"),
      ).toBeInTheDocument();
    });

    it("renders the LoginIcon", () => {
      render(
        <Layout>
          <div>Child</div>
        </Layout>,
      );

      expect(screen.getByTestId("login-icon")).toBeInTheDocument();
    });

    it("renders the background image", () => {
      render(
        <Layout>
          <div>Child</div>
        </Layout>,
      );

      const bgImage = screen.getByAltText("login display");
      expect(bgImage).toBeInTheDocument();
      expect(bgImage).toHaveAttribute("src", "/images/auth-bg.svg");
    });
  });

  describe("Theme-based Logo", () => {
    it("renders light theme logo when theme is light", () => {
      mockUseTheme.mockReturnValue({ theme: "light" });

      render(
        <Layout>
          <div>Child</div>
        </Layout>,
      );

      const logo = screen.getByAltText("Interswitch logo");
      expect(logo).toBeInTheDocument();
      expect(logo).toHaveAttribute("src", "/brand/interswitch-logo.svg");
    });

    it("renders dark theme logo when theme is dark", () => {
      mockUseTheme.mockReturnValue({ theme: "dark" });

      render(
        <Layout>
          <div>Child</div>
        </Layout>,
      );

      const logo = screen.getByAltText("Interswitch logo");
      expect(logo).toBeInTheDocument();
      expect(logo).toHaveAttribute("src", "/brand/interswitch-logo-dark.svg");
    });

    it("uses light logo as fallback when theme is undefined", () => {
      mockUseTheme.mockReturnValue({ theme: undefined });

      render(
        <Layout>
          <div>Child</div>
        </Layout>,
      );

      const logo = screen.getByAltText("Interswitch logo");
      expect(logo).toHaveAttribute("src", "/brand/interswitch-logo.svg");
    });
  });

  describe("Back Button Visibility", () => {
    it("hides back button on /auth/login page", () => {
      mockUsePathname.mockReturnValue("/auth/login");

      render(
        <Layout>
          <div>Child</div>
        </Layout>,
      );

      expect(screen.queryByTestId("back-icon")).not.toBeInTheDocument();
    });

    it("shows back button on other auth pages", () => {
      mockUsePathname.mockReturnValue("/auth/signup");

      render(
        <Layout>
          <div>Child</div>
        </Layout>,
      );

      expect(screen.getByTestId("back-icon")).toBeInTheDocument();
    });

    it("shows back button on /auth/forgot-password", () => {
      mockUsePathname.mockReturnValue("/auth/forgot-password");

      render(
        <Layout>
          <div>Child</div>
        </Layout>,
      );

      expect(screen.getByTestId("back-icon")).toBeInTheDocument();
    });

    it("shows back button on /auth/reset-password", () => {
      mockUsePathname.mockReturnValue("/auth/reset-password");

      render(
        <Layout>
          <div>Child</div>
        </Layout>,
      );

      expect(screen.getByTestId("back-icon")).toBeInTheDocument();
    });
  });

  describe("Back Button Functionality", () => {
    it("calls router.back() when back button is clicked", () => {
      mockUsePathname.mockReturnValue("/auth/signup");

      render(
        <Layout>
          <div>Child</div>
        </Layout>,
      );

      const backButton = screen.getByRole("button");
      fireEvent.click(backButton);

      expect(mockBack).toHaveBeenCalledTimes(1);
    });

    it("does not render back button element on login page", () => {
      mockUsePathname.mockReturnValue("/auth/login");

      render(
        <Layout>
          <div>Child</div>
        </Layout>,
      );

      const buttons = screen.queryAllByRole("button");
      expect(buttons).toHaveLength(0);
    });
  });

  describe("Layout Structure", () => {
    it("has correct responsive layout classes", () => {
      const { container } = render(
        <Layout>
          <div>Child</div>
        </Layout>,
      );

      const mainContainer = container.firstChild;
      expect(mainContainer).toHaveClass(
        "flex",
        "flex-col",
        "md:flex-row",
        "w-full",
        "min-h-screen",
      );
    });

    it("renders two main sections (left and right)", () => {
      const { container } = render(
        <Layout>
          <div>Child</div>
        </Layout>,
      );

      // Check for the left section with background
      const bgImage = screen.getByAltText("login display");
      expect(bgImage).toBeInTheDocument();

      // Check for the right section with content
      const logo = screen.getByAltText("Interswitch logo");
      expect(logo).toBeInTheDocument();
    });
  });

  describe("Children Rendering", () => {
    it("renders multiple children", () => {
      render(
        <Layout>
          <div data-testid="child-1">First Child</div>
          <div data-testid="child-2">Second Child</div>
        </Layout>,
      );

      expect(screen.getByTestId("child-1")).toBeInTheDocument();
      expect(screen.getByTestId("child-2")).toBeInTheDocument();
    });

    it("renders complex nested children", () => {
      render(
        <Layout>
          <form data-testid="test-form">
            <input type="text" placeholder="Email" />
            <button type="submit">Submit</button>
          </form>
        </Layout>,
      );

      expect(screen.getByTestId("test-form")).toBeInTheDocument();
      expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
      expect(screen.getByText("Submit")).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("has proper alt text for images", () => {
      render(
        <Layout>
          <div>Child</div>
        </Layout>,
      );

      expect(screen.getByAltText("login display")).toBeInTheDocument();
      expect(screen.getByAltText("Interswitch logo")).toBeInTheDocument();
    });

    it("back button is keyboard accessible", () => {
      mockUsePathname.mockReturnValue("/auth/signup");

      render(
        <Layout>
          <div>Child</div>
        </Layout>,
      );

      const backButton = screen.getByRole("button");
      expect(backButton).toBeInTheDocument();

      // Simulate keyboard interaction
      backButton.focus();
      expect(document.activeElement).toBe(backButton);
    });
  });
});
