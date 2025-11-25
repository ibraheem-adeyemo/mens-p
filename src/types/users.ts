export interface User {
  id: number | string;
  firstName: string;
  lastName: string;
  email: string;
  status: "Enabled" | "Disabled";
}
