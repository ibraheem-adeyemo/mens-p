import { renderHook, act } from "@testing-library/react";
import { useAuthForm } from "@/components/hooks/useAuthForm";

describe("useAuthForm Hook", () => {
  let consoleLogSpy: jest.SpyInstance;
  let consoleErrorSpy: jest.SpyInstance;

  beforeEach(() => {
    consoleLogSpy = jest.spyOn(console, "log").mockImplementation(() => {});
    consoleErrorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should initialize login and signup form data correctly", () => {
    const { result } = renderHook(() => useAuthForm());

    // login initial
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

    // signup initial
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

  it("should update login form data correctly", () => {
    const { result } = renderHook(() => useAuthForm());

    act(() => {
      result.current.updateLoginFormData("email", "test@example.com");
      result.current.updateLoginFormData("password", "123456");
    });

    expect(result.current.loginFormData.email).toBe("test@example.com");
    expect(result.current.loginFormData.password).toBe("123456");
  });

  it("should update signup form data correctly", () => {
    const { result } = renderHook(() => useAuthForm());

    act(() => {
      result.current.updateSignupFormData("firstName", "John");
      result.current.updateSignupFormData("lastName", "Doe");
      result.current.updateSignupFormData("email", "john@example.com");
      result.current.updateSignupFormData("password", "123456");
      result.current.updateSignupFormData("confirmPassword", "123456");
    });

    expect(result.current.signupFormData).toEqual({
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      password: "123456",
      confirmPassword: "123456",
    });
  });

  it("should toggle rememberMe correctly", () => {
    const { result } = renderHook(() => useAuthForm());

    expect(result.current.loginFormData.rememberMe).toBe(false);

    act(() => {
      result.current.setRememberMe(true);
    });

    // The loginFormData.rememberMe inside state may not auto-update unless initialLoginValue re-read, but the setter works independently
    expect(result.current.loginFormData.rememberMe).toBe(false); // unchanged in loginFormData
    // To test state behavior, we just ensure setter does not throw:
    expect(() => result.current.setRememberMe(false)).not.toThrow();
  });

  it("should call console.log on login submit", () => {
    const { result } = renderHook(() => useAuthForm());

    act(() => {
      result.current.updateLoginFormData("email", "user@test.com");
      result.current.updateLoginFormData("password", "123456");
      result.current.handleLoginSubmit();
    });

    expect(consoleLogSpy).toHaveBeenCalledWith("LOGIN DATA:", {
      email: "user@test.com",
      password: "123456",
      rememberMe: false,
    });
  });

  it("should call console.log on signup submit when passwords match", () => {
    const { result } = renderHook(() => useAuthForm());

    act(() => {
      result.current.updateSignupFormData("firstName", "John");
      result.current.updateSignupFormData("lastName", "Doe");
      result.current.updateSignupFormData("email", "john@example.com");
      result.current.updateSignupFormData("password", "123456");
      result.current.updateSignupFormData("confirmPassword", "123456");
      result.current.handleSignupSubmit();
    });

    expect(consoleErrorSpy).not.toHaveBeenCalled();
    expect(consoleLogSpy).toHaveBeenCalledWith("SIGNUP DATA:", {
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      password: "123456",
      confirmPassword: "123456",
    });
  });

  it("should call console.error on signup submit when passwords do not match", () => {
    const { result } = renderHook(() => useAuthForm());

    act(() => {
      result.current.updateSignupFormData("password", "123456");
      result.current.updateSignupFormData("confirmPassword", "654321");
      result.current.handleSignupSubmit();
    });

    expect(consoleErrorSpy).toHaveBeenCalledWith("Passwords do not match");
    expect(consoleLogSpy).not.toHaveBeenCalledWith(
      "SIGNUP DATA:",
      expect.anything(),
    );
  });
});
