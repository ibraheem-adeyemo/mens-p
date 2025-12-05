import { ILoginFormProp, ISignupFormProp } from "@/types/login";
import { useState } from "react";

export const useAuthForm = () => {
  const [rememberMe, setRememberMe] = useState(false);

  const initialLoginValue: ILoginFormProp = {
    email: "",
    password: "",
    rememberMe,
  };

  const initialSignupValue: ISignupFormProp = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  };

  const [loginFormData, setLoginFormData] = useState<ILoginFormProp>({
    ...initialLoginValue,
  });

  const [signupFormData, setSignupFormData] =
    useState<ISignupFormProp>(initialSignupValue);

  const updateLoginFormData = (field: keyof ILoginFormProp, value: string) => {
    setLoginFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const setRememberMeAndUpdateLogin = (value: boolean) => {
    setRememberMe(value);
    setLoginFormData((prev) => ({
      ...prev,
      rememberMe: value,
    }));
  };

  const updateSignupFormData = (
    field: keyof ISignupFormProp,
    value: string,
  ) => {
    setSignupFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleLoginSubmit = () => {
    console.log("LOGIN DATA:", loginFormData);
    // add API request here...
    // appDispatch(login(loginFormData));
  };

  const handleSignupSubmit = () => {
    if (signupFormData.password !== signupFormData.confirmPassword) {
      console.error("Passwords do not match");
      return;
    }

    console.log("SIGNUP DATA:", signupFormData);
    // add signup API request here...
    // appDispatch(registerAUser(signupFormData));
  };

  return {
    // login
    loginFormData,
    initialLoginValue,
    updateLoginFormData,
    handleLoginSubmit,
    setRememberMe: setRememberMeAndUpdateLogin,

    // signup
    signupFormData,
    initialSignupValue,
    updateSignupFormData,
    handleSignupSubmit,
  };
};
