/* eslint-disable @next/next/no-img-element */
import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import {
  Card,
  StatusBadge,
  MetricItem,
  BankProfileCard,
} from "@/components/dashboard/isw/banks/bank-profile-details";
import { BankDataDetail } from "@/types/services/bank.type";

// Mock Next.js Image component
jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: any) => {
    return <img {...props} alt={props.alt} />;
  },
}));

describe("Card Component", () => {
  it("should render children", () => {
    render(
      <Card>
        <div>Test Content</div>
      </Card>,
    );
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("should render title when provided", () => {
    render(
      <Card title="Test Title">
        <div>Content</div>
      </Card>,
    );
    expect(screen.getByText("Test Title")).toBeInTheDocument();
  });

  it("should not render title when not provided", () => {
    render(
      <Card>
        <div>Content</div>
      </Card>,
    );
    expect(screen.queryByText("Test Title")).not.toBeInTheDocument();
  });

  it("should apply custom className", () => {
    const { container } = render(
      <Card className="custom-class">
        <div>Content</div>
      </Card>,
    );
    expect(container.firstChild).toHaveClass("custom-class");
  });
});

describe("StatusBadge Component", () => {
  it("should render active status with correct styling", () => {
    render(<StatusBadge status="active" />);
    const badge = screen.getByText("active");
    expect(badge).toBeInTheDocument();
    expect(badge.parentElement).toHaveClass("bg-green-100");
  });

  it("should render Active status with correct styling (capitalized)", () => {
    render(<StatusBadge status="Active" />);
    const badge = screen.getByText("Active");
    expect(badge).toBeInTheDocument();
    expect(badge.parentElement).toHaveClass("bg-green-100");
  });

  it("should render inactive status with correct styling", () => {
    render(<StatusBadge status="inactive" />);
    const badge = screen.getByText("inactive");
    expect(badge).toBeInTheDocument();
    expect(badge.parentElement).toHaveClass("bg-red-100");
  });

  it("should render ACTIVE status (uppercase) with correct styling", () => {
    render(<StatusBadge status="ACTIVE" />);
    const badge = screen.getByText("ACTIVE");
    expect(badge).toBeInTheDocument();
    expect(badge.parentElement).toHaveClass("bg-green-100");
  });

  it("should handle any non-active status as inactive", () => {
    render(<StatusBadge status="pending" />);
    const badge = screen.getByText("pending");
    expect(badge).toBeInTheDocument();
    expect(badge.parentElement).toHaveClass("bg-red-100");
  });
});

describe("MetricItem Component", () => {
  it("should render label and value", () => {
    render(<MetricItem label="Total Users" value="1,234" growth="" />);
    expect(screen.getByText("Total Users")).toBeInTheDocument();
    expect(screen.getByText("1,234")).toBeInTheDocument();
  });

  it("should render numeric value", () => {
    render(<MetricItem label="Count" value={500} growth="" />);
    expect(screen.getByText("Count")).toBeInTheDocument();
    expect(screen.getByText("500")).toBeInTheDocument();
  });

  it("should render growth when provided", () => {
    render(<MetricItem label="Revenue" value="$10,000" growth="+15%" />);
    expect(screen.getByText("Revenue")).toBeInTheDocument();
    expect(screen.getByText("$10,000")).toBeInTheDocument();
    expect(screen.getByText("+15%")).toBeInTheDocument();
  });

  it("should not render growth section when growth is empty", () => {
    render(<MetricItem label="Revenue" value="$10,000" growth="" />);
    expect(screen.queryByText(/\+/)).not.toBeInTheDocument();
  });

  it("should render negative growth", () => {
    render(<MetricItem label="Sales" value="100" growth="-5%" />);
    expect(screen.getByText("-5%")).toBeInTheDocument();
  });
});

describe("BankProfileCard Component", () => {
  // Fixed mock data to match what the component actually expects
  const mockBankData: BankDataDetail = {
    id: "1",
    name: "First National Bank",
    email: "contact@firstnational.com",
    bankCode: "FNB001",
    status: "active", // Changed from apiStatus
    apiStatus: "Connected", // Keep this as component uses it
    logo: "/images/bank-logo.png", // Changed from logoUrl
    activeMerchants: 150,
    totalMerchants: 200,
    growth: "+12%", // Changed from merchantGrowth
  };

  it("should render bank name", () => {
    render(<BankProfileCard data={mockBankData} />);
    expect(screen.getByText("First National Bank")).toBeInTheDocument();
  });

  it("should render bank email", () => {
    render(<BankProfileCard data={mockBankData} />);
    expect(screen.getByText("contact@firstnational.com")).toBeInTheDocument();
  });

  it("should render bank code label and value", () => {
    render(<BankProfileCard data={mockBankData} />);
    expect(screen.getByText("Bank Code")).toBeInTheDocument();
    expect(screen.getByText("FNB001")).toBeInTheDocument();
  });

  it("should render bank logo", () => {
    render(<BankProfileCard data={mockBankData} />);
    const logo = screen.getByAltText("bank logo");
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("src", "/images/bank-logo.png");
  });

  it("should render status badge", () => {
    render(<BankProfileCard data={mockBankData} />);
    expect(screen.getByText("active")).toBeInTheDocument();
  });

  it("should render API status", () => {
    render(<BankProfileCard data={mockBankData} />);
    expect(screen.getByText("API Status")).toBeInTheDocument();
    expect(screen.getByText("Connected")).toBeInTheDocument();
  });

  it("should render active merchants metric", () => {
    render(<BankProfileCard data={mockBankData} />);
    expect(screen.getByText("Active Merchants")).toBeInTheDocument();
    expect(screen.getByText("150")).toBeInTheDocument();
  });

  it("should render growth when provided", () => {
    render(<BankProfileCard data={mockBankData} />);
    expect(screen.getByText("+12%")).toBeInTheDocument();
  });

  it("should handle inactive status", () => {
    const inactiveBankData = {
      ...mockBankData,
      status: "inactive",
    };
    render(<BankProfileCard data={inactiveBankData} />);
    const badge = screen.getByText("inactive");
    expect(badge).toBeInTheDocument();
    expect(badge.parentElement).toHaveClass("bg-red-100");
  });

  it("should handle zero active merchants", () => {
    const zeroMerchantsData = {
      ...mockBankData,
      activeMerchants: 0,
    };
    render(<BankProfileCard data={zeroMerchantsData} />);
    expect(screen.getByText("0")).toBeInTheDocument();
  });

  it("should handle missing growth data", () => {
    const noGrowthData = {
      ...mockBankData,
      growth: "",
    };
    render(<BankProfileCard data={noGrowthData} />);
    expect(screen.getByText("Active Merchants")).toBeInTheDocument();
    // Growth should not be rendered
    expect(screen.queryByText(/\+/)).not.toBeInTheDocument();
  });

  it("should render all sections together", () => {
    render(<BankProfileCard data={mockBankData} />);

    // Top section
    expect(screen.getByText("First National Bank")).toBeInTheDocument();
    expect(screen.getByText("contact@firstnational.com")).toBeInTheDocument();
    expect(screen.getByText("FNB001")).toBeInTheDocument();

    // Status section
    expect(screen.getByText("API Status")).toBeInTheDocument();
    expect(screen.getByText("Connected")).toBeInTheDocument();

    // Metrics section
    expect(screen.getByText("Active Merchants")).toBeInTheDocument();
    expect(screen.getByText("150")).toBeInTheDocument();
    expect(screen.getByText("+12%")).toBeInTheDocument();
  });

  it("should handle negative growth", () => {
    const negativeGrowthData = {
      ...mockBankData,
      growth: "-8%",
    };
    render(<BankProfileCard data={negativeGrowthData} />);
    expect(screen.getByText("-8%")).toBeInTheDocument();
  });

  it("should handle different bank names", () => {
    const differentBank = {
      ...mockBankData,
      name: "Global Trust Bank",
    };
    render(<BankProfileCard data={differentBank} />);
    expect(screen.getByText("Global Trust Bank")).toBeInTheDocument();
  });

  it("should render Status Metrics section title", () => {
    render(<BankProfileCard data={mockBankData} />);
    expect(screen.getByText("Status Metrics")).toBeInTheDocument();
  });

  it("should handle disconnected API status", () => {
    const disconnectedData = {
      ...mockBankData,
      apiStatus: "Disconnected",
    };
    render(<BankProfileCard data={disconnectedData} />);
    expect(screen.getByText("Disconnected")).toBeInTheDocument();
  });
});

describe("BankProfileCard Integration", () => {
  it("should maintain structure with all components working together", () => {
    const mockData: BankDataDetail = {
      id: "test-123",
      name: "Test Bank",
      email: "test@bank.com",
      bankCode: "TB123",
      status: "active",
      apiStatus: "Connected",
      logo: "/test-logo.png",
      activeMerchants: 50,
      totalMerchants: 100,
      growth: "+5%",
    };

    const { container } = render(<BankProfileCard data={mockData} />);

    // Check that the component renders without errors
    expect(container).toBeInTheDocument();

    // Verify key elements are present
    expect(screen.getByText("Test Bank")).toBeInTheDocument();
    expect(screen.getByText("test@bank.com")).toBeInTheDocument();
    expect(screen.getByText("TB123")).toBeInTheDocument();
    expect(screen.getByText("API Status")).toBeInTheDocument();
    expect(screen.getByText("Active Merchants")).toBeInTheDocument();
  });
});
