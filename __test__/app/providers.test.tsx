import React from "react";
import { render, screen } from "@testing-library/react";
import Providers from "@/app/providers";

// --- Mock next-themes ---
jest.mock("next-themes", () => ({
  ThemeProvider: ({ children, ...props }: { children: React.ReactElement }) => {
    // expose props for test
    return (
      <div data-testid="theme-provider" data-props={JSON.stringify(props)}>
        {children}
      </div>
    );
  },
}));

// --- Optional: mock redux store ---
jest.mock("react-redux", () => {
  const Actual = jest.requireActual("react-redux");
  return {
    ...Actual,
    Provider: ({ children }: { children: React.ReactElement }) => (
      <div data-testid="redux-provider">{children}</div>
    ),
    useSelector: jest.fn(),
    useDispatch: jest.fn(),
  };
});

describe("Providers Component", () => {
  it("renders children", () => {
    render(
      <Providers>
        <div data-testid="child">Hello World</div>
      </Providers>,
    );

    expect(screen.getByTestId("child")).toBeInTheDocument();
  });

  it("applies ThemeProvider props", () => {
    render(
      <Providers>
        <div>Test</div>
      </Providers>,
    );

    const themeProvider = screen.getByTestId("theme-provider");

    const props = JSON.parse(themeProvider.getAttribute("data-props") || "{}");

    expect(props.attribute).toBe("class");
    expect(props.defaultTheme).toBe("system");
    expect(props.enableSystem).toBe(true);
    expect(props.disableTransitionOnChange).toBe(true);
  });

  it("renders Redux Provider wrapper", () => {
    render(
      <Providers>
        <div>Test</div>
      </Providers>,
    );

    const reduxProvider = screen.getByTestId("redux-provider");
    expect(reduxProvider).toBeInTheDocument();
  });
});
