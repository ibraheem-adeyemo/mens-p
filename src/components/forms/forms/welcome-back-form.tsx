import React, { useState } from "react";
import { Form, Formik } from "formik";
import TextField from "@/components/forms/text-field";
import Button from "@/components/forms/custom-button";
import { useAuthForm } from "@/components/hooks/useAuthForm";
import { WELCOME_SCHEMA } from "@/constants/schema";
import Link from "next/link";
import { EyeClosed, EyeOpend } from "@/assets/icons/authIcons";
import { urls } from "@/constants/constants";

export const WelcomeBackForm = () => {
  const [textType, setTextType] = useState<"password" | "text">("password");
  const { initialLoginValue, handleLoginSubmit, updateLoginFormData } =
    useAuthForm();
  return (
    <div className="w-full">
      <div className="w-full">
        <Formik
          enableReinitialize
          initialValues={initialLoginValue}
          validateOnBlur={true}
          validateOnChange={false}
          validationSchema={WELCOME_SCHEMA}
          onSubmit={handleLoginSubmit}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            setFieldValue,
            dirty,
            isValid,
          }) => (
            <Form>
              <div className="flex flex-col gap-[24px] mb-[8px]">
                <TextField
                  id="Password"
                  name="password"
                  label="Password"
                  placeholder="Enter password"
                  type={textType}
                  value={values.password}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    handleChange(e);
                    updateLoginFormData("password", e.target.value);
                  }}
                  postAppend={
                    textType === "text" ? (
                      <EyeOpend onClick={() => setTextType("password")} />
                    ) : (
                      <EyeClosed onClick={() => setTextType("text")} />
                    )
                  }
                  onBlur={handleBlur}
                  error={touched.password ? errors.password : undefined}
                  messageType={
                    touched.password && errors.password
                      ? { type: "error", message: errors.password }
                      : undefined
                  }
                />
              </div>
              <div className="flex justify-end">
                <Link
                  href={urls.forgetPasswordPage}
                  className="text-button-primary-fill-active font-bold"
                >
                  Forgot Password?
                </Link>
              </div>
              <Button text="Log In" className="mt-10" />
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};
