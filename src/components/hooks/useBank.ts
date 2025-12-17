import { useState, useEffect } from "react";
import {
  bankActions,
  bankMerchantsData,
  bankActivities as bankActivitiesData,
  bankDetail as bankDataDetail,
} from "@/constants/mocks/mocks";
import {
  BankActionResponse,
  BankActivityResponse,
  BankDataDetail,
  BankMarchantResponse,
} from "@/types/services/bank.type";

export type BankStatus = "Active" | "Suspended" | "All";

export const useBank = () => {
  const [bankData, setBankData] = useState<BankActionResponse[]>([]);
  const [statusFilter, setStatusFilter] = useState<BankStatus>("All");
  const [bankMerchants, setBankMerchants] = useState<BankMarchantResponse[]>(
    [],
  );
  const [bankActivities, setBankActivities] = useState<BankActivityResponse[]>(
    [],
  );
  const [bankDetail, setBankDetail] = useState<BankDataDetail | undefined>();

  useEffect(() => {
    setBankData(bankActions);
    setBankMerchants(bankMerchantsData);
    setBankActivities(bankActivitiesData);
    setBankDetail(bankDataDetail);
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
    bankDetail,
    bankMerchants,
    bankActivities,
    setStatusFilter,
  };
};
