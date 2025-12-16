import React from "react";
import { render, screen } from "@testing-library/react";
import LoginPage from "@/app/auth/(super-admin)/login/page";

// --- Mock LoginForm to isolate LoginPage ---
jest.mock("@/components/forms/forms/LoginForm", () => ({
  LoginForm: () => <div data-testid="login-form" />,
}));

describe("LoginPage", () => {
  it("renders the heading and description", () => {
    render(<LoginPage />);

    // Heading
    expect(
      screen.getByRole("heading", { name: /log in/i }),
    ).toBeInTheDocument();

    // Paragraph
    expect(
      screen.getByText(/Welcome back! Enter your details to access dashboard/i),
    ).toBeInTheDocument();
  });

  it("renders the LoginForm component", () => {
    render(<LoginPage />);

    const loginForm = screen.getByTestId("login-form");
    expect(loginForm).toBeInTheDocument();
  });
});
