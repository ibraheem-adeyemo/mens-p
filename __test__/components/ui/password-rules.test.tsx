// __tests__/PasswordRules.test.tsx
import { render, screen } from "@testing-library/react";
import PasswordRules, { validatePassword } from "@/components/ui/PasswordRules";

// Mock lucide-react icons to simplify DOM tests
jest.mock("lucide-react", () => ({
  Check: jest.fn(() => <span data-testid="check-icon" />),
  X: jest.fn(() => <span data-testid="x-icon" />),
}));

describe("validatePassword function", () => {
  it("returns correct validation for all rules", () => {
    const result = validatePassword("Abc123!@", "Abc123!@");
    expect(result).toEqual({
      length: true,
      number: true,
      lowercase: true,
      uppercase: true,
      special: true,
      match: true,
    });
  });

  it("fails when password is too short", () => {
    const result = validatePassword("Ab1!", "Ab1!");
    expect(result.length).toBe(false);
  });

  it("fails when missing number", () => {
    const result = validatePassword("Abcdefg!", "Abcdefg!");
    expect(result.number).toBe(false);
  });

  it("fails when missing lowercase", () => {
    const result = validatePassword("ABC123!@", "ABC123!@");
    expect(result.lowercase).toBe(false);
  });

  it("fails when missing uppercase", () => {
    const result = validatePassword("abc123!@", "abc123!@");
    expect(result.uppercase).toBe(false);
  });

  it("fails when missing special character", () => {
    const result = validatePassword("Abc12345", "Abc12345");
    expect(result.special).toBe(false);
  });

  it("fails when passwords do not match", () => {
    const result = validatePassword("Abc123!@", "Wrong123!@");
    expect(result.match).toBe(false);
  });
});

describe("PasswordRules component", () => {
  const baseProps = {
    password: "",
    confirmPassword: "",
  };

  it("renders all rules", () => {
    render(<PasswordRules {...baseProps} />);
    const ruleLabels = [
      "1 number",
      "8 characters",
      "1 lowercase letter",
      "1 uppercase letter",
      "1 special character",
      "Password match",
    ];

    ruleLabels.forEach((label) => {
      expect(screen.getByText(label)).toBeInTheDocument();
    });
  });

  it("shows X icon and gray style for empty password", () => {
    render(<PasswordRules password="" confirmPassword="" />);
    const xIcons = screen.getAllByTestId("x-icon");
    expect(xIcons.length).toBe(6);

    const divs = screen
      .getAllByText(/1|8|lowercase|uppercase|special|match/)
      .map((el) => el.parentElement);
    divs.forEach((div) => {
      expect(div).toHaveClass("bg-gray-100");
      expect(div).toHaveClass("text-gray-500");
    });
  });

  it("shows Check icons for satisfied rules", () => {
    render(<PasswordRules password="Abc123!@" confirmPassword="Abc123!@" />);
    const checkIcons = screen.getAllByTestId("check-icon");
    expect(checkIcons.length).toBe(6);

    const divs = screen
      .getAllByText(
        /1 number|8 characters|1 lowercase|1 uppercase|1 special|Password match/,
      )
      .map((el) => el.parentElement);

    divs.forEach((div) => {
      expect(div).toHaveClass("bg-green-100");
      expect(div).toHaveClass("text-green-700");
    });
  });

  it("shows X icon and red styles for partially invalid password", () => {
    render(<PasswordRules password="abc" confirmPassword="abc" />);
    const checkIcons = screen.getAllByTestId("check-icon");
    const xIcons = screen.getAllByTestId("x-icon");

    expect(checkIcons.length).toBe(1); // only lowercase is satisfied
    expect(xIcons.length).toBe(5);

    // The "length" rule should still be gray because password < 8
    const lengthDiv = screen.getByText("8 characters").parentElement;
    expect(lengthDiv).toHaveClass("bg-gray-100");
    expect(lengthDiv).toHaveClass("text-gray-500");

    // Other failing rules should be red if password >= 8, gray otherwise
    const numberDiv = screen.getByText("1 number").parentElement;
    expect(numberDiv).toHaveClass("bg-primary-red-200");
    expect(numberDiv).toHaveClass("text-primary-red-400");
  });

  it("handles passwords that partially satisfy rules", () => {
    render(<PasswordRules password="Abc123" confirmPassword="Abc123" />);
    const lengthDiv = screen.getByText("8 characters").parentElement;
    expect(lengthDiv).toHaveClass("bg-gray-100"); // length < 8

    const matchDiv = screen.getByText("Password match").parentElement;
    expect(matchDiv).toHaveClass("bg-primary-red-200"); // password >= 8? no, check fallback
  });
});
