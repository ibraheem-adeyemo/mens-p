"use client";
import DataTable from "@/components/ui/table/data-table";
import { ColumnDef } from "@tanstack/react-table";
import React, { useState, useEffect } from "react";
import StatusPill from "@/components/ui/table/status-pill";

import { BankActionResponse } from "@/types/services/bank.type";
import OptionsDropdown from "@/components/ui/dropdown/options-dropdown";
import ConfirmationModal from "@/components/ui/modals/confirmation-modal";
import { useConfirmationDialog } from "@/components/hooks/useConfirmationDialog";
import { useRouter } from "next/navigation";
import { Routes } from "@/constants/routes";
import SuspendMerchantForm from "@/components/forms/forms/suspend-merchant-form";
import { useAlert } from "@/components/hooks/useAlert";
import MerchantDetails, { BankPill } from "./merchant-detail";
import ReactivateMerchantForm from "@/components/forms/forms/reactivate-merchant-form";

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
  const [openMerchantDetailModal, setOpenMerchantDetailModal] = useState(false);
  const [selectedMerchant, setSelectedMerchant] =
    useState<BankActionResponse | null>(null);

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
      "Successfully merged 'Elite Corp' and 'Apex Solutions' merchant accounts. Review details now."
    );
  }, []);

  // Convert BankActionResponse to MerchantDetail format
  const convertToMerchantDetail = (merchant: BankActionResponse) => {
    return {
      name: merchant.merchantName || "N/A",
      category: merchant.category || "N/A",
      email: merchant.email || "N/A",
      merchantId: merchant.merchantId || "N/A",
      rcTin: merchant.code || "RC-" + merchant.id,
      status: merchant.status || "N/A",
      linkedBanks: merchant.linkedBanks || [],
    };
  };

  const handleViewDetails = (merchant: BankActionResponse) => {
    setSelectedMerchant(merchant);
    setOpenMerchantDetailModal(true);
    setOpenBankId(null);
  };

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
      cell: ({ row }) => {
        const linkBank = row.original.linkedBanks ?? [];
        return (
          <div className="flex gap-[1rem]">
            <BankPill label={`${linkBank.reverse()[0]}`} />{" "}
            <BankPill label={`+${linkBank.length}`} />
          </div>
        );
      },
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
      cell: ({ row }) => {
        const id = row.original.id;
        const bankId = `${row.index + 1}`;
        const isOpen = openBankId === id;
        return (
          <OptionsDropdown
            isOpen={isOpen}
            toggleOpen={() => setOpenBankId(isOpen ? null : id)}
            items={[
              {
                label: "View Details",
                onClick: () => handleViewDetails(row.original),
              },
              {
                label: "View Request",
                onClick: () => router.push(`${Routes.iswMerchants}/${id}`),
              },
              {
                label: (
                  <p className="text-primary-red-400">
                    {row.original?.status == "Active"
                      ? "Suspend Merchant"
                      : "Activate Merchant"}
                  </p>
                ),
                onClick: () => {
                  setSelectedMerchant(row.original);
                  setOpenSuspendBankModal(true);
                  setOpenBankId(null);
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
      {/* Merchant Details Modal */}
      <ConfirmationModal
        title="Merchant Details"
        message={
          selectedMerchant ? (
            <MerchantDetails
              merchant={convertToMerchantDetail(selectedMerchant)}
            />
          ) : (
            <div>No merchant selected</div>
          )
        }
        open={openMerchantDetailModal}
        confirmText="Close"
        handleClose={() => {
          setOpenMerchantDetailModal(false);
          setSelectedMerchant(null);
        }}
        onConfirm={() => {
          setOpenMerchantDetailModal(false);
          setSelectedMerchant(null);
        }}
        hasAcancelBtn={false}
      />

      {/* Suspend Merchant Modal */}
      <ConfirmationModal
        title={
          selectedMerchant?.status == "Active"
            ? "Suspend Merchant?"
            : "Reactivate Merchant?"
        }
        message={
          selectedMerchant?.status == "Active" ? (
            <SuspendMerchantForm
              merchant={selectedMerchant || data[0]}
              onSubmit={(data) => console.log("Suspend merchant", data)}
              setDialogueFormStatus={setDialogueFormStatus}
            />
          ) : (
            <ReactivateMerchantForm
              merchant={selectedMerchant || data[0]}
              setDialogueFormStatus={setDialogueFormStatus}
              onSubmit={(data) => console.log("Suspend merchant", data)}
            />
          )
        }
        open={openSuspendBankModal}
        confirmButtondisabled={!dialogueFormCanBeSubmitted}
        handleClose={() => {
          setOpenSuspendBankModal(false);
          setSelectedMerchant(null);
        }}
        onConfirm={() => {
          console.log("Confirmed suspend");
          setOpenSuspendBankModal(false);
          setSelectedMerchant(null);
        }}
        confirmButtonClassName={
          selectedMerchant?.status == "Active"
            ? "bg-primary-red-400"
            : "bg-active-blue-400"
        }
        confirmText={
          selectedMerchant?.status == "Active"
            ? "Yes, Proceed"
            : "Reactivate Account"
        }
        cancelButtonClassName="bg-transparent text-primary-blue-200"
      />
      <DataTable
        columns={columns}
        isLoading={isLoading}
        refreshFunc={resetTable}
        data={data ?? []}
        resultCount={data.length ?? 0}
        title="Merchants"
        subTitle="Find and manage users across all schemes or banks globally"
        showTableTitle
      />
    </>
  );
};

export default MerchantTable;
