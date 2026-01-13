"use client";
import DataTable from "@/components/ui/table/data-table";
import { ColumnDef } from "@tanstack/react-table";
import React, { useState } from "react";
import StatusPill from "@/components/ui/table/status-pill";
import { Requests } from "@/types/requests";
import OptionsDropdown, {
  DropdownItem,
} from "@/components/ui/dropdown/options-dropdown";

const RequestManagementTable = ({
  data,
  resetTable,
  isLoading,
  onViewDetails,
}: {
  data: Requests[];
  isLoading: boolean;
  resetTable: () => void;
  onViewDetails?: (request: Requests) => void;
}) => {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  const toggleDropdown = (id: string) => {
    setOpenDropdownId((prev) => (prev === id ? null : id));
  };

  const columns: ColumnDef<Requests>[] = [
    {
      accessorKey: "requestId",
      header: "Request ID",
    },
    {
      accessorKey: "customer",
      header: "Customer",
    },
    {
      accessorKey: "amount",
      header: "Amount(N)",
      cell: ({ row }) => {
        const amount = row.original.amount;
        return <span>{amount}</span>;
      },
    },
    {
      accessorKey: "recipientBank",
      header: "Recipient Bank",
      cell: ({ row }) => {
        const bank = row.original.recipientBank;
        return <span>{bank || "N/A"}</span>;
      },
    },
    {
      accessorKey: "date",
      header: "Date",
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: (info) => {
        return (
          <StatusPill text={String(info.getValue())} isLoading={isLoading} />
        );
      },
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => {
        const request = row.original;
        const dropdownItems: DropdownItem[] = [
          {
            label: "View Details",
            onClick: () => {
              onViewDetails?.(request);
            },
          },
          {
            label: "Resend Notification",
            onClick: () => {
              onViewDetails?.(request);
            },
          },
          {
            label: "Cancel Request",
            onClick: () => {
              onViewDetails?.(request);
            },
          },
        ];

        return (
          <OptionsDropdown
            isOpen={openDropdownId === request.requestId}
            toggleOpen={() => toggleDropdown(request.requestId!)}
            items={dropdownItems}
          />
        );
      },
    },
  ];

  return (
    <DataTable
      columns={columns}
      isLoading={isLoading}
      refreshFunc={resetTable}
      data={data ?? []}
      resultCount={data.length ?? 0}
      title="Request Management"
      subTitle="Find and manage users across all schemes or banks globally"
      showTableTitle
      buttonText="Create Request"
      bulkButtonText="Bulk Requests"
      showBulkButton
      showButton
      buttonClick={() => {
        // TODO: Implement create request functionality
        console.log("Create request clicked");
      }}
    />
  );
};

export default RequestManagementTable;
