/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-require-imports */
import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import MerchantDetails, {
  BankPill,
  MerchantDetailItem,
} from "@/components/dashboard/isw/merchants/merchant-detail";
import { MerchantDetail } from "@/types/services/bank.type";

// Mock dependencies
jest.mock("@/components/ui/table/status-pill", () => {
  return function MockStatusPill({ text }: any) {
    return <span data-testid="status-pill">{text}</span>;
  };
});

jest.mock("@/components/dashboard/merchants/merchant-details-config", () => ({
  merchantDetailsConfig: jest.fn((merchant: any) => [
    { label: "Merchant Name", value: merchant.name },
    { label: "Merchant ID", value: merchant.merchantId },
    { label: "Category", value: merchant.category },
    { label: "Registration Date", value: merchant.registrationDate },
    { label: "Last Login", value: merchant.lastLogin },
  ]),
}));

describe("BankPill Component", () => {
  it("should render with label", () => {
    render(<BankPill label="First Bank" />);
    expect(screen.getByText("First Bank")).toBeInTheDocument();
  });

  it("should apply correct styling classes", () => {
    const { container } = render(<BankPill label="Test Bank" />);
    const pill = container.querySelector("span");
    expect(pill).toHaveClass("bg-gray-100");
    expect(pill).toHaveClass("text-text-primary");
    expect(pill).toHaveClass("px-4");
    expect(pill).toHaveClass("py-2");
    expect(pill).toHaveClass("rounded-lg");
    expect(pill).toHaveClass("text-sm");
  });

  it("should render with special characters in label", () => {
    render(<BankPill label="Bank & Trust Co." />);
    expect(screen.getByText("Bank & Trust Co.")).toBeInTheDocument();
  });

  it("should render with numeric label", () => {
    render(<BankPill label="123" />);
    expect(screen.getByText("123")).toBeInTheDocument();
  });

  it("should render with empty label", () => {
    render(<BankPill label="" />);
    const pill = screen.getByText("");
    expect(pill).toBeInTheDocument();
  });
});

describe("MerchantDetailItem Component", () => {
  it("should render label and string value", () => {
    render(<MerchantDetailItem label="Merchant Name" value="ABC Store" />);
    expect(screen.getByText("Merchant Name")).toBeInTheDocument();
    expect(screen.getByText("ABC Store")).toBeInTheDocument();
  });

  it("should render label and numeric value", () => {
    render(<MerchantDetailItem label="Total Sales" value={1500} />);
    expect(screen.getByText("Total Sales")).toBeInTheDocument();
    expect(screen.getByText("1500")).toBeInTheDocument();
  });

  it("should apply uppercase to label", () => {
    render(<MerchantDetailItem label="test label" value="value" />);
    const label = screen.getByText("test label");
    expect(label).toHaveClass("uppercase");
  });

  it("should apply correct styling to label", () => {
    render(<MerchantDetailItem label="Label" value="Value" />);
    const label = screen.getByText("Label");
    expect(label).toHaveClass("text-xs");
    expect(label).toHaveClass("font-medium");
    expect(label).toHaveClass("text-text-secondary");
  });

  it("should apply correct styling to value", () => {
    render(<MerchantDetailItem label="Label" value="Value" />);
    const value = screen.getByText("Value");
    expect(value).toHaveClass("text-base");
    expect(value).toHaveClass("font-semibold");
    expect(value).toHaveClass("text-text-primary");
  });

  it("should render with zero as value", () => {
    render(<MerchantDetailItem label="Count" value={0} />);
    expect(screen.getByText("0")).toBeInTheDocument();
  });

  it("should render with negative numeric value", () => {
    render(<MerchantDetailItem label="Balance" value={-100} />);
    expect(screen.getByText("-100")).toBeInTheDocument();
  });

  it("should render with empty string value", () => {
    render(<MerchantDetailItem label="Optional Field" value="" />);
    const value = screen.getByText("");
    expect(value).toHaveClass("font-semibold");
  });
});

describe("MerchantDetails Component", () => {
  const mockMerchant: MerchantDetail = {
    id: "1",
    name: "ABC Store",
    email: "",
    rcTin: "",
    merchantId: "M001",
    category: "Retail",
    registrationDate: "2024-01-15",
    lastLogin: "2025-12-10",
    status: "active",
    linkedBanks: ["First Bank", "Second Bank", "Third Bank"],
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Component Rendering", () => {
    it("should render without crashing", () => {
      render(<MerchantDetails merchant={mockMerchant} />);
      expect(screen.getByText("ABC Store")).toBeInTheDocument();
    });

    it("should render all merchant details from config", () => {
      render(<MerchantDetails merchant={mockMerchant} />);
      expect(screen.getByText("Merchant Name")).toBeInTheDocument();
      expect(screen.getByText("ABC Store")).toBeInTheDocument();
      expect(screen.getByText("Merchant ID")).toBeInTheDocument();
      expect(screen.getByText("M001")).toBeInTheDocument();
      expect(screen.getByText("Category")).toBeInTheDocument();
      expect(screen.getByText("Retail")).toBeInTheDocument();
    });

    it("should render Current Status section", () => {
      render(<MerchantDetails merchant={mockMerchant} />);
      expect(screen.getByText("Current Status")).toBeInTheDocument();
    });

    it("should render status pill with correct value", () => {
      render(<MerchantDetails merchant={mockMerchant} />);
      const statusPill = screen.getByTestId("status-pill");
      expect(statusPill).toHaveTextContent("active");
    });

    it("should render Linked Banks section", () => {
      render(<MerchantDetails merchant={mockMerchant} />);
      expect(screen.getByText("Linked Banks")).toBeInTheDocument();
    });

    it("should render all linked banks", () => {
      render(<MerchantDetails merchant={mockMerchant} />);
      expect(screen.getByText("First Bank")).toBeInTheDocument();
      expect(screen.getByText("Second Bank")).toBeInTheDocument();
      expect(screen.getByText("Third Bank")).toBeInTheDocument();
    });

    it("should render correct number of bank pills", () => {
      render(<MerchantDetails merchant={mockMerchant} />);
      const bankPills = screen.getAllByText(/Bank/);
      // Should find "First Bank", "Second Bank", "Third Bank", and "Linked Banks" label
      expect(bankPills.length).toBeGreaterThanOrEqual(3);
    });
  });

  describe("Grid Layout", () => {
    it("should have grid layout for details", () => {
      const { container } = render(<MerchantDetails merchant={mockMerchant} />);
      const grid = container.querySelector(".grid.grid-cols-2");
      expect(grid).toBeInTheDocument();
    });

    it("should have correct gap in grid", () => {
      const { container } = render(<MerchantDetails merchant={mockMerchant} />);
      const grid = container.querySelector(".gap-8");
      expect(grid).toBeInTheDocument();
    });

    it("should have space-y-6 for main container", () => {
      const { container } = render(<MerchantDetails merchant={mockMerchant} />);
      const mainContainer = container.querySelector(".space-y-6");
      expect(mainContainer).toBeInTheDocument();
    });
  });

  describe("Linked Banks Section", () => {
    it("should render with single linked bank", () => {
      const singleBankMerchant = {
        ...mockMerchant,
        linkedBanks: ["Only Bank"],
      };
      render(<MerchantDetails merchant={singleBankMerchant} />);
      expect(screen.getByText("Only Bank")).toBeInTheDocument();
    });

    it("should render with empty linked banks array", () => {
      const noBanksMerchant = {
        ...mockMerchant,
        linkedBanks: [],
      };
      render(<MerchantDetails merchant={noBanksMerchant} />);
      expect(screen.getByText("Linked Banks")).toBeInTheDocument();
      // Should not find any bank pills
      expect(screen.queryByText("First Bank")).not.toBeInTheDocument();
    });

    it("should render with many linked banks", () => {
      const manyBanksMerchant = {
        ...mockMerchant,
        linkedBanks: [
          "Bank 1",
          "Bank 2",
          "Bank 3",
          "Bank 4",
          "Bank 5",
          "Bank 6",
        ],
      };
      render(<MerchantDetails merchant={manyBanksMerchant} />);
      expect(screen.getByText("Bank 1")).toBeInTheDocument();
      expect(screen.getByText("Bank 6")).toBeInTheDocument();
    });

    it("should have flex-wrap for bank pills", () => {
      const { container } = render(<MerchantDetails merchant={mockMerchant} />);
      const bankContainer = container.querySelector(".flex.flex-wrap");
      expect(bankContainer).toBeInTheDocument();
    });

    it("should have correct gap between bank pills", () => {
      const { container } = render(<MerchantDetails merchant={mockMerchant} />);
      const bankContainer = container.querySelector(".gap-3");
      expect(bankContainer).toBeInTheDocument();
    });
  });

  describe("merchantDetailsConfig Integration", () => {
    it("should call merchantDetailsConfig with merchant data", () => {
      const merchantDetailsConfig =
        require("./merchant-details-config").merchantDetailsConfig;
      render(<MerchantDetails merchant={mockMerchant} />);
      expect(merchantDetailsConfig).toHaveBeenCalledWith(mockMerchant);
    });

    it("should render all items returned by config", () => {
      render(<MerchantDetails merchant={mockMerchant} />);
      // All 5 detail items should be rendered
      expect(screen.getByText("Merchant Name")).toBeInTheDocument();
      expect(screen.getByText("Merchant ID")).toBeInTheDocument();
      expect(screen.getByText("Category")).toBeInTheDocument();
      expect(screen.getByText("Registration Date")).toBeInTheDocument();
      expect(screen.getByText("Last Login")).toBeInTheDocument();
    });
  });

  describe("Different Status Values", () => {
    it("should render with active status", () => {
      render(<MerchantDetails merchant={mockMerchant} />);
      const statusPill = screen.getByTestId("status-pill");
      expect(statusPill).toHaveTextContent("active");
    });

    it("should render with inactive status", () => {
      const inactiveMerchant = {
        ...mockMerchant,
        status: "inactive",
      };
      render(<MerchantDetails merchant={inactiveMerchant} />);
      const statusPill = screen.getByTestId("status-pill");
      expect(statusPill).toHaveTextContent("inactive");
    });

    it("should render with pending status", () => {
      const pendingMerchant = {
        ...mockMerchant,
        status: "pending",
      };
      render(<MerchantDetails merchant={pendingMerchant} />);
      const statusPill = screen.getByTestId("status-pill");
      expect(statusPill).toHaveTextContent("pending");
    });

    it("should render with suspended status", () => {
      const suspendedMerchant = {
        ...mockMerchant,
        status: "suspended",
      };
      render(<MerchantDetails merchant={suspendedMerchant} />);
      const statusPill = screen.getByTestId("status-pill");
      expect(statusPill).toHaveTextContent("suspended");
    });
  });

  describe("Different Merchant Data", () => {
    it("should render different merchant name", () => {
      const differentMerchant = {
        ...mockMerchant,
        name: "XYZ Electronics",
      };
      render(<MerchantDetails merchant={differentMerchant} />);
      expect(screen.getByText("XYZ Electronics")).toBeInTheDocument();
    });

    it("should render different merchant ID", () => {
      const differentMerchant = {
        ...mockMerchant,
        merchantId: "M999",
      };
      render(<MerchantDetails merchant={differentMerchant} />);
      expect(screen.getByText("M999")).toBeInTheDocument();
    });

    it("should render different category", () => {
      const differentMerchant = {
        ...mockMerchant,
        category: "Electronics",
      };
      render(<MerchantDetails merchant={differentMerchant} />);
      expect(screen.getByText("Electronics")).toBeInTheDocument();
    });

    it("should render different dates", () => {
      const differentMerchant = {
        ...mockMerchant,
        registrationDate: "2023-05-20",
        lastLogin: "2025-11-30",
      };
      render(<MerchantDetails merchant={differentMerchant} />);
      expect(screen.getByText("2023-05-20")).toBeInTheDocument();
      expect(screen.getByText("2025-11-30")).toBeInTheDocument();
    });
  });

  describe("Styling and Layout", () => {
    it("should have correct label styling", () => {
      render(<MerchantDetails merchant={mockMerchant} />);
      const labels = screen.getAllByText(/Current Status|Linked Banks/i);
      labels.forEach((label) => {
        expect(label).toHaveClass("text-xs");
        expect(label).toHaveClass("font-medium");
        expect(label).toHaveClass("uppercase");
        expect(label).toHaveClass("text-text-secondary");
      });
    });

    it("should have space-y-1 for detail items", () => {
      const { container } = render(<MerchantDetails merchant={mockMerchant} />);
      const detailItems = container.querySelectorAll(".space-y-1");
      expect(detailItems.length).toBeGreaterThan(0);
    });

    it("should have space-y-2 for linked banks section", () => {
      const { container } = render(<MerchantDetails merchant={mockMerchant} />);
      const linkedBanksSection = container.querySelector(".space-y-2");
      expect(linkedBanksSection).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("should handle merchant with special characters in name", () => {
      const specialMerchant = {
        ...mockMerchant,
        name: "O'Reilly & Associates",
      };
      render(<MerchantDetails merchant={specialMerchant} />);
      expect(screen.getByText("O'Reilly & Associates")).toBeInTheDocument();
    });

    it("should handle banks with long names", () => {
      const longNameMerchant = {
        ...mockMerchant,
        linkedBanks: ["Very Long Bank Name That Might Wrap To Multiple Lines"],
      };
      render(<MerchantDetails merchant={longNameMerchant} />);
      expect(
        screen.getByText(
          "Very Long Bank Name That Might Wrap To Multiple Lines"
        )
      ).toBeInTheDocument();
    });

    it("should handle merchant with no registration date", () => {
      const noDateMerchant = {
        ...mockMerchant,
        registrationDate: "",
      };
      render(<MerchantDetails merchant={noDateMerchant} />);
      expect(screen.getByText("Registration Date")).toBeInTheDocument();
    });

    it("should handle banks with duplicate names", () => {
      const duplicateBanksMerchant = {
        ...mockMerchant,
        linkedBanks: ["Same Bank", "Same Bank", "Same Bank"],
      };
      render(<MerchantDetails merchant={duplicateBanksMerchant} />);
      const bankPills = screen.getAllByText("Same Bank");
      expect(bankPills).toHaveLength(3);
    });
  });

  describe("Accessibility", () => {
    it("should render semantic HTML structure", () => {
      const { container } = render(<MerchantDetails merchant={mockMerchant} />);
      const paragraphs = container.querySelectorAll("p");
      expect(paragraphs.length).toBeGreaterThan(0);
    });

    it("should have proper text hierarchy", () => {
      render(<MerchantDetails merchant={mockMerchant} />);
      const labels = screen.getAllByText(/Merchant Name|Current Status/i);
      labels.forEach((label) => {
        expect(label.tagName).toBe("P");
      });
    });
  });
});
