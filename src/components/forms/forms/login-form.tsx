import React, { useState } from "react";
import { Form, Formik } from "formik";
import TextField from "@/components/forms/text-field";
import Button from "@/components/forms/custom-button";
import { useAuthForm } from "@/components/hooks/useAuthForm";
import { LOGIN_SCHEMA } from "@/constants/schema";
import CheckBox from "../custom-checkbox";
import Link from "next/link";
import { EyeClosed, EyeOpend } from "@/assets/icons/authIcons";
import { Routes } from "@/constants/routes";

type UserType = "isw" | "bank" | "merchant";

interface LoginFormProps {
  userType?: UserType;
}

export const LoginForm = ({ userType = "isw" }: LoginFormProps) => {
  const getForgotPasswordRoute = () => {
    switch (userType) {
      case "isw":
        return Routes.iswForgotPassword;
      case "bank":
        return Routes.bankForgotPassword;
      case "merchant":
        return Routes.merchantForgotPassword;
      default:
        return Routes.iswForgotPassword;
    }
  };
  const [textType, setTextType] = useState<"password" | "text">("password");
  const {
    initialLoginValue,
    handleLoginSubmit,
    updateLoginFormData,
    setRememberMe,
  } = useAuthForm();
  return (
    <div className="w-full">
      <div className="w-full">
        <Formik
          enableReinitialize
          initialValues={initialLoginValue}
          validateOnBlur={true}
          validateOnChange={false}
          validationSchema={LOGIN_SCHEMA}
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
                  id="email"
                  name="email"
                  label="Email Address"
                  placeholder="testname@test.com"
                  value={values.email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    handleChange(e);
                    updateLoginFormData("email", e.target.value);
                  }}
                  onBlur={handleBlur}
                  error={touched.email ? errors.email : undefined}
                  messageType={
                    touched.email && errors.email
                      ? { type: "error", message: errors.email }
                      : undefined
                  }
                />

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
                  error={touched.password ? errors.email : undefined}
                  messageType={
                    touched.password && errors.password
                      ? { type: "error", message: errors.password }
                      : undefined
                  }
                />
              </div>
              {/* Remember Me */}
              <div className="flex justify-between">
                <CheckBox
                  label="Remember Me"
                  checked={values.rememberMe}
                  onChange={() => {
                    setRememberMe(!values.rememberMe);
                  }}
                />
                <Link
                  href={getForgotPasswordRoute()}
                  className="text-button-primary-fill-active font-bold"
                >
                  Fogot Password?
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
