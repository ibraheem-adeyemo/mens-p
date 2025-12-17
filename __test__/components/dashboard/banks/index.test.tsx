import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import * as BankComponents from "@/components/dashboard/isw/banks";

describe("Bank Components Index", () => {
  describe("Module Exports", () => {
    it("should export BankActivitiesTable", () => {
      expect(BankComponents.BankActivitiesTable).toBeDefined();
      expect(typeof BankComponents.BankActivitiesTable).toBe("function");
    });

    it("should export BankDetails", () => {
      expect(BankComponents.BankDetails).toBeDefined();
      expect(typeof BankComponents.BankDetails).toBe("function");
    });

    it("should export BankFilter", () => {
      expect(BankComponents.BankFilter).toBeDefined();
      expect(typeof BankComponents.BankFilter).toBe("function");
    });

    it("should export BankMarchantTable", () => {
      expect(BankComponents.BankMarchantTable).toBeDefined();
      expect(typeof BankComponents.BankMarchantTable).toBe("function");
    });

    it("should export BankProfileDetails", () => {
      expect(BankComponents.BankProfileDetails).toBeDefined();
      expect(typeof BankComponents.BankProfileDetails).toBe("function");
    });

    it("should export BankTable", () => {
      expect(BankComponents.BankTable).toBeDefined();
      expect(typeof BankComponents.BankTable).toBe("function");
    });
  });

  describe("Component Rendering", () => {
    it("should render BankActivitiesTable when imported", () => {
      const { BankActivitiesTable } = BankComponents;
      expect(() =>
        render(<BankActivitiesTable activities={[]} />),
      ).not.toThrow();
    });

    it("should render BankDetails when imported", () => {
      const { BankDetails } = BankComponents;
      const mockBank = {
        id: "1",
        name: "Test Bank",
        code: "TB001",
        status: "active",
      };
      expect(() => render(<BankDetails bank={mockBank} />)).not.toThrow();
    });

    it("should render BankFilter when imported", () => {
      const { BankFilter } = BankComponents;
      expect(() =>
        render(<BankFilter onFilterChange={jest.fn()} />),
      ).not.toThrow();
    });

    it("should render BankMarchantTable when imported", () => {
      const { BankMarchantTable } = BankComponents;
      expect(() => render(<BankMarchantTable marchants={[]} />)).not.toThrow();
    });

    it("should render BankProfileDetails when imported", () => {
      const { BankProfileDetails } = BankComponents;
      const mockProfile = {
        id: "1",
        bankId: "bank-1",
        bankName: "Test Bank",
        bankCode: "TB001",
      };
      expect(() =>
        render(<BankProfileDetails profile={mockProfile} />),
      ).not.toThrow();
    });

    it("should render BankTable when imported", () => {
      const { BankTable } = BankComponents;
      expect(() => render(<BankTable banks={[]} />)).not.toThrow();
    });
  });

  describe("Named Exports", () => {
    it("should support named imports", () => {
      // Verify that destructuring works
      const {
        BankActivitiesTable,
        BankDetails,
        BankFilter,
        BankMarchantTable,
        BankProfileDetails,
        BankTable,
      } = BankComponents;

      expect(BankActivitiesTable).toBeDefined();
      expect(BankDetails).toBeDefined();
      expect(BankFilter).toBeDefined();
      expect(BankMarchantTable).toBeDefined();
      expect(BankProfileDetails).toBeDefined();
      expect(BankTable).toBeDefined();
    });

    it("should have correct component names", () => {
      expect(BankComponents.BankActivitiesTable.name).toBe(
        "BankActivitiesTable",
      );
      expect(BankComponents.BankDetails.name).toBe("BankDetails");
      expect(BankComponents.BankFilter.name).toBe("BankFilter");
      expect(BankComponents.BankMarchantTable.name).toBe("BankMarchantTable");
      expect(BankComponents.BankProfileDetails.name).toBe("BankProfileDetails");
      expect(BankComponents.BankTable.name).toBe("BankTable");
    });
  });

  describe("Type Safety", () => {
    it("should export components as React components", () => {
      const components = [
        BankComponents.BankActivitiesTable,
        BankComponents.BankDetails,
        BankComponents.BankFilter,
        BankComponents.BankMarchantTable,
        BankComponents.BankProfileDetails,
        BankComponents.BankTable,
      ];

      components.forEach((Component) => {
        expect(typeof Component).toBe("function");
        expect(Component.length).toBeLessThanOrEqual(1); // Should accept 0 or 1 argument (props)
      });
    });
  });

  describe("Module Structure", () => {
    it("should export exactly 6 components", () => {
      const exportedKeys = Object.keys(BankComponents);
      expect(exportedKeys.length).toBe(6);
    });

    it("should export only the expected components", () => {
      const expectedExports = [
        "BankActivitiesTable",
        "BankDetails",
        "BankFilter",
        "BankMarchantTable",
        "BankProfileDetails",
        "BankTable",
      ];

      const exportedKeys = Object.keys(BankComponents);
      expectedExports.forEach((exportName) => {
        expect(exportedKeys).toContain(exportName);
      });
    });
  });
});
