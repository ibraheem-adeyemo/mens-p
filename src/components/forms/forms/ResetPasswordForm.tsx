"use client";

import React, { useState } from "react";
import { Formik, Form } from "formik";
import TextField from "@/components/forms/text-field";
import Button from "@/components/forms/custom-button";
import { RESET_PASSWORD_SCHEMA } from "@/constants/schema";
import { SlEye } from "react-icons/sl";
import { BsEyeSlash } from "react-icons/bs";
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

  const handleSubmit = (values: any) => {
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
                      <EyeOpend onClick={() => setShowPassword("password")} />
                    ) : (
                      <EyeClosed onClick={() => setShowPassword("text")} />
                    )
                  }
                  errors={touched.password && Boolean(errors.password)}
                  messageType={{
                    type: errors,
                    message: touched.password && errors.password,
                  }}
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
                        onClick={() => setShowConfirmPassword("password")}
                      />
                    ) : (
                      <EyeClosed
                        onClick={() => setShowConfirmPassword("text")}
                      />
                    )
                  }
                  errors={
                    touched.confirmPassword && Boolean(errors.confirmPassword)
                  }
                  messageType={{
                    type: errors,
                    message: touched.confirmPassword && errors.confirmPassword,
                  }}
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
