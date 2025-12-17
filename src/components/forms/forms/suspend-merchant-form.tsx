"use client";

import { Formik, Form } from "formik";
import * as Yup from "yup";
import { useEffect } from "react";
import { BankActionResponse } from "@/types/services/bank.type";
import StatusPill from "@/components/ui/table/status-pill";
import { CustomSelect } from "@/components/ui/select/custom-select";

const validationSchema = Yup.object({
  bank: Yup.string().required("Please select a bank"),
  reason: Yup.string().required("Please select a reason for suspension"),
});

const suspensionReasons = [
  { label: "Fraudulent Activity", value: "fraudulent_activity" },
  { label: "Non-compliance", value: "non_compliance" },
  { label: "Security Breach", value: "security_breach" },
  { label: "Policy Violation", value: "policy_violation" },
  { label: "Other", value: "other" },
];

export default function SuspendMerchantForm({
  merchant,
  setDialogueFormStatus,
  onSubmit,
}: {
  merchant?: BankActionResponse;
  setDialogueFormStatus: (status: boolean) => void;
  onSubmit: (data: { bank: string; reason: string; merchantId: string | number }) => void;
}) {
  if (!merchant) return null;

  const linkedBanks = merchant.linkedBanks || [];
  const bankOptions = linkedBanks.map((bank) => {
    // Extract bank name and code from format "Bank Name - Code"
    const parts = bank.split(" - ");
    return {
      label: bank,
      value: parts[1] || bank, // Use code as value, fallback to full name
    };
  });

  return (
    <Formik
      initialValues={{
        bank: "",
        reason: "",
      }}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        onSubmit({
          bank: values.bank,
          reason: values.reason,
          merchantId: merchant.id,
        });
      }}
      validateOnMount={true}
    >
      {({ values, errors, touched, isValid, dirty, setFieldValue }) => {
        useEffect(() => {
          if (isValid && dirty) {
            setDialogueFormStatus(true);
          } else {
            setDialogueFormStatus(false);
          }
        }, [isValid, dirty]);

        return (
          <Form className="space-y-6">
            {/* INFO TEXT */}
            <p className="text-sm text-text-secondary">
              Please select the bank and reason you are suspending this merchant.
            </p>

            {/* BANK SELECTION */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">
                Bank <span className="text-primary-red-400">*</span>
              </label>
              <CustomSelect
                value={values.bank}
                onChange={(value) => setFieldValue("bank", value)}
                options={bankOptions}
                placeholder="Select bank"
                triggerClassName="w-full h-12 !bg-input-fill-enabled !border-0 !ring-0 rounded-lg px-4 text-sm text-text-primary"
                contentClassName="w-full"
              />
              {touched.bank && errors.bank && (
                <p className="text-xs text-primary-red-400">{errors.bank}</p>
              )}
            </div>

            {/* REASON FOR SUSPENSION */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">
                Reason for Suspension <span className="text-primary-red-400">*</span>
              </label>
              <CustomSelect
                value={values.reason}
                onChange={(value) => setFieldValue("reason", value)}
                options={suspensionReasons}
                placeholder="Select reason"
                triggerClassName="w-full h-12 !bg-input-fill-enabled !border-0 !ring-0 rounded-lg px-4 text-sm text-text-primary"
                contentClassName="w-full"
              />
              {touched.reason && errors.reason && (
                <p className="text-xs text-primary-red-400">{errors.reason}</p>
              )}
            </div>

            {/* MERCHANT DETAILS */}
            <div className="space-y-4 rounded-lg border border-border-secondary bg-surface-secondary p-4">
              <h3 className="text-sm font-semibold text-text-primary">
                Merchant Details
              </h3>

              {/* GRID */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* NAME */}
                <div className="space-y-1">
                  <p className="text-xs uppercase text-text-tertiary">NAME</p>
                  <p className="text-sm font-semibold text-text-primary">
                    {merchant.merchantName || "N/A"}
                  </p>
                </div>

                {/* EMAIL */}
                <div className="space-y-1">
                  <p className="text-xs uppercase text-text-tertiary">EMAIL</p>
                  <p className="text-sm text-text-primary">
                    {merchant.email || "N/A"}
                  </p>
                </div>

                {/* MERCHANT ID */}
                <div className="space-y-1">
                  <p className="text-xs uppercase text-text-tertiary">
                    MERCHANT ID
                  </p>
                  <p className="text-sm text-text-primary">
                    {merchant.merchantId || "N/A"}
                  </p>
                </div>

                {/* STATUS */}
                <div className="space-y-1">
                  <p className="text-xs uppercase text-text-tertiary">STATUS</p>
                  <StatusPill text={merchant.status || "N/A"} />
                </div>

                {/* LINKED BANKS - FULL WIDTH */}
                <div className="col-span-full space-y-2">
                  <p className="text-xs uppercase text-text-tertiary">
                    LINKED BANKS
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {linkedBanks.length > 0 ? (
                      linkedBanks.map((bank, index) => (
                        <span
                          key={index}
                          className="rounded-full bg-button-outline-bg-enabled px-3 py-1 text-xs text-text-primary"
                        >
                          {bank}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-text-tertiary">
                        No linked banks
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
}
