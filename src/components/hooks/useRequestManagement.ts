import { useState, useCallback, useEffect } from "react";
import { Requests } from "@/types/requests";
import { mockRequests } from "@/constants/mocks/mocks";

export type RequestStatus = "All" | "Paid" | "Pending" | "Declined";

interface UseRequestManagementOptions {
  initialData?: Requests[];
}

export const useRequestManagement = (
  options: UseRequestManagementOptions = {}
) => {
  const [allRequests] = useState<Requests[]>(
    options.initialData || mockRequests
  );
  const [requestData, setRequestData] = useState<Requests[]>(
    options.initialData || mockRequests
  );
  const [statusFilter, setStatusFilter] = useState<RequestStatus>("All");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<string>("");

  // Apply all filters
  const applyFilters = useCallback(() => {
    let filtered = [...allRequests];

    // Filter by status
    if (statusFilter !== "All") {
      filtered = filtered.filter(
        (request) =>
          request.status?.toLowerCase() === statusFilter.toLowerCase()
      );
    }

    // Filter by search term (customer name or request ID)
    if (searchTerm) {
      filtered = filtered.filter(
        (request) =>
          request.customer?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          request.requestId?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by date
    if (selectedDate) {
      filtered = filtered.filter((request) => request.date === selectedDate);
    }

    setRequestData(filtered);
  }, [allRequests, statusFilter, searchTerm, selectedDate]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const filterRequestsByStatus = useCallback((status: RequestStatus) => {
    setStatusFilter(status);
  }, []);

  const searchRequests = useCallback((search: string) => {
    setSearchTerm(search);
  }, []);

  const filterRequestsByDate = useCallback((date: string) => {
    setSelectedDate(date);
  }, []);

  const refreshRequests = useCallback(() => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setRequestData([...allRequests]);
      setIsLoading(false);
    }, 500);
  }, [allRequests]);

  return {
    requestData,
    statusFilter,
    isLoading,
    filterRequestsByStatus,
    searchRequests,
    filterRequestsByDate,
    refreshRequests,
  };
};
