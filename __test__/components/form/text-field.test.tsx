import { render, screen } from "@testing-library/react";
import TextField from "@/components/forms/text-field";
import CustomInput from "@/components/forms/custom-input";
import { InputLabel } from "@/components/forms/input-label";

// Mock children components
jest.mock("@/components/forms/custom-input", () =>
  jest.fn(() => <input data-testid="mock-custom-input" />),
);

jest.mock("@/components/forms/input-label", () => ({
  InputLabel: jest.fn(() => <label data-testid="mock-input-label" />),
}));

jest.mock("@/components/forms/field-error", () =>
  jest.fn(({ message }) => <div data-testid="mock-field-error">{message}</div>),
);

const baseProps = {
  id: "test-field",
  name: "test-field",
  label: "Test Label",
  extraBottom: "Helper text",
};

describe("TextField Component", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders the TextField wrapper", () => {
    render(<TextField {...baseProps} />);
    expect(screen.getByTestId("custom-textfield")).toBeInTheDocument();
  });

  it("renders InputLabel correctly with required props", () => {
    render(<TextField {...baseProps} isRequired />);
    expect(screen.getByTestId("mock-input-label")).toBeInTheDocument();
    expect(InputLabel).toHaveBeenCalledWith(
      expect.objectContaining({
        label: "Test Label",
        htmlFor: "test-field",
        hasRequiredStar: true,
      }),
      expect.anything(),
    );
  });

  it("renders CustomInput and forwards input props", () => {
    render(<TextField {...baseProps} placeholder="Enter name" />);
    expect(screen.getByTestId("mock-custom-input")).toBeInTheDocument();
    expect(CustomInput).toHaveBeenCalledWith(
      expect.objectContaining({
        id: "test-field",
        placeholder: "Enter name",
      }),
      {},
    );
  });

  it("shows extra element beside the label", () => {
    render(<TextField {...baseProps} extra={<span>Extra Info</span>} />);
    expect(screen.getByText("Extra Info")).toBeInTheDocument();
  });

  it("shows extraBottom when there is no error", () => {
    render(<TextField {...baseProps} extraBottom="Bottom text" />);
    expect(screen.getByText("Bottom text")).toBeInTheDocument();
  });

  it("hides extraBottom when error is true", () => {
    render(<TextField {...baseProps} error={"Invalid"} />);
    expect(screen.queryByText("Helper text")).not.toBeInTheDocument();
  });

  it("renders error message when error=true", () => {
    render(<TextField {...baseProps} error={"Invalid field"} />);
    expect(screen.getByTestId("mock-field-error")).toBeInTheDocument();
    expect(screen.getByText("Invalid field")).toBeInTheDocument();
  });

  it("renders error message when messageType.type='error'", () => {
    render(
      <TextField
        {...baseProps}
        messageType={{ type: "error", message: "Error occurred" }}
      />,
    );
    expect(screen.getByTestId("mock-field-error")).toBeInTheDocument();
    expect(screen.getByText("Error occurred")).toBeInTheDocument();
  });

  it("shows success/info/default messages without FieldError", () => {
    render(
      <TextField
        {...baseProps}
        messageType={{ type: "success", message: "All good!" }}
      />,
    );

    // FieldError should NOT be used
    expect(screen.queryByTestId("mock-field-error")).not.toBeInTheDocument();

    expect(screen.getByText("All good!")).toBeInTheDocument();
  });

  it("does not render message block when isLoading=true", () => {
    render(
      <TextField
        {...baseProps}
        isLoading
        messageType={{ type: "error", message: "Loading error" }}
      />,
    );
    expect(screen.queryByText("Loading error")).not.toBeInTheDocument();
    expect(screen.queryByTestId("mock-field-error")).not.toBeInTheDocument();
  });

  it("renders preAppend and postAppend inside CustomInput", () => {
    const pre = <span>Pre</span>;
    const post = <span>Post</span>;

    render(<TextField {...baseProps} preAppend={pre} postAppend={post} />);

    expect(CustomInput).toHaveBeenCalledWith(
      expect.objectContaining({
        preAppend: expect.anything(),
        postAppend: expect.anything(),
      }),
      expect.anything(),
    );

    // Inspect the *actual* props
    const props = (CustomInput as jest.Mock).mock.calls[0][0];

    expect(props.preAppend.props.children).toBe("Pre");
    expect(props.postAppend.props.children).toBe("Post");
  });

  it("handles messageType default (undefined) gracefully", () => {
    render(<TextField {...baseProps} />);
    expect(screen.queryByTestId("mock-field-error")).not.toBeInTheDocument();
  });

  it("renders the correct message color class", () => {
    const { getByTestId } = render(
      <TextField
        {...baseProps}
        messageType={{ type: "success", message: "Done" }}
      />,
    );

    const messageBlock = getByTestId("textfield-message");

    expect(messageBlock.className).toMatch(/text-green-credit/);
  });

  it("renders error message color class when error=true", () => {
    const { getByTestId } = render(
      <TextField
        {...baseProps}
        messageType={{ type: "error", message: "Some error" }}
      />,
    );

    const messageBlock = getByTestId("textfield-message");

    expect(messageBlock.className).toMatch(/text-red-debit/);
  });
});
