export type BankActionResponse = {
  id: number | string;
  bankName?: string;
  merchantName?: string;
  merchantId?: string;
  category?: string;
  linkedBanks?: string[];
  lastLogin?: string;
  code?: string;
  apiStatus?: string;
  merchants?: number;
  lastActive?: string;
  email?: string;
  status?: string;
};

export type BankDataDetail = {
  id?: string | number;
  logo: string;
  name: string;
  email: string;
  status: string;
  bankCode: string;
  apiStatus: string;
  totalMerchants?: number;
  activeMerchants: number;
  growth: string;
};

export type BankMarchantResponse = {
  id: number | string;
  merchantName: string;
  merchantId: string;
  category: string;
  lastLogin: string;
  status: string;
};

export type BankActivityResponse = {
  id: number | string;
  date: string;
  actor: string;
  action: string;
};

type StatusType = "Active" | "Inactive" | "Suspended" | string;

export type MerchantDetail = {
  id?: string | number;
  name: string;
  category: string;
  email?: string;
  merchantId: string;
  rcTin?: string;
  status: StatusType;
  linkedBanks: string[];
  registrationDate?: string;
  lastLogin?: string;
};
