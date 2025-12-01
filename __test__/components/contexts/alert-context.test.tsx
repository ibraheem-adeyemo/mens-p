import { renderHook, act } from "@testing-library/react";
import React from "react";
import {
  AlertProvider,
  AlertConsumer,
} from "@/components/contexts/alert-context"; // update path

jest.useFakeTimers();

describe("AlertContext", () => {
  test("AlertConsumer throws if used outside provider", () => {
    const { result } = renderHook(() => AlertConsumer());
    expect(() => result.current).toThrow(
      "AlertConsumer must be used within a AlertProvider",
    );
  });

  test("provides initial empty alerts array", () => {
    const { result } = renderHook(() => AlertConsumer(), {
      wrapper: ({ children }) => <AlertProvider>{children}</AlertProvider>,
    });

    expect(result.current.alerts).toEqual([]);
  });

  test("showAlert adds an alert", () => {
    const { result } = renderHook(() => AlertConsumer(), {
      wrapper: ({ children }) => <AlertProvider>{children}</AlertProvider>,
    });

    act(() => {
      result.current.showAlert({
        title: "Test Alert",
        message: "This is a test",
        type: "success",
      });
    });

    expect(result.current.alerts).toHaveLength(1);
    expect(result.current.alerts[0]).toMatchObject({
      title: "Test Alert",
      message: "This is a test",
      type: "success",
    });
    expect(result.current.alerts[0].id).toBeDefined();
  });

  test("showAlert auto-removes alert after 3 seconds", () => {
    const { result } = renderHook(() => AlertConsumer(), {
      wrapper: ({ children }) => <AlertProvider>{children}</AlertProvider>,
    });

    act(() => {
      result.current.showAlert({
        title: "Auto Remove",
        message: "This should disappear",
      });
    });

    expect(result.current.alerts).toHaveLength(1);

    // Fast-forward 3 seconds
    act(() => {
      jest.advanceTimersByTime(3000);
    });

    expect(result.current.alerts).toHaveLength(0);
  });

  test("removeAlert manually removes an alert", () => {
    const { result } = renderHook(() => AlertConsumer(), {
      wrapper: ({ children }) => <AlertProvider>{children}</AlertProvider>,
    });

    act(() => {
      result.current.showAlert({
        title: "Manual Remove",
        message: "Remove me manually",
      });
    });

    const id = result.current.alerts[0].id;

    act(() => {
      result.current.removeAlert(id);
    });

    expect(result.current.alerts).toHaveLength(0);
  });
});
