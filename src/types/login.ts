export type LoginBody = {
  email: string;
  password: string;
};

export interface User {
  id: string;
  name: string;
  email: string;
  // add more user fields
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface ILoginFormProp {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface ISignupFormProp {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}
