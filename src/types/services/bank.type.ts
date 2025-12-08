export type BankActionResponse = {
  id?: number;
  bankName?: string;
  code?: string;
  apiStatus?: string;
  merchants?: number;
  lastActive?: string;
  status?: string;
};

export type BankDataDetail = {
  logo: string;
  name: string;
  email: string;
  status: string;
  bankCode: string;
  apiStatus: string;
  activeMerchants: number;
  growth: string;
};

export type BankMarchantResponse = {
  id?: number | string;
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
