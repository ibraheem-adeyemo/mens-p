"use client";
import DataTable from "@/components/ui/table/data-table";
import { ColumnDef } from "@tanstack/react-table";
import React from "react";
import StatusPill from "@/components/ui/table/status-pill";
import { Requests } from "@/types/requests";

const MerchantRequestTable = ({
  data,
  resetTable,
  isLoading,
}: {
  data: Requests[];
  isLoading: boolean;
  resetTable: () => void;
}) => {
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
      accessorKey: "subscriptionInvoice",
      header: "Subscription/Invoice",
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
  ];

  return (
    <DataTable
      columns={columns}
      isLoading={isLoading}
      refreshFunc={resetTable}
      data={data ?? []}
      resultCount={data.length ?? 0}
      title="Merchant Requests"
      subTitle="View and manage merchant requests and transactions"
      showTableTitle
    />
  );
};

export default MerchantRequestTable;
