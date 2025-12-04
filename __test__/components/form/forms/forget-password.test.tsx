import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ForgotPasswordForm } from "@/components/forms/forms/forgot-password-form";
import { FORGOT_PASSWORD_SCHEMA } from "@/constants/schema";

// ---- Mock TextField ----
jest.mock("@/components/forms/text-field", () =>
  jest.fn(({ id, label, value, onChange, onBlur }) => (
    <div data-testid={`textfield-${id}`}>
      <label>{label}</label>
      <input
        data-testid={`input-${id}`}
        value={value || ""}
        onChange={onChange}
        onBlur={onBlur}
      />
    </div>
  )),
);

// ---- Mock Button ----
jest.mock("@/components/forms/custom-button", () =>
  jest.fn(({ text }) => (
    <button data-testid="submit-btn" type="submit">
      {text}
    </button>
  )),
);

// ---- Mock Yup Validation Schema ----
// This allows us to force validation errors when needed
jest.mock("@/constants/schema", () => ({
  FORGOT_PASSWORD_SCHEMA: {
    validateSync: jest.fn(),
  },
}));

// Spy console.log (used in handleSubmit)
const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});

describe("ForgotPasswordForm", () => {
  beforeEach(() => {
    consoleSpy.mockClear();
    (FORGOT_PASSWORD_SCHEMA.validateSync as jest.Mock).mockReset();
  });

  it("renders the email TextField", () => {
    render(<ForgotPasswordForm />);

    expect(screen.getByTestId("textfield-email")).toBeInTheDocument();
    expect(screen.getByTestId("input-email")).toBeInTheDocument();
  });

  it("allows typing into email input", () => {
    render(<ForgotPasswordForm />);

    const input = screen.getByTestId("input-email");
    fireEvent.change(input, { target: { value: "user@example.com" } });

    expect(input).toHaveValue("user@example.com");
  });

  it("shows validation error when schema rejects input", async () => {
    (FORGOT_PASSWORD_SCHEMA.validateSync as jest.Mock).mockImplementation(
      () => {
        throw { path: "email", message: "Invalid email format" };
      },
    );

    render(<ForgotPasswordForm />);

    const input = screen.getByTestId("input-email");

    fireEvent.blur(input);

    // Validation error should appear in TextField through Formik
    await waitFor(() => {
      expect(screen.getByText("Invalid email format")).toBeInTheDocument();
    });
  });

  it("submits form when valid email is entered", async () => {
    (FORGOT_PASSWORD_SCHEMA.validateSync as jest.Mock).mockImplementation(
      () => true,
    );

    render(<ForgotPasswordForm />);

    fireEvent.change(screen.getByTestId("input-email"), {
      target: { value: "valid@example.com" },
    });

    fireEvent.click(screen.getByTestId("submit-btn"));

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalledWith(
        "Send reset link to:",
        "valid@example.com",
      );
    });
  });
});
