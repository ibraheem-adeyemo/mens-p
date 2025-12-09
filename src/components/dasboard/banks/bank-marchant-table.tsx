"use client";
import DataTable from "@/components/ui/table/data-table";
import { ColumnDef } from "@tanstack/react-table";
import React, { useState } from "react";
import StatusPill from "@/components/ui/table/status-pill";
import { useConfirmationDialog } from "@/components/hooks/useConfirmationDialog";
import { BankMarchantResponse } from "@/types/services/bank.type";
import OptionsDropdown from "@/components/ui/dropdown/options-dropdown";
import ConfirmationModal from "@/components/ui/modals/confirmation-modal";
import MerchantDetails from "../merchants/merchant-detail";
import { merchantDetail } from "@/constants/mocks/mocks";
import SuspendBankForm from "@/components/forms/forms/suspend-bank-form";

const BankMerchantTable = ({
  data,
  resetTable,
  isLoading,
}: {
  data: BankMarchantResponse[];
  isLoading: boolean;
  resetTable: () => void;
}) => {
  const [openSuspendBankModal, setOpenSuspendBankModal] = useState(false);
  const [dialogueFormCanBeSubmitted, setDialogueFormCanBeSubmitted] =
    useState<boolean>(false);
  const setDialogueFormStatus = (status: boolean) => {
    setDialogueFormCanBeSubmitted(status);
  };

  const { open, setOpen } = useConfirmationDialog({
    handleClose: () => console.log("close"),
  });

  const [openBankId, setOpenBankId] = useState<number | string | null>();
  const columns: ColumnDef<BankMarchantResponse>[] = [
    {
      accessorKey: "merchantName",
      header: "Merchant Name",
    },
    {
      accessorKey: "merchantId",
      header: "Merchant Id",
    },
    {
      accessorKey: "category",
      header: "Category",
    },
    {
      accessorKey: "lastLogin",
      header: "Last Login",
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
                onClick: () => setOpen(true),
              },
              {
                label: "Suspend merchant",
                onClick: () => {
                  setOpenSuspendBankModal(true);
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
      <ConfirmationModal
        title="Merchant Details"
        message={<MerchantDetails merchant={merchantDetail} />}
        open={open}
        confirmText="Close"
        handleClose={() => setOpen(false)}
        onConfirm={() => console.log("confirmed")}
        hasAcancelBtn={false}
      />
      <ConfirmationModal
        title="Suspend Merchant"
        message={
          <SuspendBankForm
            bank={data[0]}
            onSubmit={() => console.log("Hi")}
            setDialogueFormStatus={setDialogueFormStatus}
          />
        }
        open={openSuspendBankModal}
        // confirmText="Add Bank"
        confirmButtondisabled={!dialogueFormCanBeSubmitted}
        handleClose={() => setOpenSuspendBankModal(false)}
        onConfirm={() => console.log("confirmed")}
        confirmButtonClassName="bg-primary-red-400"
        confirmText="Yes, Proceed"
        cancelButtonClassName="bg-transparent text-primary-blue-200"
      />
      <DataTable
        columns={columns}
        isLoading={isLoading}
        refreshFunc={resetTable}
        data={data ?? []}
        resultCount={data.length ?? 0}
        title="Linked Merchants"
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

export default BankMerchantTable;
