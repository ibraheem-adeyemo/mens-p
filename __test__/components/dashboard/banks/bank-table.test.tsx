/* eslint-disable @typescript-eslint/no-require-imports */
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import BankTable from "@/components/dashboard/isw/banks/bank-table";
import { useRouter } from "next/navigation";
import { Routes } from "@/constants/routes";

// Mock dependencies
jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

jest.mock("@/components/hooks/useConfirmationDialog", () => ({
  useConfirmationDialog: jest.fn(() => ({
    open: false,
    setOpen: jest.fn(),
  })),
}));

jest.mock("@/assets/icons/dashboardIcons", () => ({
  KebabIcon: () => <div>Actions</div>,
}));

jest.mock("@/components/ui/table/data-table", () => {
  return function MockDataTable({
    columns,
    data,
    title,
    subTitle,
    buttonText,
    buttonClick,
    refreshFunc,
    isLoading,
  }: any) {
    return (
      <div data-testid="data-table">
        <h2>{title}</h2>
        <p>{subTitle}</p>
        <button onClick={buttonClick}>{buttonText}</button>
        <button onClick={refreshFunc}>Refresh</button>
        {isLoading && <div data-testid="loading">Loading...</div>}
        <table>
          <thead>
            <tr>
              {columns.map((col: any, idx: number) => (
                <th key={idx}>{col.header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row: any, rowIdx: number) => (
              <tr key={rowIdx}>
                {columns.map((col: any, colIdx: number) => {
                  const value = col.accessorKey ? row[col.accessorKey] : null;

                  // BUILD A PROPER info OBJECT
                  const info = {
                    getValue: () => value,
                    row: { original: row },
                    column: col,
                    table: {}, // optional
                  };

                  return (
                    <td key={colIdx}>{col.cell ? col.cell(info) : value}</td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };
});

jest.mock("@/components/ui/table/status-pill", () => {
  return function MockStatusPill({ text, isLoading }: any) {
    return (
      <span data-testid="status-pill">{isLoading ? "Loading..." : text}</span>
    );
  };
});

jest.mock("@/components/ui/dropdown/options-dropdown", () => ({
  __esModule: true,
  default: ({ isOpen, toggleOpen, items }) => (
    <div data-testid="options-dropdown">
      <button data-testid="view-actions" onClick={toggleOpen}>
        Actions
      </button>
      {isOpen &&
        items.map((item) => (
          <button key={item.label} onClick={item.onClick}>
            {item.label}
          </button>
        ))}
    </div>
  ),
}));

jest.mock("@/components/ui/modals/confirmation-modal", () => {
  return function MockConfirmationModal({
    open,
    title,
    confirmText,
    handleClose,
    onConfirm,
    confirmButtondisabled,
    message,
  }: any) {
    if (!open) return null;
    return (
      <div data-testid="confirmation-modal" role="dialog">
        <h3>{title}</h3>
        <div>{message}</div>
        <button onClick={handleClose}>Cancel</button>
        <button onClick={onConfirm} disabled={confirmButtondisabled}>
          {confirmText}
        </button>
      </div>
    );
  };
});

jest.mock("@/components/forms/forms/add-bank-form", () => {
  return function MockAddBankForm({ setDialogueFormStatus }: any) {
    return (
      <form data-testid="add-bank-form">
        <input
          type="text"
          placeholder="Bank Name"
          onChange={(e) => setDialogueFormStatus(e.target.value.length > 0)}
        />
      </form>
    );
  };
});

jest.mock("@/components/forms/forms/suspend-bank-form", () => {
  return function MockSuspendBankForm({
    bank,
    onSubmit,
    setDialogueFormStatus,
  }: any) {
    return (
      <form data-testid="suspend-bank-form">
        <p>Suspend {bank?.bankName}?</p>
        <input
          type="text"
          placeholder="Reason"
          onChange={(e) => setDialogueFormStatus(e.target.value.length > 0)}
        />
      </form>
    );
  };
});

describe("BankTable", () => {
  const mockPush = jest.fn();
  const mockResetTable = jest.fn();

  const mockData = [
    {
      id: "1",
      bankName: "First Bank",
      code: "FB001",
      apiStatus: "active",
      merchants: 150,
      lastActive: "2025-12-10",
      status: "active",
    },
    {
      id: "2",
      bankName: "Second Bank",
      code: "SB002",
      apiStatus: "inactive",
      merchants: 75,
      lastActive: "2025-12-09",
      status: "inactive",
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
      replace: jest.fn(),
      back: jest.fn(),
    });

    // Ensure modal is closed by default
    const useConfirmationDialog =
      require("@/components/hooks/useConfirmationDialog").useConfirmationDialog;
    useConfirmationDialog.mockReturnValue({
      open: false,
      setOpen: jest.fn(),
    });
  });

  describe("Component Rendering", () => {
    it("should render without crashing", () => {
      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByTestId("data-table")).toBeInTheDocument();
    });

    it("should render table title and subtitle", () => {
      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByText("All Banks")).toBeInTheDocument();
      expect(screen.getByText(/Find and manage users/i)).toBeInTheDocument();
    });

    it("should render Add Bank button", () => {
      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByText("Add Bank")).toBeInTheDocument();
    });

    it("should render all table columns", () => {
      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByText("Bank Name")).toBeInTheDocument();
      expect(screen.getByText("Code")).toBeInTheDocument();
      expect(screen.getByText("Api Status")).toBeInTheDocument();
      expect(screen.getByText("Merchants")).toBeInTheDocument();
      expect(screen.getByText("Last Active")).toBeInTheDocument();
      expect(screen.getByText("Status")).toBeInTheDocument();
      expect(screen.getByText("Actions")).toBeInTheDocument();
    });

    it("should render all bank data rows", () => {
      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByText("First Bank")).toBeInTheDocument();
      expect(screen.getByText("Second Bank")).toBeInTheDocument();
      expect(screen.getByText("FB001")).toBeInTheDocument();
      expect(screen.getByText("SB002")).toBeInTheDocument();
    });

    it("should render status pills for each bank", () => {
      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      const statusPills = screen.getAllByTestId("status-pill");
      expect(statusPills).toHaveLength(2);
    });

    it("should render API status with indicator dot", () => {
      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByText("active")).toBeInTheDocument();
      expect(screen.getByText("inactive")).toBeInTheDocument();
    });
  });

  describe("Props Handling", () => {
    it("should handle empty data array", () => {
      render(
        <BankTable data={[]} isLoading={false} resetTable={mockResetTable} />,
      );
      expect(screen.getByTestId("data-table")).toBeInTheDocument();
    });

    it("should display loading state when isLoading is true", () => {
      render(
        <BankTable
          data={mockData}
          isLoading={true}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByTestId("loading")).toBeInTheDocument();
    });

    it("should pass isLoading prop to StatusPill", () => {
      render(
        <BankTable
          data={mockData}
          isLoading={true}
          resetTable={mockResetTable}
        />,
      );
      const statusPills = screen.getAllByTestId("status-pill");
      statusPills.forEach((pill) => {
        expect(pill).toHaveTextContent("Loading...");
      });
    });

    it("should handle data updates", () => {
      const { rerender } = render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByText("First Bank")).toBeInTheDocument();

      const newData = [
        {
          id: "3",
          bankName: "Third Bank",
          code: "TB003",
          apiStatus: "active",
          merchants: 200,
          lastActive: "2025-12-11",
          status: "active",
        },
      ];

      rerender(
        <BankTable
          data={newData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByText("Third Bank")).toBeInTheDocument();
      expect(screen.queryByText("First Bank")).not.toBeInTheDocument();
    });
  });

  describe("Add Bank Modal", () => {
    it("should open Add Bank modal when Add Bank button is clicked", async () => {
      const mockSetOpen = jest.fn();
      const useConfirmationDialog =
        require("@/components/hooks/useConfirmationDialog").useConfirmationDialog;
      useConfirmationDialog.mockReturnValue({
        open: false,
        setOpen: mockSetOpen,
      });

      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      const addBankButton = screen.getByText("Add Bank");
      fireEvent.click(addBankButton);

      await waitFor(() => {
        expect(mockSetOpen).toHaveBeenCalledWith(true);
      });
    });

    it("should render Add Bank modal when open", () => {
      const useConfirmationDialog =
        require("@/components/hooks/useConfirmationDialog").useConfirmationDialog;
      useConfirmationDialog.mockReturnValue({
        open: true,
        setOpen: jest.fn(),
      });

      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      expect(screen.getByRole("dialog")).toBeInTheDocument();
      expect(screen.getByText("Add Bank")).toBeInTheDocument();
      expect(screen.getByTestId("add-bank-form")).toBeInTheDocument();
    });

    it("should enable confirm button when form is valid", async () => {
      const useConfirmationDialog =
        require("@/components/hooks/useConfirmationDialog").useConfirmationDialog;
      useConfirmationDialog.mockReturnValue({
        open: true,
        setOpen: jest.fn(),
      });

      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      const input = screen.getByPlaceholderText("Bank Name");
      const confirmButton = screen.getByRole("button", { name: "Add Bank" });

      expect(confirmButton).toBeDisabled();

      fireEvent.change(input, { target: { value: "New Bank" } });

      await waitFor(() => {
        expect(confirmButton).not.toBeDisabled();
      });
    });

    it("should close Add Bank modal when cancel is clicked", async () => {
      const mockSetOpen = jest.fn();
      const useConfirmationDialog =
        require("@/components/hooks/useConfirmationDialog").useConfirmationDialog;
      useConfirmationDialog.mockReturnValue({
        open: true,
        setOpen: mockSetOpen,
      });

      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      const cancelButton = screen.getByText("Cancel");
      fireEvent.click(cancelButton);

      await waitFor(() => {
        expect(mockSetOpen).toHaveBeenCalledWith(false);
      });
    });
  });

  describe("Suspend Bank Modal", () => {
    it("should open Suspend Bank modal when Suspend action is clicked", async () => {
      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      const actionsButtons = screen.getAllByText("Actions");
      fireEvent.click(actionsButtons[0]);

      await waitFor(() => {
        const suspendButton = screen.getByText("Suspend Bank");
        fireEvent.click(suspendButton);
      });

      await waitFor(() => {
        expect(screen.getByText("Suspend Bank")).toBeInTheDocument();
        expect(screen.getByTestId("suspend-bank-form")).toBeInTheDocument();
      });
    });

    it("should display bank name in suspend form", async () => {
      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      const actionsButtons = screen.getAllByText("Actions");
      fireEvent.click(actionsButtons[0]);

      const suspendButton = screen.getByText("Suspend Bank");
      fireEvent.click(suspendButton);

      await waitFor(() => {
        expect(screen.getByText(/Suspend First Bank/i)).toBeInTheDocument();
      });
    });

    it("should enable confirm button when reason is provided", async () => {
      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      const actionsButtons = screen.getAllByText("Actions");
      fireEvent.click(actionsButtons[0]);

      const suspendButton = screen.getByText("Suspend Bank");
      fireEvent.click(suspendButton);

      await waitFor(() => {
        const reasonInput = screen.getByPlaceholderText("Reason");
        const confirmButton = screen.getByText("Yes, Proceed");

        expect(confirmButton).toBeDisabled();

        fireEvent.change(reasonInput, {
          target: { value: "Policy violation" },
        });

        expect(confirmButton).not.toBeDisabled();
      });
    });
  });

  describe("Actions Dropdown", () => {
    it("should render actions dropdown for each row", () => {
      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      const dropdowns = screen.getAllByTestId("options-dropdown");
      expect(dropdowns).toHaveLength(2);
    });

    it("should toggle dropdown when actions button is clicked", async () => {
      const user = userEvent.setup();

      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      const actionsButtons = screen.getAllByTestId("view-actions");
      await user.click(actionsButtons[0]);

      await waitFor(() => {
        expect(screen.getByText("View details")).toBeInTheDocument();
        expect(screen.getByText("Suspend Bank")).toBeInTheDocument();
      });
    });

    // it("should navigate to bank details when View details is clicked", async () => {
    //   render(
    //     <BankTable
    //       data={mockData}
    //       isLoading={false}
    //       resetTable={mockResetTable}
    //     />,
    //   );

    //   const actionsButtons = screen.getAllByText("Actions");
    //   fireEvent.click(actionsButtons[0]);

    //   await waitFor(() => {
    //     const viewDetailsButton = screen.getByText("View details");
    //     fireEvent.click(viewDetailsButton);
    //   });

    //   await waitFor(() => {
    //     expect(mockPush).toHaveBeenCalledWith(`${Routes.banks}/1`);
    //   });
    // });

    it("should navigate to bank details when View details is clicked", async () => {
      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      const actionsButtons = screen.getAllByTestId("view-actions");

      fireEvent.click(actionsButtons[0]); // open dropdown

      const viewDetailsButton = await screen.findByText("View details");
      fireEvent.click(viewDetailsButton);

      expect(mockPush).toHaveBeenCalledWith(`${Routes.banks}/1`);
    });

    it("should close dropdown when clicking actions button again", async () => {
      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      const actionsButtons = screen.getAllByRole("button", { name: "Actions" });

      // Open dropdown
      fireEvent.click(actionsButtons[0]);

      // Wait for dropdown to open
      await waitFor(() => {
        expect(screen.getByText("View details")).toBeInTheDocument();
      });

      // Close dropdown
      fireEvent.click(actionsButtons[0]);

      // Wait for dropdown to close
      await waitFor(() => {
        expect(screen.queryByText("View details")).not.toBeInTheDocument();
      });
    });

    it("should only open one dropdown at a time", async () => {
      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      // Use the correct test ID instead of text
      const actionsButtons = screen.getAllByTestId("view-actions");

      // Open first dropdown
      fireEvent.click(actionsButtons[0]);

      // Wait for the dropdown menu to appear
      await waitFor(() => {
        expect(screen.getByText("View details")).toBeInTheDocument();
      });

      // Verify first dropdown items are visible
      expect(screen.getByText("View details")).toBeInTheDocument();
      expect(screen.getByText("Suspend Bank")).toBeInTheDocument();

      // Open second dropdown (should close first)
      fireEvent.click(actionsButtons[1]);

      await waitFor(() => {
        // There should still only be one "View details" button visible
        const viewDetailsButtons = screen.getAllByText("View details");
        expect(viewDetailsButtons).toHaveLength(1);
      });

      // Verify only second dropdown is open
      expect(screen.getByText("View details")).toBeInTheDocument();
      expect(screen.getByText("Suspend Bank")).toBeInTheDocument();
    });
  });

  describe("Refresh Functionality", () => {
    it("should call resetTable when refresh button is clicked", async () => {
      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      const refreshButton = screen.getByText("Refresh");
      fireEvent.click(refreshButton);

      await waitFor(() => {
        expect(mockResetTable).toHaveBeenCalled();
      });
    });
  });

  describe("Data Display", () => {
    it("should display correct merchant count", () => {
      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByText("150")).toBeInTheDocument();
      expect(screen.getByText("75")).toBeInTheDocument();
    });

    it("should display last active dates", () => {
      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByText("2025-12-10")).toBeInTheDocument();
      expect(screen.getByText("2025-12-09")).toBeInTheDocument();
    });

    it("should display bank codes", () => {
      render(
        <BankTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByText("FB001")).toBeInTheDocument();
      expect(screen.getByText("SB002")).toBeInTheDocument();
    });
  });
});
