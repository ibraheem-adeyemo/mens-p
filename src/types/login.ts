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
