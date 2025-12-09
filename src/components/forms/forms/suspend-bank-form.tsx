"use client";

import { Formik, Form } from "formik";
import * as Yup from "yup";
import { useEffect } from "react";
import CustomTextArea from "../custom-textarea";
import { BankActionResponse } from "@/types/services/bank.type";
import StatusPill from "@/components/ui/table/status-pill";

export type BankStatus = "Active" | "Suspended";

export interface BankDetails {
  id: string;
  name: string;
  email: string;
  code: string;
  status: BankStatus;
}

const validationSchema = Yup.object({
  reason: Yup.string()
    .min(10, "Reason must be at least 10 characters")
    .required("Reason is required"),
});

export default function SuspendBankForm({
  bank,
  setDialogueFormStatus,
  onSubmit,
}: {
  bank?: BankActionResponse;
  setDialogueFormStatus: (status: boolean) => void;
  onSubmit: (data: { reason: string; bankId: string | number }) => void;
}) {
  console.log(bank);
  if (!bank) return null;
  return (
    <Formik
      initialValues={{
        reason: "",
      }}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        onSubmit({
          reason: values.reason,
          bankId: bank.id,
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

        const isActive = bank.status === "Active";

        return (
          <Form className="space-y-8">
            {/* INFO TEXT */}
            <p className="text-sm text-text-secondary">
              Please enter the reason you are suspending this Bank.
            </p>

            {/* REASON FIELD */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">
                Enter Reason
              </label>

              <CustomTextArea
                rows={6}
                className="w-full rounded-lg bg-input-fill-enabled p-4 text-sm outline-none"
                placeholder="Please add details..."
                value={values.reason}
                onChange={(e) => setFieldValue("reason", e.target.value)}
                fieldHasBorder={false}
                error={touched.reason ? errors.reason : undefined}
              />
            </div>

            {/* BANK DETAILS */}
            <div className="space-y-6">
              <h3 className="font-semibold text-text-primary">Bank Details</h3>

              {/* GRID */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* NAME */}
                <div className="space-y-1">
                  <p className="text-xs uppercase text-text-secondary">Name</p>
                  <p className="text-sm font-bold text-text-primary">
                    {bank.bankName}
                  </p>
                </div>

                {/* EMAIL */}
                <div className="space-y-1">
                  <p className="text-xs uppercase text-text-secondary">Email</p>
                  <p className="text-sm font-bold text-text-primary">
                    {bank.email}
                  </p>
                </div>

                {/* BANK CODE */}
                <div className="space-y-1">
                  <p className="text-xs uppercase text-text-secondary">
                    Bank Code
                  </p>
                  <p className="text-sm font-medium text-text-primary">
                    {bank.code}
                  </p>
                </div>

                {/* STATUS */}
                <div className="space-y-1">
                  <p className="text-xs uppercase text-text-secondary">
                    Status
                  </p>

                  <StatusPill text={bank?.status || ""} />
                </div>
              </div>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
}
