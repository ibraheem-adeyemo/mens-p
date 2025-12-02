"use client";
import DataTable from "@/components/ui/table/data-table";
import { ColumnDef } from "@tanstack/react-table";
import React, { useState } from "react";

import StatusPill from "@/components/ui/table/status-pill";

import { BankActionResponse } from "@/types/services/bank.type";
import OptionsDropdown from "@/components/ui/dropdown/options-dropdown";

const BankTable = ({
  data,
  resetTable,
  isLoading,
}: {
  data: [];
  isLoading: boolean;
  resetTable: () => void;
}) => {
  //   const { open, setOpen } = useConfirmationDialog({});

  const [openBankId, setOpenBankId] = useState<number | null>();
  const columns: ColumnDef<BankActionResponse>[] = [
    {
      accessorKey: "bankName",
      header: "Bank Name",
    },
    {
      accessorKey: "code",
      header: "Code",
    },
    {
      accessorKey: "apiStatus",
      header: "Api Status",
      cell: (info) => {
        return (
          <StatusPill text={String(info.getValue())} isLoading={isLoading} />
        );
      },
    },

    {
      accessorKey: "marchants",
      header: "Marchants",
    },
    {
      accessorKey: "lastActive",
      header: "Last Active",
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
      header: "Actions",
      cell: (row) => {
        const id = row.row.original.id;
        const bankId = `${row.row.index + 1}`;
        const isOpen = openBankId === id;
        return (
          <OptionsDropdown
            isOpen={isOpen}
            toggleOpen={() => setOpenBankId(isOpen ? null : id)}
            items={[
              {
                label: "View details ",
                onClick: () => console.log("view details"),
              },
              {
                label: "Suspend Bank",
                onClick: () => {
                  console.log("suspend bank");
                },
              },
            ]}
          />
        );
      },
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
        title="All Banks"
        subTitle="Find and manage users across all schemes or banks globally"
        showButton
        buttonClassName="text-button-primary-label-all flex !h-fit items-center gap-2 !w-fit !py-2 font-semibold"
        buttonIconClassName="text-button-primary-label-all"
        buttonText="Add Bank"
        buttonClick={() => console.log(true)}
        showTableTitle
      />
    </>
  );
};

export default BankTable;
