// import "@testing-library/jest-dom";
// import React from "react";
// import { render, screen } from "@testing-library/react";
// import RootLayout from "../../src/app/layout";

// // Mock next/font/local to avoid loading actual font files
// jest.mock("next/font/local", () => {
//   return jest.fn(() => ({
//     variable: "--averta",
//     className: "averta-font-class",
//   }));
// });

// // Mock the Providers component
// jest.mock("../../src/app/providers", () => {
//   return jest.fn(({ children }: { children: React.ReactNode }) => (
//     <div data-testid="providers-mock">{children}</div>
//   ));
// });

// // Mock globals.css import
// jest.mock("@/app/globals.css", () => ({}), { virtual: true });

// describe("RootLayout", () => {
//   beforeEach(() => {
//     jest.clearAllMocks();
//   });

//   it("renders the html element with correct lang attribute", () => {
//     render(
//       <RootLayout>
//         <div>Test content</div>
//       </RootLayout>,
//     );

//     const html = document.querySelector("html");
//     expect(html).not.toBeNull();
//     expect(html).toHaveAttribute("lang", "en");
//   });

//   it("applies suppressHydrationWarning to html element", () => {
//     render(
//       <RootLayout>
//         <div>Test content</div>
//       </RootLayout>,
//     );

//     const html = document.querySelector("html");
//     expect(html).toHaveAttribute("suppressHydrationWarning");
//   });

//   it("applies the Averta font variable class to body", () => {
//     render(
//       <RootLayout>
//         <div>Test content</div>
//       </RootLayout>,
//     );

//     const body = document.querySelector("body");
//     expect(body).not.toBeNull();
//     expect(body?.className).toContain("--averta");
//   });

//   it("applies antialiased class to body", () => {
//     render(
//       <RootLayout>
//         <div>Test content</div>
//       </RootLayout>,
//     );

//     const body = document.querySelector("body");
//     expect(body).not.toBeNull();
//     expect(body?.className).toContain("antialiased");
//   });

//   it("wraps children with Providers component", () => {
//     const testContent = "Test child content";

//     render(
//       <RootLayout>
//         <div data-testid="test-child">{testContent}</div>
//       </RootLayout>,
//     );

//     // Verify Providers mock was rendered
//     expect(screen.getByTestId("providers-mock")).toBeInTheDocument();

//     // Verify children are passed through
//     expect(screen.getByTestId("test-child")).toBeInTheDocument();
//     expect(screen.getByTestId("test-child")).toHaveTextContent(testContent);
//   });

//   it("renders multiple children correctly", () => {
//     render(
//       <RootLayout>
//         <div data-testid="child-1">First child</div>
//         <div data-testid="child-2">Second child</div>
//       </RootLayout>,
//     );

//     expect(screen.getByTestId("child-1")).toBeInTheDocument();
//     expect(screen.getByTestId("child-2")).toBeInTheDocument();
//   });

//   it("has the correct structure: html > body > Providers > children", () => {
//     render(
//       <RootLayout>
//         <div data-testid="nested-child">Nested content</div>
//       </RootLayout>,
//     );

//     const html = document.querySelector("html");
//     const body = document.querySelector("body");
//     const providers = screen.getByTestId("providers-mock");
//     const child = screen.getByTestId("nested-child");

//     // Verify hierarchy
//     expect(html).toContainElement(body);
//     expect(body).toContainElement(providers);
//     expect(providers).toContainElement(child);
//   });

//   it("calls localFont with correct configuration", () => {
//     // eslint-disable-next-line @typescript-eslint/no-require-imports
//     const localFont = require("next/font/local");

//     render(
//       <RootLayout>
//         <div>Test</div>
//       </RootLayout>,
//     );

//     // Verify localFont was called
//     expect(localFont).toHaveBeenCalledWith(
//       expect.objectContaining({
//         variable: "--averta",
//         src: expect.any(Array),
//       }),
//     );

//     // Verify src array contains expected font configurations
//     const callArgs = localFont.mock.calls[0][0];
//     expect(callArgs.src).toHaveLength(16);
//     expect(callArgs.src[0]).toMatchObject({
//       path: "../assets/fonts/Averta-Regular.otf",
//       style: "normal",
//       weight: "400",
//     });
//   });
// });

// app/__tests__/layout.test.tsx

import { render, screen } from "@testing-library/react";
import RootLayout from "../../src/app/layout"; // Adjust the import path as needed

// Mocking Next.js's localFont module
jest.mock("next/font/local", () => ({
  __esModule: true, // This is important for ES modules
  default: () => {
    return {
      variable: "--mock-averta-variable", // Provide a predictable value for the test
      className: "mock-averta-classname",
    };
  },
}));

// Mocking the Providers component
jest.mock("../../src/app/providers", () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => (
    // Render children directly or with a test-id to verify its presence
    <div data-testid="mock-providers">{children}</div>
  ),
}));

describe("RootLayout", () => {
  it("renders its children correctly", () => {
    // Arrange
    const testId = "child-component";
    const TestChild = () => <div data-testid={testId}>Hello World</div>;

    // Act
    render(
      <RootLayout>
        <TestChild />
      </RootLayout>,
    );

    // Assert
    const childElement = screen.getByTestId(testId);
    expect(childElement).toBeInTheDocument();
    expect(screen.getByText("Hello World")).toBeInTheDocument();
  });

  it("applies the correct font variable and antialiased class to the body", () => {
    // Act
    render(
      <RootLayout>
        <div>Child</div>
      </RootLayout>,
    );

    // Assert
    // `document.body` is available in the JSDOM environment
    expect(document.body).toHaveClass("antialiased");
    expect(document.body).toHaveClass("--mock-averta-variable"); // From our mock
  });

  it("sets the html lang attribute and suppressHydrationWarning", () => {
    // Act
    render(
      <RootLayout>
        <div>Child</div>
      </RootLayout>,
    );

    // Assert
    const htmlElement = document.documentElement; // Get the <html> element
    expect(htmlElement).toHaveAttribute("lang", "en");
    expect(htmlElement).toHaveAttribute("suppressHydrationWarning");
  });

  it("wraps children with the Providers component", () => {
    // Act
    render(
      <RootLayout>
        <div>Child Content</div>
      </RootLayout>,
    );

    // Assert
    // Check that our mocked Providers component was rendered
    const providersWrapper = screen.getByTestId("mock-providers");
    expect(providersWrapper).toBeInTheDocument();
    // Verify the actual children are inside the mocked provider
    expect(providersWrapper).toHaveTextContent("Child Content");
  });
});
