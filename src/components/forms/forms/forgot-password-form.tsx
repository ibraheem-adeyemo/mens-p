"use client";

import React from "react";
import { Formik, Form } from "formik";
import TextField from "@/components/forms/text-field";
import Button from "@/components/forms/custom-button";
import { FORGOT_PASSWORD_SCHEMA } from "@/constants/schema";

export const ForgotPasswordForm = () => {
  const initialValues = { email: "" };

  const handleSubmit = (values: Record<string, unknown>) => {
    console.log("Send reset link to:", values.email);
    // TODO: call API
  };

  return (
    <div className="w-full">
      <Formik
        initialValues={initialValues}
        validationSchema={FORGOT_PASSWORD_SCHEMA}
        validateOnBlur
        validateOnChange={false}
        onSubmit={handleSubmit}
      >
        {({ values, errors, touched, handleChange, handleBlur }) => (
          <Form>
            <div className="flex flex-col gap-[24px] mb-[8px]">
              <TextField
                id="email"
                name="email"
                label="Email Address"
                placeholder="Enter the email linked to your account"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.email ? errors.email : undefined}
                messageType={
                  touched.email && errors.email
                    ? { type: "error", message: errors.email }
                    : undefined
                }
              />
            </div>

            <Button text="Send Reset Link" className="mt-10" />
          </Form>
        )}
      </Formik>
    </div>
  );
};
