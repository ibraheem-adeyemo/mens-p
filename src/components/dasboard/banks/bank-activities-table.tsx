"use client";
import DataTable from "@/components/ui/table/data-table";
import { ColumnDef } from "@tanstack/react-table";
import React from "react";
import { BankActivityResponse } from "@/types/services/bank.type";

const BankActivitiesTable = ({
  data,
  resetTable,
  isLoading,
}: {
  data: BankActivityResponse;
  isLoading: boolean;
  resetTable: () => void;
}) => {
  const columns: ColumnDef<BankActivityResponse>[] = [
    {
      accessorKey: "date",
      header: "Date & Time",
    },
    {
      accessorKey: "actor",
      header: "Actor",
    },
    {
      accessorKey: "action",
      header: "Action",
    },
  ];

  return (
    <>
      <DataTable
        columns={columns}
        isLoading={isLoading}
        refreshFunc={resetTable}
        data={data ?? []}
        resultCount={data.length ?? 0}
        title="Activity Log"
        subTitle="Find and manage users across all schemes or banks globally"
        buttonClassName="text-button-primary-label-all flex !h-fit items-center gap-2 !w-fit !py-2 font-semibold"
        buttonIconClassName="text-button-primary-label-all"
        buttonText="Add Bank"
        buttonClick={() => console.log(true)}
        showTableTitle
      />
    </>
  );
};

export default BankActivitiesTable;
