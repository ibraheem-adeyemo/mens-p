/* eslint-disable @next/next/no-img-element */
import { render, screen } from "@testing-library/react";
import EmailSent from "@/components/forms/forms/email-sent";

// ---- Mock Button Component ----
jest.mock("@/components/forms/custom-button", () =>
  jest.fn(({ text }) => <button data-testid="mock-button">{text}</button>),
);

// ---- Mock next/image to avoid actual image rendering ----
jest.mock("next/image", () => (props: { src: string; alt: string }) => {
  return (
    <img
      data-testid="mock-image"
      src={props.src}
      alt={props.alt}
      style={{ width: "100px", height: "100px" }}
    />
  );
});

describe("EmailSent Component", () => {
  it("renders the email sent illustration image", () => {
    render(<EmailSent />);

    const img = screen.getByTestId("mock-image");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "/images/email-sent-img.svg");
    expect(img).toHaveAttribute("alt", "email sent image");
  });

  it("renders the heading text", () => {
    render(<EmailSent />);

    expect(screen.getByText("Email Sent")).toBeInTheDocument();
  });

  it("renders the correct email text inside bold span", () => {
    render(<EmailSent />);

    const boldEmail = screen.getByText("jimoha@gmail.com");
    expect(boldEmail).toBeInTheDocument();
    expect(boldEmail.tagName).toBe("SPAN");
  });

  it("renders the informational paragraph", () => {
    render(<EmailSent />);

    expect(screen.getByText(/We sent an email to/i)).toBeInTheDocument();

    expect(screen.getByText(/check your spam folder/i)).toBeInTheDocument();
  });

  it("renders the primary button", () => {
    render(<EmailSent />);

    const button = screen.getByTestId("mock-button");
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Open email");
  });

  it("renders the resend text", () => {
    render(<EmailSent />);

    expect(screen.getByText("Didn’t get the mail?")).toBeInTheDocument();

    const resend = screen.getByText("Resend");
    expect(resend).toBeInTheDocument();
    expect(resend.tagName).toBe("SPAN");
  });
});
