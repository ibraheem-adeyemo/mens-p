"use client";

import React, { useState } from "react";
import { Form, Formik } from "formik";
import Button from "@/components/forms/custom-button";
import { OTP_SCHEMA } from "@/constants/schema";
import OtpInput from "@/components/forms/otp-input";
import FieldError from "@/components/forms/field-error";
import { InputLabel } from "@/components/forms/input-label";

type UserType = "isw" | "bank" | "merchant";

interface VerifyOtpFormProps {
  userType?: UserType;
  email?: string;
  onResendOtp?: () => void;
}

export const VerifyOtpForm = ({
  userType = "merchant",
  email = "info******.com",
  onResendOtp,
}: VerifyOtpFormProps) => {
  const [isResending, setIsResending] = useState(false);

  const handleSubmit = async (values: { otp: string }) => {
    // TODO: Implement OTP verification logic
    console.log("Verifying OTP:", values.otp);
    // This will be connected to your auth service
  };

  const handleResend = async () => {
    setIsResending(true);
    try {
      if (onResendOtp) {
        await onResendOtp();
      }
      // TODO: Implement resend OTP logic
      console.log("Resending OTP...");
    } catch (error) {
      console.error("Failed to resend OTP:", error);
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="w-full">
      <Formik
        initialValues={{ otp: "" }}
        validateOnBlur={true}
        validateOnChange={true}
        validationSchema={OTP_SCHEMA}
        onSubmit={handleSubmit}
      >
        {({
          values,
          errors,
          touched,
          setFieldValue,
          setFieldTouched,
          handleBlur,
        }) => {
          console.log(errors);
          return (
            <Form>
              <div className="flex flex-col gap-6 mb-6">
                <div className="w-full">
                  <InputLabel
                    htmlFor="otp"
                    label="OTP"
                    shouldBold={true}
                    hasRequiredStar={true}
                    className="mb-2"
                  />
                  <OtpInput
                    length={6}
                    value={values.otp}
                    onChange={(value) => {
                      setFieldValue("otp", value);
                      // Mark field as touched when user starts typing
                      if (!touched.otp) {
                        setFieldTouched("otp", true, false);
                      }
                    }}
                    name="otp"
                    onBlur={handleBlur}
                    error={touched.otp && !!errors.otp}
                  />
                  {touched.otp && errors.otp && (
                    <div className="mt-2">
                      <FieldError error={!!errors.otp} message={errors.otp} />
                    </div>
                  )}
                </div>

                <div className="text-sm text-text-secondary">
                  Did not get OTP?{" "}
                  <button
                    type="button"
                    onClick={handleResend}
                    disabled={isResending}
                    className="text-button-primary-fill-enabled font-bold hover:underline disabled:opacity-50"
                  >
                    {isResending ? "Resending..." : "Resend"}
                  </button>
                </div>
              </div>

              <Button
                text="Submit"
                type="submit"
                className="mt-4"
                disabled={values.otp.length !== 6}
              />
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};
