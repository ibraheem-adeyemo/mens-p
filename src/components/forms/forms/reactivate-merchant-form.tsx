"use client";

import { Formik, Form } from "formik";
import * as Yup from "yup";
import { useEffect } from "react";
import { BankActionResponse } from "@/types/services/bank.type";
import StatusPill from "@/components/ui/table/status-pill";
import CustomTextArea from "../custom-textarea";

const validationSchema = Yup.object({
  reason: Yup.string()
    .min(10, "Reason must be at least 10 characters")
    .required("Reason is required"),
});

export default function ReactivateMerchantForm({
  merchant,
  setDialogueFormStatus,
  onSubmit,
}: {
  merchant?: BankActionResponse;
  setDialogueFormStatus: (status: boolean) => void;
  onSubmit: (data: {
    merchant: string;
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
        merchant: "",
        reason: "",
        customReason: "",
      }}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        onSubmit({
          merchant: values.merchant,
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
            {/* REASON FOR SUSPENSION */}
            <div className="space-y-2">
              <CustomTextArea
                label="Enter Reason"
                rows={6}
                className="w-full rounded-lg bg-input-fill-enabled p-4 text-sm outline-none"
                placeholder="Please add details..."
                value={values.reason}
                onChange={(e) => setFieldValue("reason", e.target.value)}
                fieldHasBorder={false}
                error={touched.reason ? errors.reason : undefined}
              />
              {touched.reason && errors.reason && (
                <p className="text-xs text-primary-red-400">{errors.reason}</p>
              )}
            </div>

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
              </div>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
}
