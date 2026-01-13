"use client";

import React from "react";
import { RequestFilter } from "./request-filter";
import RequestManagementTable from "./request-table";
import { useRequestManagement } from "@/components/hooks/useRequestManagement";
import { Requests } from "@/types/requests";

const RequestManagement = () => {
  const {
    requestData,
    isLoading,
    filterRequestsByStatus,
    searchRequests,
    filterRequestsByDate,
    refreshRequests,
  } = useRequestManagement();

  const handleViewDetails = (request: Requests) => {
    // TODO: Implement view details functionality
    console.log("View details for request:", request);
  };

  return (
    <div className="flex flex-col gap-[1rem]">
      <div>
        <RequestFilter
          onStatusChange={filterRequestsByStatus}
          onSearch={searchRequests}
          onDateChange={filterRequestsByDate}
        />
      </div>
      <div>
        <RequestManagementTable
          data={requestData}
          resetTable={refreshRequests}
          isLoading={isLoading}
          onViewDetails={handleViewDetails}
        />
      </div>
    </div>
  );
};

export default RequestManagement;
