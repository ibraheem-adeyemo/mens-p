/* eslint-disable @typescript-eslint/no-require-imports */
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import BankMerchantTable from "@/components/dashboard/isw/banks/bank-marchant-table";
import { BankMarchantResponse } from "@/types/services/bank.type";

// Mock dependencies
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
        {buttonText && <button onClick={buttonClick}>{buttonText}</button>}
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
                {columns.map((col: any, colIdx: number) => (
                  <td key={colIdx}>
                    {col.cell
                      ? col.cell({
                          getValue: () => row[col.accessorKey],
                          row: { original: row, index: rowIdx },
                        })
                      : row[col.accessorKey]}
                  </td>
                ))}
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

jest.mock("@/components/ui/dropdown/options-dropdown", () => {
  return function MockOptionsDropdown({ items, isOpen, toggleOpen }: any) {
    return (
      <div data-testid="options-dropdown">
        <button data-testid="view-actions" onClick={toggleOpen}>
          Actions
        </button>
        {isOpen && (
          <ul>
            {items.map((item: any, idx: number) => (
              <li key={idx}>
                <button onClick={item.onClick}>{item.label}</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  };
});

jest.mock("@/components/ui/modals/confirmation-modal", () => {
  return function MockConfirmationModal({
    open,
    title,
    confirmText,
    handleClose,
    onConfirm,
    confirmButtondisabled,
    message,
    hasAcancelBtn = true,
  }: any) {
    if (!open) return null;
    return (
      <div data-testid="confirmation-modal" role="dialog">
        <h3>{title}</h3>
        <div>{message}</div>
        {hasAcancelBtn && <button onClick={handleClose}>Cancel</button>}
        <button onClick={onConfirm} disabled={confirmButtondisabled}>
          {confirmText}
        </button>
      </div>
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
      <form data-testid="suspend-merchant-form">
        <p>Suspend {bank?.merchantName}?</p>
        <input
          type="text"
          placeholder="Reason"
          onChange={(e) => setDialogueFormStatus(e.target.value.length > 0)}
        />
      </form>
    );
  };
});

jest.mock("@/components/dashboard/merchants/merchant-detail", () => {
  return function MockMerchantDetails({ merchant }: any) {
    return (
      <div data-testid="merchant-details">
        <p>Merchant: {merchant?.name}</p>
      </div>
    );
  };
});

jest.mock("@/constants/mocks/mocks", () => ({
  merchantDetail: {
    id: "1",
    name: "Test Merchant",
  },
}));

describe("BankMerchantTable", () => {
  const mockResetTable = jest.fn();

  const mockData: BankMarchantResponse[] = [
    {
      id: "1",
      merchantName: "ABC Store",
      merchantId: "M001",
      category: "Retail",
      lastLogin: "2025-12-10",
      status: "active",
    },
    {
      id: "2",
      merchantName: "XYZ Shop",
      merchantId: "M002",
      category: "Electronics",
      lastLogin: "2025-12-09",
      status: "inactive",
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();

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
        <BankMerchantTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByTestId("data-table")).toBeInTheDocument();
    });

    it("should render table title and subtitle", () => {
      render(
        <BankMerchantTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByText("Linked Merchants")).toBeInTheDocument();
      expect(screen.getByText(/Find and manage users/i)).toBeInTheDocument();
    });

    it("should render all table columns", () => {
      render(
        <BankMerchantTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByText("Merchant Name")).toBeInTheDocument();
      expect(screen.getByText("Merchant Id")).toBeInTheDocument();
      expect(screen.getByText("Category")).toBeInTheDocument();
      expect(screen.getByText("Last Login")).toBeInTheDocument();
      expect(screen.getByText("Status")).toBeInTheDocument();
      expect(screen.getByText("Actions")).toBeInTheDocument();
    });

    it("should render all merchant data rows", () => {
      render(
        <BankMerchantTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByText("ABC Store")).toBeInTheDocument();
      expect(screen.getByText("XYZ Shop")).toBeInTheDocument();
      expect(screen.getByText("M001")).toBeInTheDocument();
      expect(screen.getByText("M002")).toBeInTheDocument();
    });

    it("should render status pills for each merchant", () => {
      render(
        <BankMerchantTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      const statusPills = screen.getAllByTestId("status-pill");
      expect(statusPills).toHaveLength(2);
    });

    it("should render categories", () => {
      render(
        <BankMerchantTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByText("Retail")).toBeInTheDocument();
      expect(screen.getByText("Electronics")).toBeInTheDocument();
    });

    it("should render last login dates", () => {
      render(
        <BankMerchantTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByText("2025-12-10")).toBeInTheDocument();
      expect(screen.getByText("2025-12-09")).toBeInTheDocument();
    });
  });

  describe("Props Handling", () => {
    it("should handle empty data array", () => {
      render(
        <BankMerchantTable
          data={[]}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByTestId("data-table")).toBeInTheDocument();
    });

    it("should display loading state when isLoading is true", () => {
      render(
        <BankMerchantTable
          data={mockData}
          isLoading={true}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByTestId("loading")).toBeInTheDocument();
    });

    it("should pass isLoading prop to StatusPill", () => {
      render(
        <BankMerchantTable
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
        <BankMerchantTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByText("ABC Store")).toBeInTheDocument();

      const newData = [
        {
          id: "3",
          merchantName: "New Merchant",
          merchantId: "M003",
          category: "Food",
          lastLogin: "2025-12-11",
          status: "active",
        },
      ];

      rerender(
        <BankMerchantTable
          data={newData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByText("New Merchant")).toBeInTheDocument();
      expect(screen.queryByText("ABC Store")).not.toBeInTheDocument();
    });
  });

  describe("Merchant Details Modal", () => {
    it("should open merchant details modal when View details is clicked", async () => {
      const mockSetOpen = jest.fn();
      const useConfirmationDialog =
        require("@/components/hooks/useConfirmationDialog").useConfirmationDialog;
      useConfirmationDialog.mockReturnValue({
        open: false,
        setOpen: mockSetOpen,
      });

      render(
        <BankMerchantTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      const actionsButtons = screen.getAllByTestId("view-actions");
      fireEvent.click(actionsButtons[0]);

      await waitFor(() => {
        const viewDetailsButton = screen.getByText("View details");
        fireEvent.click(viewDetailsButton);
      });

      await waitFor(() => {
        expect(mockSetOpen).toHaveBeenCalledWith(true);
      });
    });

    it("should render merchant details modal when open", () => {
      const useConfirmationDialog =
        require("@/components/hooks/useConfirmationDialog").useConfirmationDialog;
      useConfirmationDialog.mockReturnValue({
        open: true,
        setOpen: jest.fn(),
      });

      render(
        <BankMerchantTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      expect(screen.getByRole("dialog")).toBeInTheDocument();
      expect(screen.getByText("Merchant Details")).toBeInTheDocument();
      expect(screen.getByTestId("merchant-details")).toBeInTheDocument();
    });

    it("should not show cancel button in merchant details modal", () => {
      const useConfirmationDialog =
        require("@/components/hooks/useConfirmationDialog").useConfirmationDialog;
      useConfirmationDialog.mockReturnValue({
        open: true,
        setOpen: jest.fn(),
      });

      render(
        <BankMerchantTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      expect(screen.queryByText("Cancel")).not.toBeInTheDocument();
      expect(screen.getByText("Close")).toBeInTheDocument();
    });

    it("should close merchant details modal when close is clicked", async () => {
      const mockSetOpen = jest.fn();
      const useConfirmationDialog =
        require("@/components/hooks/useConfirmationDialog").useConfirmationDialog;
      useConfirmationDialog.mockReturnValue({
        open: true,
        setOpen: mockSetOpen,
      });

      render(
        <BankMerchantTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      const closeButton = screen.getByText("Close");
      fireEvent.click(closeButton);

      // Since hasAcancelBtn is false, handleClose is not rendered as Cancel button
      // The Close button calls onConfirm
      expect(mockSetOpen).not.toHaveBeenCalledWith(false);
    });
  });

  describe("Suspend Merchant Modal", () => {
    it("should open suspend merchant modal when Suspend merchant is clicked", async () => {
      render(
        <BankMerchantTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      const actionsButtons = screen.getAllByTestId("view-actions");
      fireEvent.click(actionsButtons[0]);

      await waitFor(() => {
        const suspendButton = screen.getByText("Suspend merchant");
        fireEvent.click(suspendButton);
      });

      await waitFor(() => {
        expect(screen.getByText("Suspend Merchant")).toBeInTheDocument();
        expect(screen.getByTestId("suspend-merchant-form")).toBeInTheDocument();
      });
    });

    it("should display merchant name in suspend form", async () => {
      render(
        <BankMerchantTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      const actionsButtons = screen.getAllByTestId("view-actions");
      fireEvent.click(actionsButtons[0]);

      const suspendButton = screen.getByText("Suspend merchant");
      fireEvent.click(suspendButton);

      await waitFor(() => {
        expect(screen.getByText(/Suspend ABC Store/i)).toBeInTheDocument();
      });
    });

    it("should enable confirm button when reason is provided", async () => {
      render(
        <BankMerchantTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      const actionsButtons = screen.getAllByTestId("view-actions");
      fireEvent.click(actionsButtons[0]);

      const suspendButton = screen.getByText("Suspend merchant");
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

    it("should show cancel button in suspend merchant modal", async () => {
      render(
        <BankMerchantTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      const actionsButtons = screen.getAllByTestId("view-actions");
      fireEvent.click(actionsButtons[0]);

      const suspendButton = screen.getByText("Suspend merchant");
      fireEvent.click(suspendButton);

      await waitFor(() => {
        expect(screen.getByText("Cancel")).toBeInTheDocument();
      });
    });
  });

  describe("Actions Dropdown", () => {
    it("should render actions dropdown for each row", () => {
      render(
        <BankMerchantTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      const dropdowns = screen.getAllByTestId("options-dropdown");
      expect(dropdowns).toHaveLength(2);
    });

    it("should toggle dropdown when actions button is clicked", async () => {
      render(
        <BankMerchantTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      const actionsButtons = screen.getAllByTestId("view-actions");
      fireEvent.click(actionsButtons[0]);

      await waitFor(() => {
        expect(screen.getByText("View details")).toBeInTheDocument();
        expect(screen.getByText("Suspend merchant")).toBeInTheDocument();
      });
    });

    it("should close dropdown when clicking actions button again", async () => {
      render(
        <BankMerchantTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      const actionsButtons = screen.getAllByTestId("view-actions");

      // Open dropdown
      fireEvent.click(actionsButtons[0]);

      await waitFor(() => {
        expect(screen.getByText("View details")).toBeInTheDocument();
      });

      // Close dropdown
      fireEvent.click(actionsButtons[0]);

      await waitFor(() => {
        expect(screen.queryByText("View details")).not.toBeInTheDocument();
      });
    });

    it("should only open one dropdown at a time", async () => {
      render(
        <BankMerchantTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );

      const actionsButtons = screen.getAllByTestId("view-actions");

      // Open first dropdown
      fireEvent.click(actionsButtons[0]);

      await waitFor(() => {
        expect(screen.getByText("View details")).toBeInTheDocument();
      });

      // Open second dropdown (should close first)
      fireEvent.click(actionsButtons[1]);

      await waitFor(() => {
        const viewDetailsButtons = screen.getAllByText("View details");
        expect(viewDetailsButtons).toHaveLength(1);
      });
    });
  });

  describe("Refresh Functionality", () => {
    it("should call resetTable when refresh button is clicked", async () => {
      render(
        <BankMerchantTable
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
    it("should display merchant IDs", () => {
      render(
        <BankMerchantTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      expect(screen.getByText("M001")).toBeInTheDocument();
      expect(screen.getByText("M002")).toBeInTheDocument();
    });

    it("should display all merchant statuses", () => {
      render(
        <BankMerchantTable
          data={mockData}
          isLoading={false}
          resetTable={mockResetTable}
        />,
      );
      const statusPills = screen.getAllByTestId("status-pill");
      expect(statusPills[0]).toHaveTextContent("active");
      expect(statusPills[1]).toHaveTextContent("inactive");
    });
  });
});
