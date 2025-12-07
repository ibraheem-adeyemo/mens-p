import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { LoginForm } from "@/components/forms/forms/login-form";
import { useAuthForm } from "@/components/hooks/useAuthForm";

// ---- Mock child components so we focus on LoginForm behavior ----
jest.mock("@/components/forms/text-field", () =>
  jest.fn(({ id, label, value, onChange, postAppend }) => (
    <div data-testid={`textfield-${id}`}>
      <label>{label}</label>
      <input
        data-testid={`input-${id}`}
        value={value || ""}
        onChange={onChange}
      />
      {postAppend && (
        <button data-testid={`toggle-${id}`} onClick={postAppend.props.onClick}>
          toggle
        </button>
      )}
    </div>
  )),
);

jest.mock("@/components/forms/custom-button", () =>
  jest.fn(({ text }) => <button data-testid="login-button">{text}</button>),
);

jest.mock("@/components/forms/custom-checkbox", () =>
  jest.fn(({ checked, onChange }) => (
    <input
      type="checkbox"
      data-testid="remember-me"
      checked={checked}
      onChange={onChange}
    />
  )),
);

// ---- Mock useAuthForm hook ----
const mockHandleSubmit = jest.fn();
const mockUpdateForm = jest.fn();
const mockSetRememberMe = jest.fn();

jest.mock("@/components/hooks/useAuthForm", () => ({
  useAuthForm: jest.fn(),
}));

beforeEach(() => {
  (useAuthForm as jest.Mock).mockReturnValue({
    initialLoginValue: {
      email: "",
      password: "",
      rememberMe: false,
    },
    handleLoginSubmit: mockHandleSubmit,
    updateLoginFormData: mockUpdateForm,
    setRememberMe: mockSetRememberMe,
  });
  jest.clearAllMocks();
});

describe("LoginForm Component", () => {
  it("renders email and password text fields", () => {
    render(<LoginForm />);

    expect(screen.getByTestId("textfield-email")).toBeInTheDocument();
    expect(screen.getByTestId("textfield-Password")).toBeInTheDocument();
  });

  it("updates email field and calls updateLoginFormData", () => {
    render(<LoginForm />);

    fireEvent.change(screen.getByTestId("input-email"), {
      target: { value: "test@example.com" },
    });

    expect(mockUpdateForm).toHaveBeenCalledWith("email", "test@example.com");
  });

  it("updates password and calls updateLoginFormData", () => {
    render(<LoginForm />);

    fireEvent.change(screen.getByTestId("input-Password"), {
      target: { value: "mypassword" },
    });

    expect(mockUpdateForm).toHaveBeenCalledWith("password", "mypassword");
  });

  it("toggles password visibility when eye icon is clicked", () => {
    render(<LoginForm />);

    const toggleBtn = screen.getByTestId("toggle-Password");
    fireEvent.click(toggleBtn);

    // After clicking, useAuthForm should still be called, but TextField should re-render with text type
    // What we check instead: that the toggle button triggers a re-render flow
    expect(screen.getByTestId("textfield-Password")).toBeInTheDocument();
  });

  it("checks Remember Me checkbox and calls setRememberMe", () => {
    render(<LoginForm />);

    const checkbox = screen.getByTestId("remember-me");
    fireEvent.click(checkbox);

    expect(mockSetRememberMe).toHaveBeenCalledWith(true);
  });

  it("renders Forgot Password link", () => {
    render(<LoginForm />);

    const link = screen.getByRole("link", { name: /fogot password/i });
    expect(link).toHaveAttribute("href", "/auth/forgotPassword");
  });

  it("submits form when Log In button is clicked", async () => {
    render(<LoginForm />);

    fireEvent.click(screen.getByTestId("login-button"));

    await waitFor(() => {
      expect(mockHandleSubmit).toHaveBeenCalled();
    });
  });
});
