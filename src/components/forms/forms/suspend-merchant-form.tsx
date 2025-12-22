"use client";

import { Formik, Form } from "formik";
import * as Yup from "yup";
import { useEffect } from "react";
import { BankActionResponse } from "@/types/services/bank.type";
import StatusPill from "@/components/ui/table/status-pill";
import SelectField from "@/components/ui/select/select-field";
import { OptionProp } from "@/types/components";
import CustomTextArea from "../custom-textarea";
import { BankPill } from "@/components/dashboard/isw/merchants/merchant-detail";

const validationSchema = Yup.object({
  bank: Yup.string().required("Please select a bank"),
  reason: Yup.string().required("Please select a reason for suspension"),
  customReason: Yup.string().when("reason", {
    is: "other",
    then: (schema) =>
      schema
        .min(10, "Reason must be at least 10 characters")
        .required("Please provide a custom reason"),
    otherwise: (schema) => schema.notRequired(),
  }),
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
  onSubmit: (data: {
    bank: string;
    reason: string;
    merchantId: string | number;
  }) => void;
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
        customReason: "",
      }}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        onSubmit({
          bank: values.bank,
          reason:
            values.reason === "other" ? values.customReason : values.reason,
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
              Please select the bank and reason you are suspending this
              merchant.
            </p>

            {/* BANK SELECTION */}
            <div className="space-y-2">
              <SelectField
                label="Select Bank"
                value={
                  values.bank
                    ? bankOptions.find((opt) => opt.value === values.bank)
                    : undefined
                }
                onChange={(value) =>
                  setFieldValue("bank", (value as OptionProp).value)
                }
                options={bankOptions}
                placeholder="Select bank"
                className="w-full h-12 !bg-input-fill-enabled !border-0 !ring-0 rounded-lg px-4 text-sm text-text-primary"
                id={"select-bank"}
              />
              {touched.bank && errors.bank && (
                <p className="text-xs text-primary-red-400">{errors.bank}</p>
              )}
            </div>

            {/* REASON FOR SUSPENSION */}
            <div className="space-y-2">
              <SelectField
                label="Reason for Suspension"
                value={
                  values.reason
                    ? suspensionReasons.find(
                        (opt) => opt.value === values.reason
                      )
                    : undefined
                }
                onChange={(value) => {
                  const selectedValue = (value as OptionProp).value;
                  setFieldValue("reason", selectedValue);
                  // Clear custom reason if not "other"
                  if (selectedValue !== "other") {
                    setFieldValue("customReason", "");
                  }
                }}
                options={suspensionReasons}
                placeholder="Select reason"
                className="w-full h-12 !bg-input-fill-enabled !border-0 !ring-0 rounded-lg px-4 text-sm text-text-primary"
                id={"reason-for-suspension"}
              />
              {touched.reason && errors.reason && (
                <p className="text-xs text-primary-red-400">{errors.reason}</p>
              )}
            </div>

            {/* CUSTOM REASON - SHOWN WHEN "OTHER" IS SELECTED */}
            {values.reason === "other" && (
              <div className="space-y-2">
                <CustomTextArea
                  label="Enter Reason"
                  rows={6}
                  className="w-full rounded-lg bg-input-fill-enabled p-4 text-sm outline-none"
                  placeholder="Please add details..."
                  value={values.customReason}
                  onChange={(e) =>
                    setFieldValue("customReason", e.target.value)
                  }
                  fieldHasBorder={false}
                  error={touched.customReason ? errors.customReason : undefined}
                />
              </div>
            )}

            {/* MERCHANT DETAILS */}
            <div className="space-y-4 rounded-lg p-4">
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
                        <BankPill key={index} label={bank} />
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
