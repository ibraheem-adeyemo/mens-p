import { useState, useEffect } from "react";
import { bankActions } from "@/constants/mocks/mocks";
import { BankActionResponse } from "@/types/services/bank.type";

export type BankStatus = "Active" | "Suspended" | "All";

export const useBank = () => {
  const [bankData, setBankData] = useState<BankActionResponse[]>([]);
  const [statusFilter, setStatusFilter] = useState<BankStatus>("All");

  useEffect(() => {
    setBankData(bankActions);
  }, []);

  const filterBank = (status: BankStatus) => {
    setStatusFilter(status);

    if (status === "All") {
      setBankData(bankActions);
      return;
    }

    const filtered = bankActions.filter(
      (bank) => bank.status?.toLowerCase() === status.toLowerCase(),
    );

    setBankData(filtered);
  };

  useEffect(() => {
    filterBank(statusFilter);
    console.log(statusFilter, "use bank hook ===");
  }, [statusFilter]);

  return {
    bankData,
    setStatusFilter,
  };
};
