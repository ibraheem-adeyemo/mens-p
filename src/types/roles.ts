export enum UserRole {
  SUPER_ADMIN = "SUPER_ADMIN",
  BANK_ADMIN = "BANK_ADMIN",
  MERCHANT_ADMIN = "MERCHANT_ADMIN",
}

export interface PermittedUser {
  firstName: string;
  lastName: string;
  email: string;
}

export interface InfoItemProps {
  label: string;
  value: React.ReactNode;
  labelClassName?: string;
  valueClassName?: string;
}

export interface Role {
  id: string;
  assignedUsers: string[];
  roleName: string;
  status: string;
}

export interface FormValues {
  searchKey: string;
  status: "active" | "inactive" | undefined;
}

export interface FilterRolesProps {
  handleSearch: (values: FormValues) => void;
  formValues: FormValues;
}

export interface IControl {
  id: string;
  accountNumber: string;
  accountName: string;
  controlType: string;
  dateCreated: string;
  amountControl: string;
}

export interface TransactionTableProps {
  controlId: string;
  senderAccount: string;
  customerName: string;
  terminalId: string;
  country: string;
  channel: string;
  status: "Successful" | "Failed";
}

export interface Transaction {
  controlId: string;
  senderAccount: string;
  customerName: string;
  terminalId: string;
  country: string;
  channel: string;
  status: string;
}
