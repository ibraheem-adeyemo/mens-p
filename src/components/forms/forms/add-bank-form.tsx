"use client";
import { Formik, Form } from "formik";
import * as Yup from "yup";

import InfoAlert from "@/components/ui/info-alert";
import FileUpload from "@/components/ui/file-upload";
import TextField from "../text-field";
import SelectField from "@/components/ui/select/select-field";
import { useEffect } from "react";

const banks = [
  { label: "First Bank", value: "011" },
  { label: "GTBank", value: "058" },
  { label: "Access Bank", value: "044" },
];

const validationSchema = Yup.object({
  bankCode: Yup.string().required("Select a bank"),
  email: Yup.string().email("Invalid email").required("Required"),
  logo: Yup.mixed().required("Logo is required"),
});

export default function AddBankForm({
  setDialogueFormStatus,
}: {
  setDialogueFormStatus: (status: boolean) => void;
}) {
  return (
    <Formik
      initialValues={{
        bankCode: "",
        email: "",
        codeDisplay: "-",
        logo: null,
      }}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        console.log(values);
      }}
      validateOnMount={true}
    >
      {({ values, errors, touched, isValid, dirty, setFieldValue }) => {
        useEffect(() => {
          if (isValid && dirty) {
            setDialogueFormStatus(true);
            console.log(
              "Form is ready to be submitted",
              isValid,
              errors,
              values,
            );
          } else {
            setDialogueFormStatus(false);
          }
        }, [isValid, dirty]);
        return (
          <Form className="space-y-6">
            <InfoAlert message='The bank will be created with an initial status of "Active" and can start onboarding merchants immediately.' />

            {/* Bank Select */}
            <SelectField
              id="add-bank"
              placeholder="Search bank"
              label="Bank"
              className="bg-input-fill-enabled"
              name="bankCode"
              isRequired
              options={banks}
              value={banks.find((b) => b.value === values.bankCode)}
              onChange={(option) => {
                if (Array.isArray(option)) return;
                setFieldValue("bankCode", option.value);
                setFieldValue("codeDisplay", option.value);
              }}
              error={touched.bankCode ? errors.bankCode : undefined}
              // touched={touched.bankCode}
            />

            {/* Code Field (Disabled) */}
            <TextField
              id="code"
              name="bankCode"
              label="Code"
              placeholder="-"
              className="bg-input-fill-disabled"
              value={values.bankCode || "-"}
              disabled
            />

            {/* Email */}
            <TextField
              label="Contact Email"
              name="email"
              placeholder="Enter email"
              required
              value={values.email}
              error={touched.email ? errors.email : undefined}
              // touched={touched.email}
              onChange={(e) => setFieldValue("email", e.target.value)}
            />

            {/* Logo Upload */}
            <FileUpload
              label="Bank Logo"
              name="logo"
              setFieldValue={setFieldValue}
            />
          </Form>
        );
      }}
    </Formik>
  );
}
