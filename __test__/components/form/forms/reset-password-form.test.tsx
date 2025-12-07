// __tests__/ResetPasswordForm.test.tsx
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ResetPasswordForm } from "@/components/forms/forms/reset-password-form";

interface IconProps {
  onClick: () => void;
}

interface InputProps {
  id: string;
  type?: string;
  value?: string;
  onChange?: () => void;
  onBlur?: () => void;
  postAppend?: React.ReactElement;
}

interface ButtonProps {
  onClick?: () => void;
  disabled?: boolean;
  text: string;
}
// Mock TextField and Button components to isolate tests
jest.mock("@/components/forms/text-field", () => (props: InputProps) => (
  <div>
    <input
      data-testid={props.id}
      type={props.type}
      value={props.value}
      onChange={props.onChange}
      onBlur={props.onBlur}
    />
    {props.postAppend && React.cloneElement(props.postAppend)}
  </div>
));

jest.mock("@/components/forms/custom-button", () => (props: ButtonProps) => (
  <button
    data-testid="reset-button"
    onClick={props.onClick}
    disabled={props.disabled}
  >
    {props.text}
  </button>
));

// Mock Eye icons
jest.mock("@/assets/icons/authIcons", () => ({
  EyeOpend: (props: IconProps) => (
    <span data-testid="eye-open" onClick={props.onClick} />
  ),
  EyeClosed: (props: IconProps) => (
    <span data-testid="eye-closed" onClick={props.onClick} />
  ),
}));

// Mock PasswordRules to test integration separately
// jest
//   .spyOn(PasswordRulesModule, "default")
//   .mockImplementation(({ password, confirmPassword }) => (
//     <div data-testid="password-rules">
//       {password}-{confirmPassword}
//     </div>
//   ));

jest.mock("@/components/ui/PasswordRules", () => ({
  __esModule: true,
  default: ({
    password,
    confirmPassword,
  }: {
    password: string;
    confirmPassword: string;
  }) => (
    <div data-testid="password-rules">
      {password}-{confirmPassword}
    </div>
  ),
  validatePassword: jest.requireActual("@/components/ui/PasswordRules")
    .validatePassword,
}));

describe("ResetPasswordForm", () => {
  it("renders password and confirm password fields", () => {
    render(<ResetPasswordForm />);
    expect(screen.getByTestId("password")).toBeInTheDocument();
    expect(screen.getByTestId("confirmPassword")).toBeInTheDocument();
  });

  it("toggles password visibility", () => {
    render(<ResetPasswordForm />);

    const passwordInput = screen.getByTestId("password");
    const passwordEyeClosed = screen.getByTestId("password-eye-closed");

    // Initially password type
    expect(passwordInput).toHaveAttribute("type", "password");

    // Toggle to text
    fireEvent.click(passwordEyeClosed);
    expect(passwordInput).toHaveAttribute("type", "text");

    const passwordEyeOpen = screen.getByTestId("password-eye-open");
    fireEvent.click(passwordEyeOpen);
    expect(passwordInput).toHaveAttribute("type", "password");
  });

  it("toggles confirm password visibility", () => {
    render(<ResetPasswordForm />);

    const confirmInput = screen.getByTestId("confirmPassword");
    const confirmEyeClosed = screen.getByTestId("confirm-password-eye-closed");

    expect(confirmInput).toHaveAttribute("type", "password");

    fireEvent.click(confirmEyeClosed);
    expect(confirmInput).toHaveAttribute("type", "text");

    const confirmEyeOpen = screen.getByTestId("confirm-password-eye-open");
    fireEvent.click(confirmEyeOpen);
    expect(confirmInput).toHaveAttribute("type", "password");
  });

  it("renders PasswordRules component", () => {
    render(<ResetPasswordForm />);
    expect(screen.getByTestId("password-rules")).toBeInTheDocument();
  });

  it("disables the reset button if password is invalid", async () => {
    render(<ResetPasswordForm />);
    const button = screen.getByTestId("reset-button");
    expect(button).toBeDisabled();
  });

  it("enables the reset button if password meets all rules", async () => {
    render(<ResetPasswordForm />);
    const passwordInput = screen.getByTestId("password");
    const confirmInput = screen.getByTestId("confirmPassword");
    const button = screen.getByTestId("reset-button");

    fireEvent.change(passwordInput, { target: { value: "Password1!" } });
    fireEvent.change(confirmInput, { target: { value: "Password1!" } });

    // Wait for validation
    await waitFor(() => expect(button).not.toBeDisabled());
  });

  it("calls handleSubmit with correct values", async () => {
    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});
    render(<ResetPasswordForm />);

    const passwordInput = screen.getByTestId("password");
    const confirmInput = screen.getByTestId("confirmPassword");
    const button = screen.getByTestId("reset-button");

    fireEvent.change(passwordInput, { target: { value: "Password1!" } });
    fireEvent.change(confirmInput, { target: { value: "Password1!" } });

    await waitFor(() => expect(button).not.toBeDisabled());
    fireEvent.click(button);

    await waitFor(() =>
      expect(consoleSpy).toHaveBeenCalledWith("Updated Password:", {
        password: "Password1!",
        confirmPassword: "Password1!",
      }),
    );

    consoleSpy.mockRestore();
  });

  it("shows error when passwords do not match", async () => {
    render(<ResetPasswordForm />);
    const passwordInput = screen.getByTestId("password");
    const confirmInput = screen.getByTestId("confirmPassword");
    const button = screen.getByTestId("reset-button");

    fireEvent.change(passwordInput, { target: { value: "Password1!" } });
    fireEvent.change(confirmInput, { target: { value: "Password2!" } });

    await waitFor(() => expect(button).toBeDisabled());
  });
});
