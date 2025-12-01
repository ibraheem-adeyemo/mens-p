import { renderHook, act } from "@testing-library/react";
import { useAuthForm } from "@/components/hooks/useAuthForm";

describe("useAuthForm Hook", () => {
  test("should initialize login and signup form data correctly", () => {
    const { result } = renderHook(() => useAuthForm());

    // Login form
    expect(result.current.loginFormData).toEqual({
      email: "",
      password: "",
      rememberMe: false,
    });
    expect(result.current.initialLoginValue).toEqual({
      email: "",
      password: "",
      rememberMe: false,
    });

    // Signup form
    expect(result.current.signupFormData).toEqual({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
    expect(result.current.initialSignupValue).toEqual({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  });

  test("should update login form data correctly", () => {
    const { result } = renderHook(() => useAuthForm());

    act(() => {
      result.current.updateLoginFormData("email", "test@example.com");
      result.current.updateLoginFormData("password", "123456");
    });

    expect(result.current.loginFormData.email).toBe("test@example.com");
    expect(result.current.loginFormData.password).toBe("123456");
  });

  test("should update signup form data correctly", () => {
    const { result } = renderHook(() => useAuthForm());

    act(() => {
      result.current.updateSignupFormData("firstName", "John");
      result.current.updateSignupFormData("email", "john@example.com");
    });

    expect(result.current.signupFormData.firstName).toBe("John");
    expect(result.current.signupFormData.email).toBe("john@example.com");
  });

  test("should handle login submit", () => {
    const { result } = renderHook(() => useAuthForm());

    act(() => {
      result.current.updateLoginFormData("email", "user@test.com");
      result.current.updateLoginFormData("password", "password123");
    });

    console.log = jest.fn();

    act(() => {
      result.current.handleLoginSubmit();
    });

    expect(console.log).toHaveBeenCalledWith("LOGIN DATA:", {
      email: "user@test.com",
      password: "password123",
      rememberMe: false,
    });
  });

  test("should handle signup submit with matching passwords", () => {
    const { result } = renderHook(() => useAuthForm());

    act(() => {
      result.current.updateSignupFormData("password", "pass123");
      result.current.updateSignupFormData("email", "user@test.com");
      result.current.updateSignupFormData("confirmPassword", "pass123");
      console.log = jest.fn();
      result.current.handleSignupSubmit();
    });

    console.log = jest.fn();

    act(() => {
      result.current.handleSignupSubmit();
    });

    expect(console.log).toHaveBeenCalledWith(
      "SIGNUP DATA:",
      expect.objectContaining({
        password: "pass123",
        confirmPassword: "pass123",
      }),
    );
  });

  test("should prevent signup submit when passwords do not match", () => {
    const { result } = renderHook(() => useAuthForm());

    console.error = jest.fn(); // MOCK console.error BEFORE act

    // First, update the signup form data
    act(() => {
      result.current.updateSignupFormData("password", "pass123");
      result.current.updateSignupFormData("confirmPassword", "wrongpass");
    });

    // Then, call handleSignupSubmit
    act(() => {
      result.current.handleSignupSubmit();
    });

    expect(console.error).toHaveBeenCalledWith("Passwords do not match");
  });

  test("should update rememberMe state correctly", () => {
    const { result } = renderHook(() => useAuthForm());

    act(() => {
      result.current.setRememberMe(true);
    });

    expect(result.current.loginFormData.rememberMe).toBe(true);
  });
});
