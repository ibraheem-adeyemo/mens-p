/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-require-imports */
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import BankDetails from "@/components/dashboard/isw/banks/bank-details";
import { BankDataDetail } from "@/types/services/bank.type";

// Mock dependencies
jest.mock("@/components/hooks/useBank", () => ({
  useBank: jest.fn(() => ({
    bankDetail: null,
    bankActivities: [],
    bankMerchants: [],
  })),
}));

jest.mock("@/components/dashboard/banks/bank-filter", () => {
  return function MockBankFilter() {
    return <div data-testid="bank-filter">Bank Filter Component</div>;
  };
});

jest.mock("@/components/dashboard/banks/bank-profile-details", () => ({
  BankProfileCard: ({ data }: any) => (
    <div data-testid="bank-profile-card">
      <p>Bank: {data?.name}</p>
      <p>Code: {data?.bankCode}</p>
    </div>
  ),
}));

jest.mock("@/components/dashboard/banks/bank-marchant-table", () => {
  return function MockBankMarchantTable({ data, resetTable, isLoading }: any) {
    return (
      <div data-testid="bank-merchant-table">
        <p>Merchants Count: {data?.length || 0}</p>
        <button onClick={resetTable}>Reset Merchants</button>
        {isLoading && <span>Loading merchants...</span>}
      </div>
    );
  };
});

jest.mock("@/components/dashboard/banks/bank-activities-table", () => {
  return function MockBankActivitiesTable({
    data,
    resetTable,
    isLoading,
  }: any) {
    return (
      <div data-testid="bank-activities-table">
        <p>Activities Count: {data?.length || 0}</p>
        <button onClick={resetTable}>Reset Activities</button>
        {isLoading && <span>Loading activities...</span>}
      </div>
    );
  };
});

describe("BankDetails Component", () => {
  const mockBankDetail: BankDataDetail = {
    id: "1",
    name: "First National Bank",
    email: "contact@firstnational.com",
    bankCode: "FNB001",
    status: "active",
    apiStatus: "Connected",
    logo: "/logo.png",
    activeMerchants: 150,
    totalMerchants: 200,
    growth: "+12%",
  };

  const mockBankMerchants = [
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

  const mockBankActivities = [
    {
      id: "1",
      action: "Login",
      user: "Admin",
      timestamp: "2025-12-10 10:00",
      status: "success",
    },
    {
      id: "2",
      action: "Update",
      user: "Manager",
      timestamp: "2025-12-09 15:30",
      status: "success",
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Component Rendering", () => {
    it("should render without crashing", () => {
      const { container } = render(<BankDetails />);
      expect(container).toBeInTheDocument();
    });

    it("should render BankFilter component", () => {
      render(<BankDetails />);
      expect(screen.getByTestId("bank-filter")).toBeInTheDocument();
    });

    it("should render tab headers", () => {
      render(<BankDetails />);
      expect(screen.getByText(/Marchants/i)).toBeInTheDocument();
      expect(screen.getByText("Activity Log")).toBeInTheDocument();
    });

    it("should display merchant count in tab header", () => {
      render(<BankDetails />);
      expect(screen.getByText("Marchants (3)")).toBeInTheDocument();
    });

    it("should render with correct layout classes", () => {
      const { container } = render(<BankDetails />);
      const mainContainer = container.firstChild;
      expect(mainContainer).toHaveClass("flex", "flex-col", "md:flex-row");
    });
  });

  describe("Tab Navigation", () => {
    it("should show Merchants tab by default", () => {
      render(<BankDetails />);
      expect(screen.getByTestId("bank-merchant-table")).toBeInTheDocument();
      expect(
        screen.queryByTestId("bank-activities-table"),
      ).not.toBeInTheDocument();
    });

    it("should highlight Merchants tab by default", () => {
      render(<BankDetails />);
      const merchantsTab = screen.getByText(/Marchants/i);
      expect(merchantsTab).toHaveClass("border-b-3");
      expect(merchantsTab).toHaveClass("border-button-primary-fill-enabled");
      expect(merchantsTab).toHaveClass("font-bold");
    });

    it("should switch to Activity Log tab when clicked", () => {
      render(<BankDetails />);
      const activityTab = screen.getByText("Activity Log");

      fireEvent.click(activityTab);

      expect(screen.getByTestId("bank-activities-table")).toBeInTheDocument();
      expect(
        screen.queryByTestId("bank-merchant-table"),
      ).not.toBeInTheDocument();
    });

    it("should highlight Activity Log tab when active", () => {
      render(<BankDetails />);
      const activityTab = screen.getByText("Activity Log");

      fireEvent.click(activityTab);

      expect(activityTab).toHaveClass("border-b-3");
      expect(activityTab).toHaveClass("border-button-primary-fill-enabled");
      expect(activityTab).toHaveClass("font-bold");
    });

    it("should switch back to Merchants tab when clicked", () => {
      render(<BankDetails />);
      const activityTab = screen.getByText("Activity Log");
      const merchantsTab = screen.getByText(/Marchants/i);

      // Switch to Activity Log
      fireEvent.click(activityTab);
      expect(screen.getByTestId("bank-activities-table")).toBeInTheDocument();

      // Switch back to Merchants
      fireEvent.click(merchantsTab);
      expect(screen.getByTestId("bank-merchant-table")).toBeInTheDocument();
      expect(
        screen.queryByTestId("bank-activities-table"),
      ).not.toBeInTheDocument();
    });

    it("should remove highlight from inactive tab", () => {
      render(<BankDetails />);
      const activityTab = screen.getByText("Activity Log");
      const merchantsTab = screen.getByText(/Marchants/i);

      fireEvent.click(activityTab);

      expect(merchantsTab).not.toHaveClass("border-b-3");
    });

    it("should allow multiple tab switches", () => {
      render(<BankDetails />);
      const merchantsTab = screen.getByText(/Marchants/i);
      const activityTab = screen.getByText("Activity Log");

      // Switch multiple times
      fireEvent.click(activityTab);
      fireEvent.click(merchantsTab);
      fireEvent.click(activityTab);
      fireEvent.click(merchantsTab);

      expect(screen.getByTestId("bank-merchant-table")).toBeInTheDocument();
    });
  });

  describe("BankProfileCard Integration", () => {
    it("should not render BankProfileCard when bankDetail is null", () => {
      const useBank = require("@/components/hooks/useBank").useBank;
      useBank.mockReturnValue({
        bankDetail: null,
        bankActivities: [],
        bankMerchants: [],
      });

      render(<BankDetails />);
      expect(screen.queryByTestId("bank-profile-card")).not.toBeInTheDocument();
    });

    it("should render BankProfileCard when bankDetail exists", () => {
      const useBank = require("@/components/hooks/useBank").useBank;
      useBank.mockReturnValue({
        bankDetail: mockBankDetail,
        bankActivities: [],
        bankMerchants: [],
      });

      render(<BankDetails />);
      expect(screen.getByTestId("bank-profile-card")).toBeInTheDocument();
    });

    it("should pass correct data to BankProfileCard", () => {
      const useBank = require("@/components/hooks/useBank").useBank;
      useBank.mockReturnValue({
        bankDetail: mockBankDetail,
        bankActivities: [],
        bankMerchants: [],
      });

      render(<BankDetails />);
      expect(screen.getByText("Bank: First National Bank")).toBeInTheDocument();
      expect(screen.getByText("Code: FNB001")).toBeInTheDocument();
    });
  });

  describe("BankMerchantTable Integration", () => {
    it("should render BankMerchantTable with correct data", () => {
      const useBank = require("@/components/hooks/useBank").useBank;
      useBank.mockReturnValue({
        bankDetail: null,
        bankActivities: [],
        bankMerchants: mockBankMerchants,
      });

      render(<BankDetails />);
      expect(screen.getByText("Merchants Count: 2")).toBeInTheDocument();
    });

    it("should handle empty merchants array", () => {
      const useBank = require("@/components/hooks/useBank").useBank;
      useBank.mockReturnValue({
        bankDetail: null,
        bankActivities: [],
        bankMerchants: [],
      });

      render(<BankDetails />);
      expect(screen.getByText("Merchants Count: 0")).toBeInTheDocument();
    });

    it("should pass isLoading false to BankMerchantTable", () => {
      render(<BankDetails />);
      expect(
        screen.queryByText("Loading merchants..."),
      ).not.toBeInTheDocument();
    });

    it("should handle reset merchants table", () => {
      const consoleSpy = jest.spyOn(console, "log").mockImplementation();
      render(<BankDetails />);

      const resetButton = screen.getByText("Reset Merchants");
      fireEvent.click(resetButton);

      expect(consoleSpy).toHaveBeenCalledWith("reset table");
      consoleSpy.mockRestore();
    });
  });

  describe("BankActivitiesTable Integration", () => {
    it("should render BankActivitiesTable when tab is active", () => {
      const useBank = require("@/components/hooks/useBank").useBank;
      useBank.mockReturnValue({
        bankDetail: null,
        bankActivities: mockBankActivities,
        bankMerchants: [],
      });

      render(<BankDetails />);
      const activityTab = screen.getByText("Activity Log");
      fireEvent.click(activityTab);

      expect(screen.getByText("Activities Count: 2")).toBeInTheDocument();
    });

    it("should handle empty activities array", () => {
      const useBank = require("@/components/hooks/useBank").useBank;
      useBank.mockReturnValue({
        bankDetail: null,
        bankActivities: [],
        bankMerchants: [],
      });

      render(<BankDetails />);
      const activityTab = screen.getByText("Activity Log");
      fireEvent.click(activityTab);

      expect(screen.getByText("Activities Count: 0")).toBeInTheDocument();
    });

    it("should pass isLoading false to BankActivitiesTable", () => {
      render(<BankDetails />);
      const activityTab = screen.getByText("Activity Log");
      fireEvent.click(activityTab);

      expect(
        screen.queryByText("Loading activities..."),
      ).not.toBeInTheDocument();
    });

    it("should handle reset activities table", () => {
      const consoleSpy = jest.spyOn(console, "log").mockImplementation();
      render(<BankDetails />);

      const activityTab = screen.getByText("Activity Log");
      fireEvent.click(activityTab);

      const resetButton = screen.getByText("Reset Activities");
      fireEvent.click(resetButton);

      expect(consoleSpy).toHaveBeenCalledWith("reset table");
      consoleSpy.mockRestore();
    });
  });

  describe("Layout and Responsive Design", () => {
    it("should have correct width classes for main content area", () => {
      const { container } = render(<BankDetails />);
      const mainContentArea = container.querySelector(".md\\:w-3\\/4");
      expect(mainContentArea).toBeInTheDocument();
    });

    it("should have correct width classes for sidebar", () => {
      const { container } = render(<BankDetails />);
      const sidebar = container.querySelector(".md\\:w-1\\/4");
      expect(sidebar).toBeInTheDocument();
    });

    it("should have gap between main content and sidebar", () => {
      const { container } = render(<BankDetails />);
      const mainContainer = container.firstChild;
      expect(mainContainer).toHaveClass("gap-[1rem]");
    });
  });

  describe("Tab Header Styling", () => {
    it("should have cursor pointer on tab headers", () => {
      const { container } = render(<BankDetails />);
      const tabHeader = container.querySelector(".cursor-pointer");
      expect(tabHeader).toBeInTheDocument();
    });

    it("should have correct gap between tabs", () => {
      const { container } = render(<BankDetails />);
      const tabHeader = container.querySelector(".gap-\\[2rem\\]");
      expect(tabHeader).toBeInTheDocument();
    });

    it("should apply text-primary color to tabs", () => {
      render(<BankDetails />);
      const merchantsTab = screen.getByText(/Marchants/i);
      expect(merchantsTab).toHaveClass("text-text-primary");
    });
  });

  describe("Full Integration Test", () => {
    it("should render all components together with data", () => {
      const useBank = require("@/components/hooks/useBank").useBank;
      useBank.mockReturnValue({
        bankDetail: mockBankDetail,
        bankActivities: mockBankActivities,
        bankMerchants: mockBankMerchants,
      });

      render(<BankDetails />);

      // Check all main components are rendered
      expect(screen.getByTestId("bank-filter")).toBeInTheDocument();
      expect(screen.getByTestId("bank-merchant-table")).toBeInTheDocument();
      expect(screen.getByTestId("bank-profile-card")).toBeInTheDocument();

      // Check data is passed correctly
      expect(screen.getByText("Merchants Count: 2")).toBeInTheDocument();
      expect(screen.getByText("Bank: First National Bank")).toBeInTheDocument();
    });

    it("should maintain state across component interactions", () => {
      const useBank = require("@/components/hooks/useBank").useBank;
      useBank.mockReturnValue({
        bankDetail: mockBankDetail,
        bankActivities: mockBankActivities,
        bankMerchants: mockBankMerchants,
      });

      render(<BankDetails />);

      // Initially on Merchants tab
      expect(screen.getByTestId("bank-merchant-table")).toBeInTheDocument();
      expect(screen.getByText("Bank: First National Bank")).toBeInTheDocument();

      // Switch to Activities tab
      fireEvent.click(screen.getByText("Activity Log"));
      expect(screen.getByTestId("bank-activities-table")).toBeInTheDocument();

      // BankProfileCard should still be visible
      expect(screen.getByText("Bank: First National Bank")).toBeInTheDocument();

      // Switch back to Merchants tab
      fireEvent.click(screen.getByText(/Marchants/i));
      expect(screen.getByTestId("bank-merchant-table")).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("should handle undefined data gracefully", () => {
      const useBank = require("@/components/hooks/useBank").useBank;
      useBank.mockReturnValue({
        bankDetail: undefined,
        bankActivities: undefined,
        bankMerchants: undefined,
      });

      render(<BankDetails />);
      expect(screen.getByTestId("bank-filter")).toBeInTheDocument();
    });

    it("should handle null merchantsArray", () => {
      const useBank = require("@/components/hooks/useBank").useBank;
      useBank.mockReturnValue({
        bankDetail: null,
        bankActivities: null,
        bankMerchants: null,
      });

      render(<BankDetails />);
      expect(screen.getByTestId("bank-merchant-table")).toBeInTheDocument();
    });

    it("should render correctly with large merchant count", () => {
      const useBank = require("@/components/hooks/useBank").useBank;
      const largeMerchantList = Array.from({ length: 100 }, (_, i) => ({
        id: `${i}`,
        merchantName: `Merchant ${i}`,
        merchantId: `M${i}`,
        category: "Retail",
        lastLogin: "2025-12-10",
        status: "active",
      }));

      useBank.mockReturnValue({
        bankDetail: null,
        bankActivities: [],
        bankMerchants: largeMerchantList,
      });

      render(<BankDetails />);
      expect(screen.getByText("Merchants Count: 100")).toBeInTheDocument();
    });
  });
});
