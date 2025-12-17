"use client";
import DataTable from "@/components/ui/table/data-table";
import { ColumnDef } from "@tanstack/react-table";
import React, { useState, useEffect } from "react";
import StatusPill from "@/components/ui/table/status-pill";

import { BankActionResponse } from "@/types/services/bank.type";
import OptionsDropdown from "@/components/ui/dropdown/options-dropdown";
import ConfirmationModal from "@/components/ui/modals/confirmation-modal";
import AddBankForm from "@/components/forms/forms/add-bank-form";
import { useConfirmationDialog } from "@/components/hooks/useConfirmationDialog";
import { useRouter } from "next/navigation";
import { Routes } from "@/constants/routes";
import SuspendBankForm from "@/components/forms/forms/suspend-bank-form";
import { useAlert } from "@/components/hooks/useAlert";

const MerchantTable = ({
  data,
  resetTable,
  isLoading,
}: {
  data: BankActionResponse[];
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

  const router = useRouter();
  const { showSuccess } = useAlert();
  const [openBankId, setOpenBankId] = useState<number | string | null>();

  useEffect(() => {
    showSuccess(
      "Successfully merged 'Elite Corp' and 'Apex Solutions' merchant accounts. Review details now.",
    );
  }, []);

  const columns: ColumnDef<BankActionResponse>[] = [
    {
      accessorKey: "merchantName",
      header: "Merchant Name",
    },
    {
      accessorKey: "merchantId",
      header: "Merchant ID",
    },
    {
      accessorKey: "category",
      header: "Category",
    },
    {
      accessorKey: "linkedBanks",
      header: "Linked Banks",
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
                label: "View details",
                onClick: () => router.push(`${Routes.banks}/${id}`),
              },
              {
                label: "Suspend Bank",
                onClick: () => {
                  setOpenSuspendBankModal(true);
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
      <ConfirmationModal
        title="Add Bank"
        message={<AddBankForm setDialogueFormStatus={setDialogueFormStatus} />}
        open={open}
        confirmText="Add Bank"
        confirmButtondisabled={!dialogueFormCanBeSubmitted}
        handleClose={() => setOpen(false)}
        onConfirm={() => console.log("confirmed")}
      />
      <ConfirmationModal
        title="Suspend Bank"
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
        title="All Banks"
        subTitle="Find and manage users across all schemes or banks globally"
        showButton
        buttonClassName="text-button-primary-label-all flex !h-fit items-center gap-2 !w-fit !py-2 font-semibold"
        buttonIconClassName="text-button-primary-label-all"
        buttonText="Add Bank"
        buttonClick={() => setOpen(true)}
        showTableTitle
      />
    </>
  );
};

export default MerchantTable;
