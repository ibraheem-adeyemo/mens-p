"use client";

import React, { useState } from "react";
import { Formik, Form } from "formik";
import TextField from "@/components/forms/text-field";
import Button from "@/components/forms/custom-button";
import { RESET_PASSWORD_SCHEMA } from "@/constants/schema";
import PasswordRules, { validatePassword } from "@/components/ui/PasswordRules";
import { EyeOpend, EyeClosed } from "@/assets/icons/authIcons";

export const ResetPasswordForm = () => {
  const [showPassword, setShowPassword] = useState<"password" | "text">(
    "password",
  );
  const [showConfirmPassword, setShowConfirmPassword] = useState<
    "password" | "text"
  >("password");

  const initialValues = {
    password: "",
    confirmPassword: "",
  };

  const handleSubmit = (values: typeof initialValues) => {
    console.log("Updated Password:", values);
    // TODO: call backend reset API
  };

  return (
    <div className="w-full">
      <Formik
        initialValues={initialValues}
        validationSchema={RESET_PASSWORD_SCHEMA}
        validateOnBlur
        validateOnChange={false}
        onSubmit={handleSubmit}
      >
        {({ values, errors, touched, handleChange, handleBlur }) => {
          const validation = validatePassword(
            values.password,
            values.confirmPassword,
          );
          const isPasswordValid = Object.values(validation).every(Boolean); // all true

          return (
            <Form>
              <div className="flex flex-col gap-[12px] mb-[8px]">
                <TextField
                  id="password"
                  name="password"
                  label="New Password"
                  placeholder="Enter your new password"
                  type={showPassword}
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  postAppend={
                    showPassword === "text" ? (
                      <EyeOpend
                        data-testid="password-eye-open"
                        onClick={() => setShowPassword("password")}
                      />
                    ) : (
                      <EyeClosed
                        data-testid="password-eye-closed"
                        onClick={() => setShowPassword("text")}
                      />
                    )
                  }
                  error={touched.password ? errors.password : undefined}
                  messageType={
                    touched.password && errors.password
                      ? { type: "error", message: errors.password }
                      : undefined
                  }
                />

                <PasswordRules
                  password={values.password}
                  confirmPassword={values.confirmPassword}
                />
                <TextField
                  id="confirmPassword"
                  name="confirmPassword"
                  label="Confirm New Password"
                  placeholder="Re-enter your new password"
                  type={showConfirmPassword}
                  value={values.confirmPassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  postAppend={
                    showConfirmPassword === "text" ? (
                      <EyeOpend
                        data-testid="confirm-password-eye-open"
                        onClick={() => setShowConfirmPassword("password")}
                      />
                    ) : (
                      <EyeClosed
                        data-testid="confirm-password-eye-closed"
                        onClick={() => setShowConfirmPassword("text")}
                      />
                    )
                  }
                  error={touched.password ? errors.password : undefined}
                  messageType={
                    touched.password && errors.password
                      ? { type: "error", message: errors.password }
                      : undefined
                  }
                />
              </div>

              <Button
                text="Reset Password"
                className="mt-10"
                disabled={!isPasswordValid}
              />
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};
