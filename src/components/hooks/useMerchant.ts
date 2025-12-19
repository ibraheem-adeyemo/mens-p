import { useState, useEffect, useCallback } from "react";
import {
  merchantActions,
  merchantDetail as defaultMerchantDetail,
  mockRequests,
} from "@/constants/mocks/mocks";
import { BankActionResponse, MerchantDetail } from "@/types/services/bank.type";
import { Requests } from "@/types/requests";

export type MerchantStatus = "Active" | "Inactive" | "Suspended" | "All";

export interface UseMerchantOptions {
  initialData?: BankActionResponse[];
  initialDetail?: MerchantDetail;
  initialrequestDetails?: Requests[];
  autoLoad?: boolean;
}

export const useMerchant = (options: UseMerchantOptions = {}) => {
  const {
    initialData = merchantActions,
    initialDetail = defaultMerchantDetail,
    initialrequestDetails = mockRequests,
    autoLoad = true,
  } = options;

  const [merchantData, setMerchantData] = useState<BankActionResponse[]>([]);
  const [merchantRequestData, setMerchantRequestData] =
    useState<Requests[]>(mockRequests);
  const [statusFilter, setStatusFilter] = useState<MerchantStatus>("All");
  const [merchantDetail, setMerchantDetail] = useState<
    MerchantDetail | undefined
  >();
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [originalData] = useState<BankActionResponse[]>(initialData);

  useEffect(() => {
    if (autoLoad) {
      setMerchantData(initialData);
      setMerchantRequestData(initialrequestDetails);
      setMerchantDetail(initialDetail);
    }
  }, [autoLoad, initialData, initialDetail]);

  const filterMerchants = useCallback(
    (status: MerchantStatus) => {
      setStatusFilter(status);

      if (status === "All") {
        setMerchantData(originalData);
        return;
      }

      const filtered = originalData.filter(
        (merchant) => merchant.status?.toLowerCase() === status.toLowerCase()
      );

      setMerchantData(filtered);
    },
    [originalData]
  );

  const filterMerchantsByCategory = useCallback(
    (category: string) => {
      if (!category || category === "All") {
        setMerchantData(originalData);
        return;
      }

      const filtered = originalData.filter(
        (merchant) =>
          merchant.category?.toLowerCase() === category.toLowerCase()
      );

      setMerchantData(filtered);
    },
    [originalData]
  );

  const searchMerchants = useCallback(
    (searchTerm: string) => {
      if (!searchTerm) {
        setMerchantData(originalData);
        return;
      }

      const filtered = originalData.filter(
        (merchant) =>
          merchant.merchantName
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          merchant.merchantId?.toLowerCase().includes(searchTerm.toLowerCase())
      );

      setMerchantData(filtered);
    },
    [originalData]
  );

  const refreshMerchants = useCallback(() => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setMerchantData(originalData);
      setIsLoading(false);
    }, 500);
  }, [originalData]);

  useEffect(() => {
    filterMerchants(statusFilter);
  }, [statusFilter, filterMerchants]);

  return {
    merchantRequestData,
    merchantData,
    merchantDetail,
    statusFilter,
    isLoading,
    setStatusFilter,
    filterMerchants,
    filterMerchantsByCategory,
    searchMerchants,
    refreshMerchants,
  };
};
