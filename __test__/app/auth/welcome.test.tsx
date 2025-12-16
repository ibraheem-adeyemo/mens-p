import { render, screen } from "@testing-library/react";
import LoginPage from "@/app/auth/(super-admin)/login/page";
import React from "react";

// Mock the child components and icons
jest.mock("@/components/forms/forms/welcome-back-form", () => ({
  __esModule: true, // mark as ES module
  default: () => <div data-testid="welcome-back-form" />,
}));

jest.mock("@/assets/icons/authIcons", () => ({
  __esModule: true,
  AuthAvarterIcon: () => <div data-testid="auth-avatar-icon" />,
}));

describe("LoginPage", () => {
  test("renders welcome text, avatar icon, and form", () => {
    render(<LoginPage />);

    // Avatar icon
    expect(screen.getByTestId("auth-avatar-icon")).toBeInTheDocument();

    // Welcome text
    expect(screen.getByText("Welcome Back, Seun!")).toBeInTheDocument();

    // "Change your details" span
    expect(screen.getByText("Change your details")).toBeInTheDocument();

    // WelcomeBackForm
    expect(screen.getByTestId("welcome-back-form")).toBeInTheDocument();
  });
});
