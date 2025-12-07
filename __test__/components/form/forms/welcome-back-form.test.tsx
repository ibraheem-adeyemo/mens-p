/* eslint-disable @typescript-eslint/no-require-imports */
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { WelcomeBackForm } from "@/components/forms/forms/welcome-back-form";
import { waitFor } from "@testing-library/react";

interface NextLinkProps {
  children: React.ReactElement;
  href: string;
}

interface onClickprops {
  onClick: () => void;
}
// Mock next/link
jest.mock("next/link", () => {
  return ({ children, href }: NextLinkProps) => <a href={href}>{children}</a>;
});

// Mock Eye icons (they're SVGs)
jest.mock("@/assets/icons/authIcons", () => ({
  EyeClosed: ({ onClick }: onClickprops) => (
    <button data-testid="eye-closed" onClick={onClick}>
      closed
    </button>
  ),
  EyeOpend: ({ onClick }: onClickprops) => (
    <button data-testid="eye-open" onClick={onClick}>
      open
    </button>
  ),
}));

// Mock useAuthForm
const updateLoginFormData = jest.fn();
const handleLoginSubmit = jest.fn();

jest.mock("@/components/hooks/useAuthForm", () => ({
  useAuthForm: jest.fn(),
}));

const mockUseAuthForm = require("@/components/hooks/useAuthForm")
  .useAuthForm as jest.Mock;

beforeEach(() => {
  jest.clearAllMocks();

  mockUseAuthForm.mockReturnValue({
    initialLoginValue: {
      password: "",
      rememberMe: false,
    },
    updateLoginFormData,
    handleLoginSubmit,
  });
});

describe("WelcomeBackForm Component", () => {
  test("renders password field and submit button", () => {
    render(<WelcomeBackForm />);

    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /log in/i })).toBeInTheDocument();
  });

  test("renders Forgot Password link with correct URL", () => {
    render(<WelcomeBackForm />);
    const link = screen.getByText(/Forgot Password\?/i);

    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/auth/forgot-password");
  });

  test("updates password and calls updateLoginFormData", async () => {
    const user = userEvent.setup();
    render(<WelcomeBackForm />);

    const passwordField = screen.getByLabelText("Password");

    await user.type(passwordField, "pass123");

    expect(updateLoginFormData).toHaveBeenCalledTimes(7); // each character typed
    expect(updateLoginFormData).toHaveBeenCalledWith("password", "p");
    expect(updateLoginFormData).toHaveBeenCalledWith("password", "pass123");
  });

  test("toggles password visibility", async () => {
    const user = userEvent.setup();
    render(<WelcomeBackForm />);

    const closedEye = screen.getAllByTestId("eye-closed")[0];

    // Default is password
    let passwordField = screen.getByLabelText("Password");
    expect(passwordField).toHaveAttribute("type", "password");

    // Click to reveal text
    await user.click(closedEye);

    const openEye = screen.getAllByTestId("eye-open")[0];
    passwordField = screen.getByLabelText("Password");
    expect(passwordField).toHaveAttribute("type", "text");

    // Click to hide text
    await user.click(openEye);
    passwordField = screen.getByLabelText("Password");
    expect(passwordField).toHaveAttribute("type", "password");
  });

  test("validation error appears when submitting empty form", async () => {
    const user = userEvent.setup();
    render(<WelcomeBackForm />);

    const submitButton = screen.getByRole("button", { name: /log in/i });
    await user.click(submitButton);

    expect(
      await screen.findByText(/password is required/i),
    ).toBeInTheDocument();
    expect(handleLoginSubmit).not.toHaveBeenCalled();
  });

  test("does NOT submit when password is invalid", async () => {
    const user = userEvent.setup();
    render(<WelcomeBackForm />);

    const passwordField = screen.getByLabelText("Password");
    await user.type(passwordField, "12"); // too short

    await user.click(screen.getByRole("button", { name: /log in/i }));

    expect(
      await screen.findByText(/password must be at least/i),
    ).toBeInTheDocument();
    expect(handleLoginSubmit).not.toHaveBeenCalled();
  });

  test("submits login form when valid", async () => {
    const user = userEvent.setup();
    render(<WelcomeBackForm />);

    const passwordField = screen.getByLabelText("Password");

    await user.type(passwordField, "ValidPassword123");

    await user.click(screen.getByRole("button", { name: /log in/i }));

    expect(handleLoginSubmit).toHaveBeenCalledTimes(1);
  });

  test("should reinitialize initial values when Formik enableReinitialize is active", async () => {
    // FIRST render
    mockUseAuthForm.mockReturnValueOnce({
      initialLoginValue: {
        password: "",
        rememberMe: false,
      },
      updateLoginFormData,
      handleLoginSubmit,
    });

    const { rerender } = render(<WelcomeBackForm />);

    expect(screen.getByLabelText("Password")).toHaveValue("");

    // SECOND mock BEFORE rerender
    mockUseAuthForm.mockReturnValueOnce({
      initialLoginValue: {
        password: "NEW_VALUE",
        rememberMe: false,
      },
      updateLoginFormData,
      handleLoginSubmit,
    });

    rerender(<WelcomeBackForm />);

    // WAIT for Formik to apply the new values
    await waitFor(() => {
      expect(screen.getByLabelText("Password")).toHaveValue("NEW_VALUE");
    });
  });

  test("shows correct postAppend icon depending on textType", async () => {
    const user = userEvent.setup();
    render(<WelcomeBackForm />);

    const closedEye = screen.getAllByTestId("eye-closed")[0];
    expect(closedEye).toBeInTheDocument();

    await user.click(closedEye);
    const openEye = screen.getAllByTestId("eye-open")[0];
    expect(openEye).toBeInTheDocument();
  });
});
